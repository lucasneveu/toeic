const retention=30*86400000
function binItems(){return JSON.parse(vault.getItem('toeicTrash')||'[]')}
function saveBin(items){
 if(items.length)vault.setItem('toeicTrash',JSON.stringify(items))
 else vault.removeItem('toeicTrash')
}
function newEntry(type,id,name){
 return {type,folder:id,name,expires:Date.now()+retention,uid:crypto.randomUUID()}
}
function folderEntry(item){
 const id=item.id,entry=newEntry('folder',id,item.name)
 entry.original=folderRecords.find(f=>f.id===id)
 entry.meta=overrides[id]
 entry.stars=[...favorites].filter(k=>k.startsWith(id+':'))
 entry.nested=binItems().filter(x=>x.folder===id)
 entry.values={}
 for(const suffix of ['Words','History','Session','Settings']){
   const value=readLocal(sourceKey(id,'toeic'+suffix))
   if(value!==null)entry.values[suffix]=value
 }
 entry.days={}
 for(const k of vault.keys().filter(k=>k.startsWith('toeicDay:'))){
   const day=JSON.parse(readLocal(k))
   const words=Object.fromEntries(Object.entries(day.words).filter(([ref])=>ref.startsWith(id+':')))
   if(Object.keys(words).length)entry.days[k]={words,ms:Object.keys(words).length===Object.keys(day.words).length?day.ms:0}
 }
 return entry
}
function trashWord(i){
 const entry=newEntry('word',folder.id,data[i][1])
 entry.i=i
 entry.row=data[i]
 entry.star=isFavorite(i)
 entry.score=history[i]
 const meta=overrides[folder.id]||{groups:{},rows:{}}
 meta.rows[i]=null
 overrides[folder.id]=meta
 favorites.delete(wordKey(i))
 delete history[i]
 saveBin([...binItems(),entry])
 vault.setItem('toeicFavorites',JSON.stringify([...favorites]))
 vault.setItem(key('toeicHistory'),JSON.stringify(history))
 vault.setItem('toeicLibrary',JSON.stringify(overrides))
 reloadSaved()
}
function restoreOriginalEcl(){
 const old=binItems().find(x=>x.type==='folder'&&x.folder==='ecl')
 if(!old)return true
 if(!confirm('Restaurer ECL avec tes données depuis la corbeille ?'))return false
 restoreEntry(old)
 return false
}
function restoreEntry(entry){
 if(entry.expires<=Date.now())return reloadSaved()
 const id=entry.folder
 const items=binItems().filter(x=>x.uid!==entry.uid)
 const meta=JSON.parse(readLocal('toeicLibrary')||'{}')
 const stars=new Set(JSON.parse(readLocal('toeicFavorites')||'[]'))
 if(entry.type==='word'){
   if(!catalog.some(f=>f.id===id)||meta[id]?.rows?.[entry.i]!==null)return alert('La liste a changé. Restauration annulée pour éviter un écrasement.')
   const original=wordsOf(id).data[entry.i-(id==='ecl'?baseData.length:0)]||baseData[entry.i]
   if(JSON.stringify(original)===JSON.stringify(entry.row))delete meta[id].rows[entry.i]
   else meta[id].rows[entry.i]=entry.row
   if(entry.star)stars.add(id+':'+entry.i)
   if(entry.score){
     const scores=scoresOf(id)
     scores[entry.i]=entry.score
     vault.setItem(sourceKey(id,'toeicHistory'),JSON.stringify(scores))
   }
 }else{
   if(catalog.some(f=>f.id===id))return alert('Ce répertoire existe déjà.')
   if(id==='ecl')vault.removeItem('toeicEclRemoved')
   else vault.setItem('toeicFolders',JSON.stringify([...folders,entry.original]))
   const info=entry.meta||{rows:{},groups:{}}
   if(catalog.some(f=>f.name===entry.name))info.name=entry.name+' (restauré)'
   meta[id]=info
   for(const suffix of ['Words','History','Session','Settings']){
     if(entry.values[suffix]!==undefined)vault.setItem(sourceKey(id,'toeic'+suffix),entry.values[suffix])
   }
   for(const star of entry.stars)stars.add(star)
   for(const [k,d] of Object.entries(entry.days)){
     if(!/^toeicDay:\d{4}-\d\d-\d\d$/.test(k))continue
     const day=JSON.parse(readLocal(k)||'{"words":{},"ms":0}')
     Object.assign(day.words,d.words)
     day.ms+=d.ms
     vault.setItem(k,JSON.stringify(day))
   }
   items.push(...entry.nested.filter(x=>x.expires>Date.now()))
 }
 vault.setItem('toeicLibrary',JSON.stringify(meta))
 vault.setItem('toeicFavorites',JSON.stringify([...stars]))
 saveBin(items)
 reloadSaved()
}
function renderBin(){
 const items=binItems()
 $('binCount').textContent='('+items.length+')'
 const out=$('binList')
 out.replaceChildren()
 if(!items.length)out.textContent='La corbeille est vide.'
 for(const item of items.reverse()){
   const row=el('div','')
   const title=el('strong',(item.type==='word'?'Mot · ':'Répertoire · ')+item.name)
   const restore=el('button','Restaurer')
   restore.onclick=()=>restoreEntry(item)
   row.append(title,el('small','Jusqu’au '+new Date(item.expires).toLocaleString('fr-FR')),restore)
   out.append(row)
 }
}
function expireTrash(){
 const entries=binItems()
 const live=entries.filter(x=>x.expires>Date.now())
 for(const item of live)if(item.nested)item.nested=item.nested.filter(x=>x.expires>Date.now())
 saveBin(live)
}
function initializeBin(){
 expireTrash()
 $('binMenu').addEventListener('toggle',()=>{expireTrash();renderBin()})
 renderBin()
}
