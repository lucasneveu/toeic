// Session credentials never enter the guest vault or its backups.
const accountSlot='toeic-tab:'+location.pathname.replace(/index[.]html$/,'')
function readSessionAccount(){
 try{
   const a=JSON.parse(sessionStorage.getItem(accountSlot))
   if(a&&a.key===firebaseProject.apiKey&&a.url===new URL(firebaseProject.databaseURL).origin&&/^[a-zA-Z0-9_-]+$/.test(a.uid)&&a.refresh)return a
 }catch{}
 return null
}
const tabAccount=readSessionAccount()
const profileSuffix=tabAccount?':'+tabAccount.url+':'+tabAccount.uid:''
// The in-memory view serves synchronous UI reads. Each event commits its changes together.
const syncKeyPattern=/^toeic(?:EclRemoved|Folders|Favorites|Library|Trash|Goal|Day:\d{4}-\d\d-\d\d|(?:Words|History)(?::[a-z0-9]+)?)$/
const syncEditDelay=15_000
const vault=(()=>{
 const records=new Map(),dirty=new Map()
 const owned=/^toeic(?:(?:Words|Settings|Session|History)(?::[a-z0-9]+)?|Day:\d{4}-\d\d-\d\d|Folders|Library|Favorites|Rollback|Goal|Scale|TextSize|Appearance|Dark|Pause|Last|EclRemoved|Trash)$/
 let db,scheduled=false,tail=Promise.resolve(),failure
 function warn(message){
   const el=document.getElementById('storageWarning')
   el.hidden=false
   el.textContent=message
 }
 function run(mode,action){
   return new Promise((resolve,reject)=>{
     const tx=db.transaction('records',mode)
     tx.oncomplete=resolve
     tx.onabort=()=>reject(tx.error||Error('conflict'))
     action(tx.objectStore('records'),tx)
   })
 }
 async function init(){
   db=await new Promise((resolve,reject)=>{
     const req=indexedDB.open('toeic-vocabulary'+profileSuffix,1)
     req.onupgradeneeded=()=>req.result.createObjectStore('records')
     req.onsuccess=()=>resolve(req.result)
     req.onerror=()=>reject(req.error)
   })
   db.onversionchange=()=>db.close()
   const legacy=[]
   await run('readwrite',store=>{
     const check=store.get('@migration')
     check.onsuccess=()=>{
       if(!check.result&&!tabAccount){
         for(const k of Object.keys(localStorage).filter(k=>owned.test(k))){
           const v=localStorage.getItem(k)
           if(v!==null){legacy.push([k,v]);store.put(v,k)}
         }
         store.put('1','@migration')
       }
       const cursor=store.openCursor()
       cursor.onsuccess=()=>{
         const row=cursor.result
         if(row){records.set(row.key,row.value);row.continue()}
       }
     }
   })
   // Re-read committed records before removing the old, verified copies.
   if(legacy.length){
     let verified=true
     await run('readonly',store=>{
       for(const [k,v] of legacy){
         const req=store.get(k)
         req.onsuccess=()=>{if(req.result!==v)verified=false}
       }
     })
     if(!verified)throw Error('migration')
     for(const [k,v] of legacy)if(localStorage.getItem(k)===v)localStorage.removeItem(k)
   }
 }
 function commit(){
   scheduled=false
   if(!dirty.size)return
   // Commit the deadline alongside the edit, even when navigation immediately follows.
   const localEdit=tabAccount&&!dirty.has('@syncTime')&&[...dirty].some(([k,was])=>
     syncKeyPattern.test(k)&&records.get(k)!==was)
   if(localEdit){
     if(!dirty.has('@syncDue'))dirty.set('@syncDue',records.get('@syncDue'))
     records.set('@syncDue',String(Date.now()+syncEditDelay))
   }
   const batch=[...dirty].map(([key,was])=>[key,was,records.get(key)])
   dirty.clear()
   tail=tail.then(async()=>{
     if(failure)return
     await run('readwrite',(store,tx)=>{
       for(const [key,was,value] of batch){
         const req=store.get(key)
         req.onsuccess=()=>{
           if(req.result!==was){tx.abort();return}
           if(value===undefined)store.delete(key)
           else store.put(value,key)
         }
       }
     })
   }).then(()=>{
     if(!failure&&localEdit){
       window.dispatchEvent(new Event('study-saved'))
     }
   }).catch(err=>{
     failure=err
     warn(err.name==='QuotaExceededError'?'Stockage plein. Les dernières modifications ne sont pas enregistrées. Exporte tes données avant de quitter.':'Écriture interrompue. Vérifie les autres onglets et exporte tes données avant de recharger.')
   })
 }
 function set(k,value){
   if(records.get(k)===value)return
   if(!dirty.has(k))dirty.set(k,records.get(k))
   if(value===undefined)records.delete(k)
   else records.set(k,value)
   if(!scheduled){scheduled=true;queueMicrotask(commit)}
 }
 async function flush(){
   commit()
   await tail
   if(failure)throw failure
 }
 return {init,flush,warn,keys:()=>[...records.keys()],getItem:k=>records.get(k)??null,
   setItem:(k,v)=>set(k,String(v)),removeItem:k=>set(k,undefined)}
})()
async function navigateSaved(url){
 try{await vault.flush()}catch{return}
 if(url)location.href=url
 else location.reload()
}
function reloadSaved(){return navigateSaved()}
async function showCapacity(){
 const label=document.getElementById('capacity')
 const bar=document.getElementById('capacityBar')
 try{
   const {usage,quota}=await navigator.storage.estimate()
   if(!quota||!Number.isFinite(usage))throw Error()
   const mb=bytes=>new Intl.NumberFormat('fr-FR',{maximumFractionDigits:1}).format(bytes/1e6)+' Mo'
   label.textContent=mb(Math.max(0,quota-usage))+' disponibles sur '+mb(quota)+' environ pour ce site. Quota partagé avec les autres pages du même domaine.'
   bar.value=Math.min(1,usage/quota)
   bar.hidden=false
 }catch{label.textContent='Ce navigateur ne communique pas son quota de stockage.'}
}
async function bootVocabulary(){
 await vault.init()
 document.getElementById('openSettings').addEventListener('click',showCapacity)
 for(const name of ['study','anchors','library','pictures','trash','transfer','sync','accounts','app']){
   await new Promise((resolve,reject)=>{
     const script=document.createElement('script')
     script.src='./'+name+'.js?v=21'
     script.onload=resolve
     script.onerror=reject
     document.body.append(script)
   })
 }
}
bootVocabulary().catch(()=>vault.warn('Démarrage impossible. Vérifie que le stockage du navigateur est autorisé et recharge la page en ligne. Ne supprime pas les données du site.'))
