// The fifth, optional field is the content ID. Only the binary data lives in IndexedDB.
function validCardShape(row){
 return Array.isArray(row)&&(row.length===4||(row.length===5&&typeof row[4]==='string'&&/^[a-f0-9]{64}$/.test(row[4])))
}
let pictureDb
function openPictures(){
 if(!pictureDb)pictureDb=new Promise((resolve,reject)=>{
   const request=indexedDB.open('toeic-pictures'+profileSuffix,1)
   request.onupgradeneeded=()=>request.result.createObjectStore('pictures')
   request.onsuccess=()=>resolve(request.result)
   request.onerror=()=>reject(request.error)
 })
 return pictureDb
}
async function pictureStore(action,mode='readonly'){
 const db=await openPictures()
 return new Promise((resolve,reject)=>{
   const tx=db.transaction('pictures',mode)
   const req=action(tx.objectStore('pictures'))
   tx.oncomplete=()=>resolve(req?.result)
   tx.onabort=()=>reject(tx.error)
 })
}
async function digestPicture(blob){
 const bytes=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
}
async function compressPicture(file){
 const heic=/^image\/hei[cf]$/i.test(file.type)||/\.hei[cf]$/i.test(file.name)
 if(!heic&&!['image/jpeg','image/webp','image/png'].includes(file.type))throw Error('format')
 const source=new Image()
 source.src=URL.createObjectURL(file)
 try{
   try{await source.decode()}catch{throw Error(heic?'heic':'format')}
   const ratio=Math.min(1,1280/Math.max(source.naturalWidth,source.naturalHeight))
   const canvas=document.createElement('canvas')
   canvas.width=Math.max(1,Math.round(source.naturalWidth*ratio))
   canvas.height=Math.max(1,Math.round(source.naturalHeight*ratio))
   const ctx=canvas.getContext('2d')
   ctx.fillStyle='white'
   ctx.fillRect(0,0,canvas.width,canvas.height)
   ctx.drawImage(source,0,0,canvas.width,canvas.height)
   let blob
   for(const quality of [.78,.68,.58]){
     blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality))
     if(!blob||blob.size<=180000)break
   }
   if(blob?.size>320000){
     const small=document.createElement('canvas')
     small.width=Math.max(1,Math.round(canvas.width*.75))
     small.height=Math.max(1,Math.round(canvas.height*.75))
     small.getContext('2d').drawImage(canvas,0,0,small.width,small.height)
     blob=await new Promise(resolve=>small.toBlob(resolve,'image/jpeg',.65))
   }
   if(!blob)throw Error('format')
   return blob
 }finally{URL.revokeObjectURL(source.src)}
}
function displayBlob(img,blob){
 if(img.src)URL.revokeObjectURL(img.src)
 img.removeAttribute('src')
 img.hidden=!blob
 if(blob)img.src=URL.createObjectURL(blob)
}
function pictureField(file,preview,remove,translation){
 const input=$(file),img=$(preview),button=$(remove)
 let existing,version=0
 function update(){
   const selected=input.files[0]
   displayBlob(img,selected)
   button.hidden=!selected&&!existing
   $(translation).required=button.hidden
   const current=++version
   if(!selected&&existing)pictureStore(s=>s.get(existing)).then(blob=>{
     if(version===current)displayBlob(img,blob)
   }).catch(()=>{})
 }
 function reset(id){
   existing=id
   input.value=''
   update()
 }
 input.onchange=update
 button.onclick=()=>reset()
 let saving=false
 return {reset,has:()=>!!existing||!!input.files[0],async attach(row){
   if(saving)return false
   const file=input.files[0]
   if(!file){
     if(existing)row.push(existing)
     return true
   }
   const current=version
   saving=true
   try{
     const blob=await compressPicture(file)
     const id=await digestPicture(blob)
     await pictureStore(store=>store.put(blob,id),'readwrite')
     row.push(id)
     return current===version
   }catch(err){
     alert(err.message==='heic'?'Ce navigateur ne sait pas lire cette photo HEIC. Ouvre-la dans Safari 17 ou plus récent, ou exporte-la en JPEG.':err.message==='format'||err.name==='EncodingError'?'Image illisible. Choisis un fichier JPEG, PNG ou WebP.':'Image non enregistrée. Vérifie le stockage disponible et les autorisations du navigateur.')
     return false
   }finally{saving=false}
 }}
}
let newPicture,editPictureField
function initializePictures(){
 $('openSettings').addEventListener('click',pictureUsage)
 newPicture=pictureField('picture','preview','clearPicture','french')
 editPictureField=pictureField('editPicture','editPreview','removePicture','frEdit')
}
let pictureVersion=0
async function showPicture(row,mode,flipped){
 const current=++pictureVersion,img=$('cardPicture')
 displayBlob(img,null)
 if(mode!=='flash'||!row[4])return
 $('audioFr').disabled=!row[2]
 const imageSide=(direction()==='fr')!==flipped
 if(!imageSide){
   $('lang').textContent='TEXTE'
   return
 }
 $('word').textContent=''
 $('lang').textContent='IMAGE'
 $('note').textContent=''
 try{
   const blob=await pictureStore(store=>store.get(row[4]))
   if(!blob)throw Error('missing')
   if(current===pictureVersion)displayBlob(img,blob)
 }catch{
   if(current===pictureVersion)$('word').textContent=row[2]||'Image absente. Active la synchronisation des images sur les deux appareils.'
 }
}
function pictureIds(archive){
 const ids=new Set()
 for(const {id,words} of archive.items){
   const offset=id==='ecl'?baseData.length:0
   const edits=archive.library?.[id]?.rows||{}
   words.data.forEach((row,i)=>{
     if(!(offset+i in edits)&&row[4])ids.add(row[4])
   })
   for(const row of Object.values(edits))if(row?.[4])ids.add(row[4])
 }
 return ids
}
function asDataURL(blob){
 return new Promise((resolve,reject)=>{
   const reader=new FileReader()
   reader.onload=()=>resolve(reader.result)
   reader.onerror=()=>reject(reader.error)
   reader.readAsDataURL(blob)
 })
}
async function exportPictures(archive){
 archive.images={}
 archive.missingImages=[]
 for(const id of pictureIds(archive)){
   const blob=await pictureStore(store=>store.get(id))
   if(blob)archive.images[id]=await asDataURL(blob)
   else archive.missingImages.push(id)
 }
}
async function importPictures(archive){
 const images=new Map()
 for(const id of pictureIds(archive)){
   const encoded=archive.images?.[id]
   if(!encoded&&Array.isArray(archive.missingImages)&&archive.missingImages.includes(id))continue
   if(typeof encoded!=='string'||!encoded.startsWith('data:image/jpeg;base64,'))throw Error()
   const bytes=Uint8Array.from(atob(encoded.split(',')[1]),c=>c.charCodeAt(0))
   const blob=new Blob([bytes],{type:'image/jpeg'})
   if(await digestPicture(blob)!==id)throw Error()
   images.set(id,blob)
 }
 if(images.size)try{
   await pictureStore(store=>images.forEach((blob,id)=>store.put(blob,id)),'readwrite')
 }catch{throw Error('storage')}
}

async function pictureUsage(){
 const output=$('pictureUsage')
 let count=0,bytes=0
 try{
   await pictureStore(store=>{
     const request=store.openCursor()
     request.onsuccess=()=>{
       const cursor=request.result
       if(!cursor)return
       count++
       bytes+=cursor.value.size
       cursor.continue()
     }
   })
   const size=new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2}).format(bytes/1000000)
   output.textContent=count+(count===1?' image stockée':' images stockées')+' sur cet appareil · '+size+' Mo'
 }catch{output.textContent='Stockage des images inaccessible sur cet appareil.'}
}
