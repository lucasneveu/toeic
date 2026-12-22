function readInitial(key){
 try{return vault.getItem(key)}catch{return null}
}
// Keep the original row indexes stable for saved sessions and scores.
const overrides=JSON.parse(readInitial('toeicLibrary')||'{}')
const favorites=new Set(JSON.parse(readInitial('toeicFavorites')||'[]'))
const deleted=new Set()
function wordKey(id){return (cross?originByWord[id]:[folder.id,id]).join(':')}
function active(id){return !deleted.has(id)}
function removedCount(id){return Object.values(overrides[id]?.rows||{}).filter(x=>x===null).length}
function rowsFor(id){
 const list=wordsOf(id).data
 const rows=id==='ecl'?[...baseData,...list]:list
 for(const [i,row] of Object.entries(overrides[id]?.rows||{}))rows[i]=row
 return rows
}
function applyLibrary(){
 for(const f of catalog){
   const meta=overrides[f.id]
   if(meta?.name)f.name=meta.name
 }
 if(!folder)return
 let offset=0,index=0
 for(const f of cross?sources:[folder]){
   const meta=overrides[f.id]||{}
   const extra=wordsOf(f.id)
   const groups=f.id==='ecl'?[...baseNames,...extra.names]:extra.names
   groups.forEach((g,i)=>names[offset+i]=(cross?f.name+' · ':'')+(meta.groups?.[i]||g))
   rowsFor(f.id).forEach(row=>{
     if(!row)deleted.add(index)
     else data[index]=[offset+row[0],...row.slice(1)]
     index++
   })
   offset+=groups.length
 }
}
function isFavorite(i){return favorites.has(wordKey(i))}
function toggleFavorite(i){
 const k=wordKey(i)
 if(favorites.has(k))favorites.delete(k)
 else favorites.add(k)
 storeLocal('toeicFavorites',[...favorites])
 count()
}
function libraryActions(tr,id){
 const due=history[id]?.due
 if(anchors.mode!=='off'&&due>0){
   const date=new Date(due).toLocaleDateString('fr-FR')
   tr.children[0].append(el('br',''),el('small',(anchorDue(history[id])?'À revoir · ':'Prévu le ')+date))
 }
 if(data[id][4])tr.children[2].append(el('small',' [Image]'))
 const cell=el('td',''),fav=el('button',isFavorite(id)?'Retirer des favoris':'Favori')
 fav.onclick=()=>{toggleFavorite(id);fav.textContent=isFavorite(id)?'Retirer des favoris':'Favori'}
 cell.append(fav)
 if(!cross){
   const edit=el('button','Modifier')
   edit.onclick=()=>openWord(id)
   edit.className='editEntry'
   const remove=el('button','Supprimer')
   remove.className='removeEntry'
   remove.onclick=()=>removeEntry(id)
   cell.append(edit,remove)
   let touch,swiped=false
   tr.addEventListener('touchstart',event=>{
     touch=event.touches[0]
     swiped=false
   },{passive:true})
   tr.addEventListener('touchend',event=>{
     if(!touch)return
     const end=event.changedTouches[0],dx=end.clientX-touch.clientX
     if(Math.abs(dx)<55||Math.abs(dx)<2*Math.abs(end.clientY-touch.clientY))return
     swiped=true
     if(dx>0&&!tr.classList.contains('reveal'))fav.click()
     tr.classList.toggle('reveal',dx<0)
     setTimeout(()=>swiped=false,400)
   })
   tr.onclick=event=>{
     if(!swiped&&!event.target.closest('button')&&!window.getSelection().toString())openWord(id)
   }
 }
 tr.append(cell)
}
function signature(en,fr){return [en,fr].map(v=>v.normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ')).join('\n')}
function duplicate(en,fr,except=-1){
 return data.some((r,i)=>active(i)&&i!==except&&signature(en,fr)===signature(r[1],r[2]))
}
function updateLibrary(mutator){
 const meta=overrides[folder.id]||{groups:{},rows:{}}
 mutator(meta)
 overrides[folder.id]=meta
 if(storeLocal('toeicLibrary',overrides))reloadSaved()
}
function invalidateSession(id){
 if(!session?.ids.includes(id))return true
 if(!session.done&&!confirm('Cette modification mettra fin à ta séance en cours. Continuer ?'))return false
 vault.removeItem(key('toeicSession'))
 return true
}
function removeEntry(id){
 if(confirm('Mettre « '+data[id][1]+' » à la corbeille pour 30 jours ?')&&invalidateSession(id))trashWord(id)
}
function openWord(id){
 const [group,en,fr,alt,imageId]=data[id]
 editPictureField.reset(imageId)
 $('move').replaceChildren(...names.map((n,i)=>new Option(n,i)))
 $('move').value=group
 $('enEdit').value=en
 $('frEdit').value=fr
 $('altEdit').value=alt
 $('cancelEdit').onclick=()=>$('modify').close()
 $('removeWord').onclick=()=>removeEntry(id)
 $('updateWord').onsubmit=async e=>{
   e.preventDefault()
   const row=[Number($('move').value),$('enEdit').value.trim(),$('frEdit').value.trim(),$('altEdit').value.trim()]
   if(!row[1]||(!row[2]&&!editPictureField.has())||duplicate(row[1],row[2],id))return alert('Paire vide ou déjà présente.')
   if(!await editPictureField.attach(row)||!invalidateSession(id))return
   updateLibrary(m=>m.rows[id]=row)
 }
 $('modify').showModal()
}
function parseList(raw){
 const first=raw.trim().split(/\r?\n/)[0]
 const sep=first.includes('\t')?'\t':first.includes(';')?';':','
 const rows=[]
 let quoted=false,cell='',row=[]
 for(let i=0;i<raw.length;i++){
   const c=raw[i]
   if(c==='"'){
     if(quoted&&raw[i+1]==='"'){cell+='"';i++}
     else quoted=!quoted
   }else if(!quoted&&(c===sep||c==='\n')){
     row.push(cell.trim());cell=''
     if(c==='\n'){rows.push(row);row=[]}
   }else cell+=c
 }
 if(quoted)throw Error('Guillemets non fermés.')
 if(cell||row.length)rows.push([...row,cell.trim()])
 return rows
}
function addRows(){
 const group=Number($('group').value)
 if(!names[group])return alert('Crée d’abord une catégorie.')
 const seen=new Set(data.flatMap((r,i)=>active(i)?[signature(r[1],r[2])]:[]))
 const rows=[]
 let skipped=0,invalid=0
 for(const fields of parseList($('paste').value)){
   if(!fields.some(Boolean))continue
   const [en,fr]=fields
   if(/^(anglais|english|en)$/i.test(en)&&/^(français|francais|french|fr)$/i.test(fr))continue
   if(fields.length!==2||!en||!fr||en.length>250||fr.length>250){invalid++;continue}
   const pair=signature(en,fr)
   if(seen.has(pair)){skipped++;continue}
   rows.push([group,en,fr,''])
   seen.add(pair)
 }
 if(rows.length){
   const next=[...additions.data,...rows]
   if(!storeLocal(key('toeicWords'),{...additions,data:next}))return
   additions.data=next
   data.push(...rows)
   renderParts([...selected(),group])
   saveSettings()
   refreshView()
 }
 $('bulkStatus').textContent=rows.length+' ajouts · '+skipped+' doublons · '+invalid+' lignes invalides'
}
// Read only XML parts used by the first worksheet. No formula evaluation.
async function excel(file){
 const bytes=new Uint8Array(await file.arrayBuffer()),view=new DataView(bytes.buffer)
 const u16=i=>view.getUint16(i,true),u32=i=>view.getUint32(i,true)
 const decode=b=>new TextDecoder().decode(b)
 let end=bytes.length-22
 while(end>=0&&u32(end)!==0x06054b50)end--
 if(end<0)throw Error()
 const entries=new Map()
 for(let n=u16(end+10),p=u32(end+16);n>0;n--){
   if(u32(p)!==0x02014b50)throw Error()
   const name=decode(bytes.subarray(p+46,p+46+u16(p+28)))
   entries.set(name,p)
   p+=46+u16(p+28)+u16(p+30)+u16(p+32)
 }
 async function xml(name){
   const p=entries.get(name)
   if(p===undefined||u32(p+24)>8000000)throw Error()
   const offset=u32(p+42),start=offset+30+u16(offset+26)+u16(offset+28)
   let stream=new Blob([bytes.subarray(start,start+u32(p+20))]).stream()
   if(u16(p+10)===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'))
   let size=0
   const limited=stream.pipeThrough(new TransformStream({transform(chunk,c){
     size+=chunk.length
     if(size>8000000)throw Error()
     c.enqueue(chunk)
   }}))
   const text=await new Response(limited).text()
   if(/<!DOCTYPE/i.test(text))throw Error()
   const doc=new DOMParser().parseFromString(text,'application/xml')
   if(doc.querySelector('parsererror'))throw Error()
   return doc
 }
 const strings=entries.has('xl/sharedStrings.xml')?Array.from((await xml('xl/sharedStrings.xml')).querySelectorAll('si'),x=>x.textContent):[]
 const sheet=await xml('xl/worksheets/sheet1.xml')
 const lines=[]
 for(const row of sheet.querySelectorAll('row')){
   const pair=['','']
   for(const c of row.querySelectorAll('c')){
     const ref=c.getAttribute('r')
     if(!/^[AB]\d+$/.test(ref))continue
     const v=c.querySelector('v')?.textContent
     const value=c.getAttribute('t')==='s'?strings[+v]:c.querySelector('is')?.textContent||v||''
     pair[ref[0]==='A'?0:1]=String(value).replace(/[\r\n\t]/g,' ').replace(/"/g,'""')
   }
   lines.push('"'+pair.join('"\t"')+'"')
 }
 return lines.join('\n')
}

const snapshotKey='toeicRollback'
function appKeys(){
 return vault.keys().filter(k=>/^toeic(?:Trash|EclRemoved|Pause|Day:|Words|History|Session|Settings|Folders|Library|Favorites|Goal|Scale|TextSize|Appearance|Last|Dark)/.test(k))
}
function snapshot(){
 try{
   const content=Object.fromEntries(appKeys().sort().map(k=>[k,vault.getItem(k)]))
   if(!Object.keys(content).length)return
   const previous=JSON.parse(readLocal(snapshotKey)||'null')
   if(previous&&Date.now()-previous.at<86400000)return
   if(!Object.keys(content).some(k=>/^toeic(Words|Folders|History|Library|Favorites|Day:)/.test(k)))return
   vault.setItem(snapshotKey,JSON.stringify({at:Date.now(),content}))
 }catch{$('snapshotInfo').textContent='Copie indisponible. Exporte tes données.'}
}
function initializeLibrary(){
 initializePictures()
 $('installEcl').hidden=includeEcl
 $('installEcl').onclick=()=>{
   if(!restoreOriginalEcl())return
   vault.removeItem('toeicEclRemoved')
   reloadSaved()
 }
 $('cancelDelete').onclick=()=>$('deleteDialog').close()
 snapshot()
 window.addEventListener('pagehide',snapshot)
 const saved=JSON.parse(readLocal(snapshotKey)||'null')
 $('recover').disabled=!saved
 if(saved)$('snapshotInfo').textContent='Copie quotidienne du '+new Date(saved.at).toLocaleString('fr-FR')
 else if(!$('snapshotInfo').textContent)$('snapshotInfo').textContent='Une copie sera créée à la prochaine ouverture avec des données enregistrées.'
 $('recover').onclick=()=>{
   if(!saved||!confirm('Remplacer toutes les données locales de cette application par la copie précédente ?'))return
   const before=Object.fromEntries(appKeys().map(k=>[k,vault.getItem(k)]))
   function replace(content){
     for(const k of appKeys())vault.removeItem(k)
     for(const [k,v] of Object.entries(content))vault.setItem(k,v)
   }
   try{
     replace(saved.content)
     reloadSaved()
   }catch{
     replace(before)
     alert('Restauration impossible. Les données actuelles ont été conservées.')
   }
 }
 $('renameFolder').onclick=()=>{
   const value=prompt('Nom du répertoire',folder.name)?.trim()
   if(!value||value===folder.name)return
   if(catalog.some(f=>f.name.toLowerCase()===value.toLowerCase()))return alert('Ce nom existe déjà.')
   updateLibrary(m=>m.name=value)
 }
 $('renameGroup').onclick=()=>{
   const i=Number($('group').value)
   if(!names[i])return alert('Crée une catégorie.')
   const value=prompt('Nom de la catégorie',names[i])?.trim()
   if(!value||value===names[i])return
   if(names.some(n=>n.toLowerCase()===value.toLowerCase()))return alert('Ce nom existe déjà.')
   updateLibrary(m=>m.groups[i]=value)
 }
 $('bulk').onclick=()=>{try{addRows()}catch(e){$('bulkStatus').textContent=e.message}}
 $('sheet').onchange=async e=>{
   const file=e.target.files[0]
   if(!file)return
   try{
     if(file.size>5000000)throw Error()
     $('paste').value=/\.xlsx$/i.test(file.name)?await excel(file):await file.text()
     $('bulkStatus').textContent='Vérifie les deux colonnes avant de valider.'
   }catch{$('bulkStatus').textContent='Lecture impossible. Utilise un CSV UTF-8 ou colle les deux colonnes.'}
   e.target.value=''
 }
 if(folder&&!cross&&params.has('resume')&&session&&!session.done)$('resume').click()
}

// Preserve edits independently from the append-only vocabulary lists.
// Never silently replace different edits to the same word.
function mergeMetadata(archive,changes){
 const merged=JSON.parse(JSON.stringify(overrides))
 const saved=new Set(favorites)
 for(const {id,words} of archive.items){
   const meta=archive.library?.[id]
   const count=words.data.length+(id==='ecl'?baseData.length:0)
   const groups=words.names.length+(id==='ecl'?baseNames.length:0)
   if(!meta)continue
   const dest=merged[id]||{groups:{},rows:{}}
   if(meta.name!==undefined){
     if(typeof meta.name!=='string'||!meta.name.trim())throw Error()
     if(dest.name&&dest.name!==meta.name)throw Error('conflict')
     dest.name=meta.name
   }
   for(const field of ['groups','rows']){
     for(const [i,v] of Object.entries(meta[field]||{})){
       if(!/^(0|[1-9]\d*)$/.test(i))throw Error()
       if(field==='groups'){
         if(+i>=groups||typeof v!=='string'||!v.trim())throw Error()
       }else{
         if(+i>=count)throw Error()
         if(v!==null&&(!validCardShape(v)||!Number.isInteger(v[0])||v[0]<0||v[0]>=groups||!v.slice(1).every(t=>typeof t==='string')||!v[1].trim()||(!v[2].trim()&&!v[4])))throw Error()
       }
       if(i in dest[field]&&JSON.stringify(dest[field][i])!==JSON.stringify(v))throw Error('conflict')
       dest[field][i]=v
     }
   }
   merged[id]=dest
 }
 for(const ref of archive.favorites||[]){
   if(typeof ref!=='string'||!/^([a-z0-9]+):\d+$/.test(ref))throw Error()
   saved.add(ref)
 }
 changes.set('toeicLibrary',JSON.stringify(merged))
 changes.set('toeicFavorites',JSON.stringify([...saved]))
}

function confirmFolderRemoval(item,count){
 const dialog=$('deleteDialog')
 $('deleteDescription').textContent='« '+item.name+' » contient '+count+(count===1?' mot.':' mots.')+
   (item.id==='ecl'?' Tu pourras réinstaller la liste d’origine, sans tes modifications.':'')
 $('deleteForm').onsubmit=async e=>{
   e.preventDefault()
   $('confirmDelete').disabled=true
   try{
     await removeFolderData(item)
     reloadSaved()
   }catch{
     $('confirmDelete').disabled=false
     dialog.close()
     alert('Suppression annulée. Recharge la page et vérifie tes répertoires.')
   }
 }
 dialog.showModal()
}
async function removeFolderData(item){
 const id=item.id
 const changes=new Map()
 const removed=folderEntry(item)
 const currentFolders=JSON.parse(vault.getItem('toeicFolders')||'[]')
 if(id==='ecl')changes.set('toeicEclRemoved','1')
 else changes.set('toeicFolders',JSON.stringify(currentFolders.filter(f=>f.id!==id)))
 const edits=JSON.parse(vault.getItem('toeicLibrary')||'{}')
 delete edits[id]
 changes.set('toeicLibrary',JSON.stringify(edits))
 const stars=JSON.parse(vault.getItem('toeicFavorites')||'[]')
 changes.set('toeicFavorites',JSON.stringify(stars.filter(k=>!k.startsWith(id+':'))))
 for(const suffix of ['Words','History','Session','Settings']){
   changes.set(sourceKey(id,'toeic'+suffix),null)
 }
 if(JSON.parse(readLocal('toeicLast')||'null')===id)changes.set('toeicLast',null)
 const report=JSON.parse(readLocal('toeicPause')||'null')
 if(report&&(report.sourceIds?.includes(id)||(!report.sourceIds&&[item.name,'Révision croisée'].includes(report.folder)))){
   changes.set('toeicPause',null)
 }
 for(const k of vault.keys().filter(k=>k.startsWith('toeicDay:'))){
   const day=JSON.parse(vault.getItem(k))
   let modified=false
   for(const ref of Object.keys(day.words)){
     if(ref.startsWith(id+':')){delete day.words[ref];modified=true}
   }
   if(modified)changes.set(k,Object.keys(day.words).length?JSON.stringify(day):null)
 }
 changes.set('toeicTrash',JSON.stringify([...binItems().filter(x=>x.folder!==id),removed]))
 const before=new Map()
 function write(k,v){
   if(v===null)vault.removeItem(k)
   else vault.setItem(k,v)
 }
 try{
   for(const [k,v] of [...changes].sort((a,b)=>Number(a[1]!==null)-Number(b[1]!==null))){
     before.set(k,vault.getItem(k))
     write(k,v)
   }
 }catch(err){
   for(const [k,v] of [...before].reverse())write(k,v)
   throw err
 }
}
