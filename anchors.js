// Preferences stay on this device. Deadlines travel with the existing score blocks.
const anchorDefaults={mode:'fixed',right:2,wrong:7,hard:1,easy:14}
let anchors={...anchorDefaults,...JSON.parse(vault.getItem('@anchors')||'{}')}
function anchorDays(h,grade){
 const days=anchors[grade]
 if(anchors.mode!=='progressive'||grade==='wrong')return days
 return Math.min(90,days*2**(h?.step||0))
}
function schedule(h,ok,grade){
 if(anchors.mode==='off'){
   h.due=0
   delete h.step
   return
 }
 const days=anchorDays(h,ok?grade||'right':'wrong')
 const date=new Date()
 date.setDate(date.getDate()+days)
 date.setHours(0,0,0,0)
 h.due=date.getTime()
 if(ok&&anchors.mode==='progressive')h.step=Math.min(7,(h.step||0)+1)
 else delete h.step
}
function anchorDue(h){
 return anchors.mode!=='off'&&h?.due>0&&h.due<=Date.now()
}
function anchorButtons(h,levels){
 for(const [id,label,grade] of [
   ['wrong',levels?'Oublié':'À revoir','wrong'],['right',levels?'Bien':'Je connais','right'],
   ['difficult','Difficile','hard'],['easy','Facile','easy']
 ]){
   const days=anchorDays(h,grade)
   const enabled=anchors.mode!=='off'
   $(id).textContent=label+(enabled?' · '+days+' j':'')
   $(id).title=enabled?'Prochaine révision dans '+days+' j':''
 }
}
function renderAnchors(){
 const out=$('anchorOverview')
 out.hidden=anchors.mode==='off'
 if(out.hidden)return
 const days=new Map(),decks=[]
 const now=Date.now(),start=new Date(now).setHours(0,0,0,0)
 let late=0,today=0
 for(const f of catalog){
   const scores=scoresOf(f.id),rows=rowsFor(f.id)
   let ready=false
   for(const [i,h] of Object.entries(scores)){
     if(!rows[i]||!(h?.due>0))continue
     const d=new Date(h.due).setHours(0,0,0,0)
     if(!Number.isFinite(d))continue
     if(h.due<=now){
       ready=true
       if(d<start)late++
       else today++
     }else days.set(d,(days.get(d)||0)+1)
   }
   if(ready)decks.push(f.id)
 }
 $('anchorCount').textContent=today+' à réviser aujourd’hui · '+late+' en retard'
 $('anchorReview').hidden=!decks.length
 $('anchorReview').onclick=()=>{
   const q=new URLSearchParams({anchors:'1'})
   for(const id of decks)q.append(decks.length===1?'folder':'source',id)
   navigateSaved('?'+q)
 }
 const calendar=$('anchorCalendar')
 calendar.replaceChildren()
 for(const [date,n] of [...days].sort(([a],[b])=>a-b).slice(0,7)){
   const row=el('div','')
   row.append(el('span',new Date(date).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'})),el('strong',n+(n===1?' mot':' mots')))
   calendar.append(row)
 }
 if(!days.size)calendar.textContent='Aucune autre échéance prévue.'
}
function resetAnchors(){
 if(!confirm('Effacer les échéances et les séries d’ancrage de tous les répertoires ? Les scores et les statistiques seront conservés.'))return
 function clear(h){
   if(h){h.due=0;delete h.step}
 }
 for(const f of catalog){
   const scores=scoresOf(f.id)
   for(const h of Object.values(scores))clear(h)
   if(Object.keys(scores).length)storeLocal(sourceKey(f.id,'toeicHistory'),scores)
   const k=sourceKey(f.id,'toeicSession')
   const saved=JSON.parse(readLocal(k)||'null')
   if(saved?.baseline){
     Object.values(saved.baseline).forEach(clear)
     storeLocal(k,saved)
   }
 }
 Object.values(history).forEach(clear)
 Object.values(session?.baseline||{}).forEach(clear)
 refreshAnchors()
 $('anchorStatus').textContent='Échéances réinitialisées.'
}
function refreshAnchors(){
 const off=anchors.mode==='off'
 $('filter').querySelector('[value="due"]').disabled=off
 if(off&&$('filter').value==='due')$('filter').value='all'
 if(!folder)renderAnchors()
 if(folder){
   count()
   if(!$('browse').hidden)refreshView()
 }
}
function initializeAnchors(){
 const form=$('anchorForm')
 for(const [k,v] of Object.entries(anchors))form.elements.namedItem(k).value=v
 form.onsubmit=e=>{
   e.preventDefault()
   const fields=new FormData(form)
   anchors={mode:fields.get('mode')}
   for(const k of ['right','wrong','hard','easy'])anchors[k]=Number(fields.get(k))
   storeLocal('@anchors',anchors)
   refreshAnchors()
   $('anchorStatus').textContent='Réglages enregistrés sur cet appareil.'
 }
 form.oninput=()=>$('anchorStatus').textContent=''
 $('anchorReset').onclick=resetAnchors
 if(folder)$('activity').prepend($('anchorOverview'))
 if(folder&&params.get('anchors')==='1'){
   params.delete('anchors')
   window.history.replaceState(window.history.state,'','?'+params)
   if(anchors.mode!=='off'){
     $('filter').value='due'
     $('challenge').value='standard'
     $('mode').value='flash'
     $('limit').value='all'
     for(const box of $('parts').querySelectorAll('input'))box.checked=true
     syncModes()
     updateRules()
     home()
   }
 }
 refreshAnchors()
 // Refresh local dates at midnight without contacting Firebase.
 let timer
 function refreshDates(){
   clearTimeout(timer)
   if(document.hidden)return
   if(!folder||!$('activity').hidden)renderAnchors()
   if(!$('menu').hidden)count()
   const midnight=new Date().setHours(24,0,0,0)
   timer=setTimeout(refreshDates,Math.max(1000,midnight-Date.now()+100))
 }
 document.addEventListener('visibilitychange',refreshDates)
 refreshDates()
}
