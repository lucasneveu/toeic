// The user's private Firebase Realtime Database. No account or network calls by default.
const syncKeyPattern=/^toeic(?:EclRemoved|Folders|Favorites|Library|Trash|Goal|Day:\d{4}-\d\d-\d\d|(?:Words|History)(?::[a-z0-9]+)?)$/
function syncLocal(){
 const state=Object.fromEntries(vault.keys().filter(k=>syncKeyPattern.test(k)).sort().map(k=>[k,JSON.parse(vault.getItem(k))]))
 for(const item of state.toeicTrash||[])if(item.values){
   delete item.values.Session
   delete item.values.Settings
 }
 return state
}
const syncJSON=value=>JSON.stringify(value)
function sameData(a,b){return syncJSON(a)===syncJSON(b)}
function canonical(value){
 if(Array.isArray(value))return value.map(canonical)
 if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]))
 return value
}
function mergeState(base,local,remote,path=''){
 if(sameData(local,remote)||sameData(base,remote))return local
 if(sameData(base,local))return remote
 const object=v=>v&&typeof v==='object'&&!Array.isArray(v)
 if(object(local)&&object(remote)&&(object(base)||base===undefined)){
   // Counters for one word are indivisible. Do not mix two different streaks.
   if('tries' in local&&'tries' in remote)throw Error('conflict')
   const result=Object.create(null)
   for(const k of new Set([...Object.keys(local),...Object.keys(remote)])){
     const child=mergeState(base?.[k],local[k],remote[k],k)
     if(child!==undefined)result[k]=child
   }
   return result
 }
 if(Array.isArray(local)&&Array.isArray(remote)&&['toeicFolders','toeicFavorites','toeicTrash'].includes(path)){
   const index=list=>Object.fromEntries((list||[]).map(v=>[v.uid||v.id||v,v]))
   return Object.values(mergeState(index(base),index(local),index(remote)))
 }
 if(path==='ms'&&typeof local==='number'&&typeof remote==='number')return Math.max(local,remote)
 throw Error('conflict')
}
function syncOrigin(value){
 const url=new URL(value)
 if(url.protocol!=='https:'||url.port||url.username||url.password||url.pathname!=='/'||url.search||url.hash||
   !/^[a-z0-9-]+(?:\.[a-z0-9-]+)?\.(?:firebaseio\.com|firebasedatabase\.app)$/.test(url.hostname))throw Error('url')
 return url.origin
}
async function requestSync(url,options={}){
 const response=await fetch(url,{signal:AbortSignal.timeout(30000),...options,redirect:'error',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'})
 if(!response.ok)throw Error(response.status===412?'race':response.status===401||response.status===403?'auth':'network')
 return response
}
let syncAccount,working=false
async function authenticate(account){
 if(account.until>Date.now()+60000)return account.token
 const response=await requestSync('https://securetoken.googleapis.com/v1/token?key='+encodeURIComponent(account.key),{
   method:'POST',body:new URLSearchParams({grant_type:'refresh_token',refresh_token:account.refresh})
 })
 const auth=await response.json()
 if(auth.user_id!==account.uid)throw Error('auth')
 account.token=auth.id_token
 account.refresh=auth.refresh_token
 account.until=Date.now()+Number(auth.expires_in)*1000
 vault.setItem('@account',syncJSON(account))
 return account.token
}
function imageRefs(state){
 const ids=new Set()
 function scan(row){if(row?.[4]&&/^[a-f0-9]{64}$/.test(row[4]))ids.add(row[4])}
 function scanTrash(item){
   if(item.row)scan(item.row)
   if(item.values?.Words)JSON.parse(item.values.Words).data.forEach(scan)
   Object.values(item.meta?.rows||{}).forEach(scan)
   item.nested?.forEach(scanTrash)
 }
 for(const [k,v] of Object.entries(state)){
   if(k.startsWith('toeicWords')){
     const edits=state.toeicLibrary?.[k.split(':')[1]||'ecl']?.rows||{}
     const offset=k==='toeicWords'?baseData.length:0
     v.data.forEach((row,i)=>{if(!(offset+i in edits))scan(row)})
   }
 }
 for(const m of Object.values(state.toeicLibrary||{}))Object.values(m.rows||{}).forEach(scan)
 state.toeicTrash?.forEach(scanTrash)
 return ids
}
function syncUI(text){
 $('syncState').textContent=text
 $('syncLogin').hidden=!!syncAccount
 $('syncActions').hidden=!syncAccount
}
function validateState(state){
 if(!state||Array.isArray(state)||typeof state!=='object')throw Error('format')
 if(Object.keys(state).some(k=>!syncKeyPattern.test(k)))throw Error('format')
 const ids=new Set((state.toeicFolders||[]).map(f=>f.id))
 if(!Number(state.toeicEclRemoved))ids.add('ecl')
 for(const id of ids)if(!/^[a-z0-9]+$/.test(id))throw Error('format')
 for(const k of Object.keys(state)){
   if(/^toeic(Words|History)/.test(k)&&!ids.has(k.split(':')[1]||'ecl'))throw Error('conflict')
   if(k.startsWith('toeicWords')&&!state[k].data.every(validCardShape))throw Error('format')
 }
 if(Object.keys(state.toeicLibrary||{}).some(id=>!ids.has(id)))throw Error('conflict')
}
async function synchronize(manual=false){
 if(!syncAccount||working)return
 if(!$('quiz').hidden||$('modify').open){
   if(manual)syncUI('Quitte ta séance ou termine tes modifications avant de synchroniser.')
   return
 }
 if(!manual&&$('pauseCloud').checked)return
 working=true
 for(const id of ['syncNow','syncOff','syncImages','pauseCloud'])$(id).disabled=true
 let client
 try{
   await vault.flush()
   const here=syncLocalCanonical()
   const guard=()=>{
     if(!sameData(here,syncLocalCanonical())||!$('quiz').hidden||$('modify').open)throw Error('race')
   }
   syncUI('Synchronisation en cours…')
   client=await meteredClient(syncAccount,manual)
   client.manual=manual
   const base=JSON.parse(vault.getItem('@base')||'{}')
   const replica=await readReplica(client,base)
   const {remote,record}=replica
   validateState(remote)
   let merged
   if(record===null&&Object.keys(base).length){
     if(!manual||!confirm('La copie distante a disparu. La recréer depuis cet appareil ?'))throw Error('missing')
     merged=here
   }
   try{
     merged=merged||canonical(mergeState(base,here,remote))
     validateState(merged)
   }catch{
     if(!manual)throw Error('conflict')
     const choice=prompt('Des modifications incompatibles existent. Exporte une sauvegarde avant de choisir. Tape APPAREIL pour remplacer la copie en ligne ou DISTANT pour remplacer les données de cet appareil. Annuler conserve les deux copies.')
     if(choice!=='APPAREIL'&&choice!=='DISTANT')throw Error('conflict')
     merged=choice==='APPAREIL'?here:remote
   }
   if(!sameData(here,merged)&&!manual&&(!$('result').hidden||!$('pause').hidden||(folder&&$('editor').open))){
     syncUI('Données disponibles. Ferme le formulaire ou reviens à l’accueil puis synchronise.')
     return
   }
   guard()
   const head=await publishReplica(client,replica,merged,guard)
   guard()
   const changed=!sameData(here,merged)
   if(changed){
     if(!manual&&document.activeElement?.matches('input,textarea,select')&&!$('settingsPanel').open)throw Error('race')
     // Discard a local resume pointer if the corresponding remote deck has gone.
     for(const f of catalog){
       if(f.id==='ecl'?Number(merged.toeicEclRemoved):!(merged.toeicFolders||[]).some(x=>x.id===f.id)){
         vault.removeItem(sourceKey(f.id,'toeicSession'))
         vault.removeItem(sourceKey(f.id,'toeicSettings'))
       }
     }
     for(const k of Object.keys(here))if(!(k in merged))vault.removeItem(k)
     for(const [k,v] of Object.entries(merged)){
       if(sameData(here[k],v))continue
       if(k==='toeicTrash'){
         const previous=JSON.parse(vault.getItem(k)||'[]')
         const localTrash=v.map(item=>{
           const old=previous.find(x=>x.uid===item.uid)
           if(!old?.values)return item
           return {...item,values:{...item.values,Session:old.values.Session,Settings:old.values.Settings}}
         })
         vault.setItem(k,syncJSON(localTrash))
       }else vault.setItem(k,syncJSON(v))
     }
   }
   vault.setItem('@head',syncJSON(head))
   vault.setItem('@base',syncJSON(merged))
   vault.setItem('@syncTime',String(Date.now()))
   await vault.flush()
   syncUI('Synchronisé · '+new Date().toLocaleString('fr-FR')+(client.missing?' · Images absentes en ligne. Active leur envoi sur l’appareil d’origine.':''))
   if(changed)client.reload=true
 }catch(err){
   const messages={limit:'Limite préventive atteinte. Tes données restent sur cet appareil.',large:'Envoi suspendu avant 90 % du stockage estimé. Désactive les images ou réduis le volume à transférer.',missing:'Copie distante absente. Lance une synchronisation manuelle pour la recréer.',conflict:'Conflit entre deux appareils. Exporte tes données avant de lancer une synchronisation manuelle.',race:'Modification pendant le transfert. Relance la synchronisation.',auth:'Accès refusé. Vérifie les règles et reconnecte cet appareil.',image:'Une image manque ou est endommagée.',format:'Données distantes incompatibles. Aucune importation.'}
   syncUI(messages[err.message]||'Synchronisation interrompue. Vérifie ta connexion et ton quota. Tes données locales restent disponibles.')
 }finally{
   if(client)try{await client.report()}catch{rememberMeter(client.meter)}
   working=false
   for(const id of ['syncNow','syncOff','syncImages','pauseCloud'])$(id).disabled=false
   if(client?.reload)reloadSaved()
 }
}
function initializeSync(){
 syncAccount=JSON.parse(vault.getItem('@account')||'null')
 $('syncImages').checked=vault.getItem('@syncImages')==='1'
 $('syncImages').onchange=()=>{
   vault.setItem('@syncImages',$('syncImages').checked?'1':'0')
   if(syncAccount)synchronize()
 }
 $('pauseCloud').checked=vault.getItem('@pauseCloud')==='1'
 $('pauseCloud').onchange=()=>{
   vault.setItem('@pauseCloud',$('pauseCloud').checked?'1':'0')
   if($('pauseCloud').checked)syncUI('Synchronisation automatique en pause. IndexedDB reste actif.')
   else synchronize()
 }
 renderMeter()
 $('syncLogin').onsubmit=async e=>{
   e.preventDefault()
   const button=e.target.querySelector('button')
   button.disabled=true
   try{
     const url=syncOrigin($('syncURL').value.trim())
     const key=$('syncKey').value.trim()
     const credentials=syncJSON({email:$('syncMail').value.trim(),password:$('syncPass').value,returnSecureToken:true})
     $('syncPass').value=''
     const response=await requestSync('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+encodeURIComponent(key),{
       method:'POST',headers:{'Content-Type':'application/json'},body:credentials
     })
     const a=await response.json()
     if(!a.localId||!a.idToken)throw Error('auth')
     const path=url+'/users/'+encodeURIComponent(a.localId)+'/state.json?shallow=true'
     const probe=await fetch(path,{signal:AbortSignal.timeout(20000),cache:'no-store',credentials:'omit',redirect:'error'})
     if(![401,403].includes(probe.status))throw Error('public')
     const previous=vault.getItem('@identity')
     const identity=url+'/'+a.localId
     if(previous&&previous!==identity&&!confirm('Changer de compte enverra tes données locales vers un autre compte. Continuer ?'))return
     if(previous!==identity)for(const k of ['@head','@base','@remoteSize','@syncTime'])vault.removeItem(k)
     syncAccount={url,key,uid:a.localId,refresh:a.refreshToken,token:a.idToken,until:Date.now()+Number(a.expiresIn)*1000}
     vault.setItem('@identity',identity)
     vault.setItem('@account',syncJSON(syncAccount))
     renderMeter()
     await synchronize(true)
   }catch(err){
     syncUI(err.message==='public'?'Base ouverte en lecture. Accès bloqué. Applique les règles privées.':'Connexion impossible. Vérifie les paramètres Firebase et le compte.')
   }finally{button.disabled=false}
 }
 $('syncOff').onclick=()=>{
   syncAccount=null
   vault.removeItem('@account')
   $('syncImages').checked=false
   vault.removeItem('@syncImages')
   vault.removeItem('@syncTime')
   $('syncLogin').reset()
   syncUI('Appareil déconnecté. Les copies locales et en ligne sont conservées.')
 }
 $('syncNow').onclick=()=>synchronize(true)
 const auto=()=>{if(!document.hidden&&navigator.onLine&&syncAccount&&!$('pauseCloud').checked)synchronize()}
 window.addEventListener('online',auto)
 document.addEventListener('visibilitychange',auto)
 window.addEventListener('study-saved',()=>{if(syncAccount){clearTimeout(syncTimer);syncTimer=setTimeout(auto,2500)}})
 let syncTimer
 $('syncMenu').addEventListener('toggle',()=>{
   if($('syncMenu').open&&syncAccount&&!working)auto()
 })
 if(syncAccount){
   const last=Number(vault.getItem('@syncTime'))
   syncUI($('pauseCloud').checked?'Synchronisation automatique en pause.':last?'Dernière synchronisation · '+new Date(last).toLocaleString('fr-FR'):'En attente de connexion')
   auto()
 }
}
