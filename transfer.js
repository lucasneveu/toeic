// Firebase is an optional replica. The last common version and all working data live in IndexedDB.
let storageLimit=50_000_000
const monthlyLimit=5_000_000_000, pauseAt=.90
const bytesOf=value=>new TextEncoder().encode(value).length
const quotaMonth=()=>new Date().toISOString().slice(0,7)
const quotaKey=()=> '@usage:'+vault.getItem('@identity')+':'+quotaMonth()
function readMeter(){
 return JSON.parse(vault.getItem(quotaKey())||'null')||{
   device:crypto.randomUUID(),local:0,others:0,storage:Number(vault.getItem('@remoteSize')||0)
 }
}
function quotaStatus(meter){
 const ratio=Math.max(meter.storage/storageLimit,(meter.local+meter.others)/monthlyLimit)
 return ratio>=pauseAt?'pause':ratio>=.8?'warning':'ok'
}
function renderMeter(meter=readMeter()){
 const format=n=>new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2}).format(n/1e6)+' Mo'
 const down=meter.local+meter.others
 $('remoteUsage').textContent=format(meter.storage)+' / '+format(storageLimit)
 $('remoteBar').value=meter.storage/storageLimit
 $('monthlyUsage').textContent=format(down)+' / 5 Go'
 $('monthlyBar').value=down/monthlyLimit
 const status=quotaStatus(meter)
 $('quotaAlert').hidden=status==='ok'
 $('quotaAlert').textContent=status==='pause'?'Seuil de 90 % atteint. Synchronisation suspendue. Les révisions locales restent disponibles.':
 'Au moins 80 % du quota estimé. Vérifie la consommation dans Firebase.'
}
function rememberMeter(meter){
 vault.setItem(quotaKey(),syncJSON(meter))
 vault.setItem('@remoteSize',String(meter.storage))
 renderMeter(meter)
}
function estimateSize(record,index){
 let total=bytesOf(syncJSON(record))+1024
 for(const part of [...index.parts,...Object.values(index.photos)])total+=part.size+128
 return total
}
async function meteredClient(account,manual){
 const meter=readMeter()
 if(meter.local+meter.others>=monthlyLimit*pauseAt)throw Error('limit')
 const token=await authenticate(account)
 if(!account.admin){
   const {value}=await accountRequest('member/limit',token)
   meter.local+=4096
   if(![10,25,50].includes(value))throw Error('auth')
   storageLimit=value*1e6
   rememberMeter(meter)
 }
 if(quotaStatus(meter)==='pause'&&!manual)throw Error('limit')
 const root=syncOrigin(account.url)+'/users/'+encodeURIComponent(account.uid)+'/'
 const month='usage/'+quotaMonth(),auth='?auth='+encodeURIComponent(token)
 async function call(path,options={},expected=0){
   const write=!!options.method
   if(meter.local+meter.others+expected+4096>=monthlyLimit*pauseAt)throw Error('limit')
   meter.local+=4096
   const response=await requestSync(root+path+'.json'+auth+(write?'&print=silent':''),options)
   const text=await response.text()
   meter.local+=bytesOf(text)
   return {data:text?JSON.parse(text):null,etag:response.headers.get('etag')}
 }
 async function report(){
   try{
     if(meter.local+meter.others+8192<monthlyLimit*pauseAt)
       await call(month+'/'+meter.device,{method:'PUT',body:String(meter.local+4096)})
     if(meter.local+meter.others+8192<monthlyLimit*pauseAt){
       await call('summary',{method:'PUT',body:syncJSON({storage:meter.storage,down:meter.local+meter.others,month:quotaMonth()})})
     }
   }finally{rememberMeter(meter)}
 }
 const totals=(await call(month)).data||{}
 meter.local=Math.max(meter.local,Number(totals[meter.device]||0))
 meter.others=Object.entries(totals).reduce((sum,[id,n])=>id===meter.device?sum:sum+Number(n),0)
 rememberMeter(meter)
 return {call,meter,report}
}
// Keep each field independent. Fixed groups avoid rewriting the rest of a long deck after one change.
async function splitState(state){
 const blocks=new Map()
 async function put(key,type,offset,payload){
   const text=syncJSON(payload)
   for(let i=0;i<text.length;){
     let end=Math.min(text.length,i+65536)
     if(end<text.length&&/[\uD800-\uDBFF]/.test(text[end-1]))end--
     const value=syncJSON([key,type,offset,i,text.slice(i,end)])
     const hash=await digestPicture(new Blob([value]))
     blocks.set(hash,value)
     i=end
   }
 }
 for(const [key,value] of Object.entries(state)){
   if(key.startsWith('toeicWords')){
     await put(key,'names',0,value.names)
     for(let i=0;i<value.data.length;i+=128)await put(key,'rows',i,value.data.slice(i,i+128))
   }else if(key.startsWith('toeicHistory')){
     const pages=new Map()
     for(const [id,h] of Object.entries(value)){
       const page=Math.floor(Number(id)/128)
       if(!pages.has(page))pages.set(page,{})
       pages.get(page)[id]=h
     }
     if(!pages.size)pages.set(0,{})
     for(const [page,entries] of pages)await put(key,'scores',page,entries)
   }else await put(key,'value',0,value)
 }
 return blocks
}
function joinBlocks(values){
 const result=Object.create(null)
 let text='',previous=''
 for(let i=0;i<values.length;i++){
   const [key,type,offset,start,piece]=JSON.parse(values[i])
   const label=syncJSON([key,type,offset])
   if(!syncKeyPattern.test(key)||typeof piece!=='string'||start!==text.length||(start&&previous!==label))throw Error('format')
   previous=label
   text+=piece
   if(i+1<values.length&&JSON.parse(values[i+1])[3]!==0)continue
   const value=JSON.parse(text)
   text=''
   if(type==='value')result[key]=value
   else if(type==='names')result[key]={names:value,data:[]}
   else if(type==='rows'){
     if(result[key].data.length!==offset)throw Error('format')
     result[key].data.push(...value)
   }else if(type==='scores')Object.assign(result[key]??=Object.create(null),value)
   else throw Error('format')
 }
 return canonical(result)
}
function readIndex(record){
 if(!record||record.format===1)return {parts:[],photos:{}}
 if(record.format!==2)throw Error('format')
 const index=JSON.parse(record.index)
 if(!Array.isArray(index.parts)||!index.photos)throw Error('format')
 for(const entry of [...index.parts,...Object.values(index.photos)]){
   if(!/^(?:blocks|images)\/[a-f0-9-]{32,64}$/.test(entry.path)||!Number.isSafeInteger(entry.size)||entry.size<0)throw Error('format')
 }
 return index
}
async function readReplica(client,base){
 const {call,meter}=client
 const saved=JSON.parse(vault.getItem('@head')||'null')
 if(saved&&sameData(syncLocalCanonical(),base)&&!client.manual){
   const version=(await call('state/version')).data
   if(version===saved.version)return {remote:base,record:saved,index:readIndex(saved),cached:true}
 }
 const {data:record,etag}=await call('state',{headers:{'X-Firebase-ETag':'true'}})
 const index=readIndex(record)
 if(!record)return {remote:{},index,record,etag}
 if(record.format===1){
   const remote=canonical(JSON.parse(record.content))
   for(const id of imageRefs(remote))index.photos[id]={path:'images/'+id,size:0}
   return {remote,index,record,etag}
 }
 meter.storage=estimateSize(record,index)
 if(meter.storage>=storageLimit*pauseAt&&!client.manual)throw Error('limit')
 const known=await splitState(base)
 const values=[]
 for(const part of index.parts){
   let value=known.get(part.hash)
   if(!value){
     value=(await call(part.path,{},part.size)).data
     if(typeof value!=='string'||await digestPicture(new Blob([value]))!==part.hash)throw Error('race')
   }
   values.push(value)
 }
 return {remote:joinBlocks(values),index,record,etag}
}
function syncLocalCanonical(){return canonical(syncLocal())}
async function copyImages(client,old,merged,next,uploads){
 const wanted=imageRefs(merged)
 const enabled=$('syncImages').checked
 let missing=0
 for(const id of wanted){
   const entry=old.photos[id]
   if(entry)next.photos[id]=entry
   if(!enabled)continue
   if(entry?.size&&await pictureStore(store=>store.count(id)))continue
   let blob=await pictureStore(store=>store.get(id))
   if(!blob&&entry){
     const encoded=(await client.call(entry.path,{},entry.size)).data
     if(!encoded?.startsWith('data:image/jpeg;base64,'))throw Error('image')
     blob=new Blob([Uint8Array.from(atob(encoded.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/jpeg'})
     if(await digestPicture(blob)!==id)throw Error('image')
     await pictureStore(store=>store.put(blob,id),'readwrite')
   }
   if(!blob){missing++;continue}
   if(!entry){
     const photo={path:'images/'+crypto.randomUUID(),size:25+4*Math.ceil(blob.size/3)}
     next.photos[id]=photo
     uploads.push({entry:photo,image:id})
   }else if(!entry.size)next.photos[id]={...entry,size:25+4*Math.ceil(blob.size/3)}
 }
 return missing
}
async function publishReplica(client,replica,merged,guard){
 const {call,meter}=client
 const {index,record}=replica
 const next={parts:[],photos:{}},uploads=[]
 const oldParts=new Map(index.parts.map(p=>[p.hash,p]))
 const blocks=await splitState(merged)
 for(const [hash,value] of blocks){
   const known=oldParts.get(hash)
   if(known){next.parts.push(known);continue}
   const body=syncJSON(value)
   const entry={path:'blocks/'+crypto.randomUUID(),size:bytesOf(body),hash}
   next.parts.push(entry)
   uploads.push({entry,body})
 }
 client.missing=await copyImages(client,index,merged,next,uploads)
 const head={format:2,version:crypto.randomUUID(),index:syncJSON(next)}
 if(record?.format===2&&head.index===record.index)return record
 if(replica.cached){
   const fresh=await call('state',{headers:{'X-Firebase-ETag':'true'}})
   if(fresh.data?.version!==record.version)throw Error('race')
   replica.etag=fresh.etag
 }
 if(!replica.etag||bytesOf(head.index)>9_000_000)throw Error('format')
 const projected=estimateSize(head,next)
 const peak=meter.storage+uploads.reduce((n,x)=>n+x.entry.size+128,0)
 if(projected>=storageLimit*pauseAt||peak>=storageLimit*pauseAt&&projected>=meter.storage)throw Error('large')
 const uploaded=[]
 let committing=false
 try{
   for(const upload of uploads){
     const body=upload.body||syncJSON(await asDataURL(await pictureStore(s=>s.get(upload.image))))
     await call(upload.entry.path,{method:'PUT',body})
     uploaded.push(upload.entry.path)
   }
   guard()
   committing=true
   await call('state',{method:'PUT',headers:{'if-match':replica.etag},body:syncJSON(head)})
 }catch(err){
   // A lost response might hide a successful commit. Never delete its blocks.
   if(!committing||err.message==='race')for(const path of uploaded)try{await call(path,{method:'DELETE'})}catch{}
   throw err
 }
 meter.storage=projected
 const used=new Set([...next.parts,...Object.values(next.photos)].map(x=>x.path))
 for(const old of [...index.parts,...Object.values(index.photos)]){
   if(!used.has(old.path))try{await call(old.path,{method:'DELETE'})}catch{meter.storage+=old.size}
 }
 return head
}
