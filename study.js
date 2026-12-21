const rules = {
 standard:'',
 smart:'Les mots oubliés ou arrivés à échéance passent en premier.',
 exam:'Réponses écrites en 5 minutes. Chaque mot non traité vaut zéro. Correction à la fin.',
 perfect:'Chaque erreur revient en fin de séance jusqu’à réussite.',
 pairs:'Associe les mots anglais aux traductions françaises par séries de six.',
 speed:'Trouve le plus de traductions possible en 60 secondes, en QCM.',
 survival:'La troisième erreur termine la séance.',
 letters:'Remets les lettres dans l’ordre et écris le mot anglais.',
 reverse:'Les questions alternent français et anglais à chaque carte.'
}
const forcedModes={exam:'write',speed:'qcm',letters:'write',pairs:'pairs'}
function updateRules(){
 const type=$('challenge').value
 $('rules').textContent=rules[type]
 $('rules').hidden=!rules[type]
 for(const b of $('modes').children){
   b.disabled=!!forcedModes[type]
   b.setAttribute('aria-pressed',b.value===(forcedModes[type]||$('mode').value))
 }
 $('dir').disabled=['pairs','letters','reverse'].includes(type)
 $('levelsLabel').hidden=!!forcedModes[type]||$('mode').value!=='flash'
}
function studyConfig(){
 const challenge=$('challenge').value
 return {challenge,mode:forcedModes[challenge]||$('mode').value,
 dir:challenge==='letters'?'fr':$('dir').value,levels:$('levels').checked}
}
function prioritize(ids){
 const rank=id=>{
   const h=history[id]
   if(!h?.tries)return 1.1
   if(h.due>Date.now())return h.streak===0?1.05:2+h.due/1e14
   return h.correct/h.tries-1/(1+h.streak)
 }
 return [...ids].sort((a,b)=>rank(a)-rank(b))
}
function schedule(h,ok,grade){
 const levels=session.config.levels&&session.config.mode==='flash'
 const days=grade==='hard'?1:grade==='easy'?7:levels?3:1
 h.due=Date.now()+(ok?Math.min(90,days*2**(h.streak-1))*86400000:300000)
}
function expired(){
 if(session?.deadline&&!session.done&&Date.now()>=session.deadline){
   finish()
   return true
 }
 return false
}
let lastTick=0
function tick(){
 if(!session||session.done||$('quiz').hidden){lastTick=0;return}
 if(document.hidden){lastTick=0;return}
 if(expired())return
 const now=Date.now()
 const seconds=session.deadline?Math.ceil((session.deadline-now)/1000):Math.floor((now-session.start-(session.pausedMs||0))/1000)
 $('clock').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
 if(lastTick&&!document.hidden&&now-lastTick<1500&&$('save').checked){
   activeTime+=now-lastTick
   if(activeTime>=5000)flushTime()
 }
 lastTick=now
}
function afterAnswer(ok){
 const type=session.config.challenge
 if(type==='survival'&&Object.values(session.answers).filter(a=>!a.ok).length>=3)return finish()
 if(type==='perfect'&&!ok){
   session.ids.push(session.ids[session.index])
   session.directions.push(direction())
   persist()
   $('next').textContent='Suivant'
 }
 if(['exam','speed','pairs'].includes(type))advance()
}
function renderStudy(){
 const {challenge:type,levels}=session.config
 const i=session.index,a=session.answers[i],id=session.ids[i]
 const locked=['pairs','speed','exam','survival','perfect'].includes(type)
 $('status').textContent=(i+1)+' / '+session.ids.length+' · '+($('mode').querySelector('[value="'+session.config.mode+'"]')?.textContent||'Association')
 $('favorite').textContent=isFavorite(id)?'Retirer des favoris':'Ajouter aux favoris'
 $('favorite').onclick=()=>{toggleFavorite(id);renderStudy()}
 $('difficult').hidden=$('easy').hidden=!levels
 if(levels&&session.config.mode==='flash'&&!a){
   const factor=2**(history[id]?.streak||0)
   for(const [button,days] of [['difficult',1],['right',3],['easy',7]]){
     $(button).title='Prochaine révision dans '+Math.min(90,days*factor)+' j'
   }
   $('wrong').title='Prochaine révision dans 5 min'
   $('difficult').textContent='Difficile · '+Math.min(90,factor)+' j'
   $('easy').textContent='Facile · '+Math.min(90,7*factor)+' j'
 }
 $('wrong').textContent=levels?'Oublié':'À revoir'
 $('right').textContent=levels?'Bien · '+Math.min(90,3*2**(history[id]?.streak||0))+' j':'Je connais'
 if(levels)$('wrong').textContent='Oublié · 5 min'
 else $('wrong').title=$('right').title=''
 $('prev').hidden=locked
 $('edit').hidden=locked||!a
 $('next').hidden=['exam','speed','pairs'].includes(type)
 $('audio').parentElement.hidden=['letters','exam','pairs'].includes(type)
 $('tools').hidden=type==='pairs'||type==='exam'
 $('form').querySelector('button').textContent=type==='exam'?'Valider et continuer':'Vérifier'
 $('clock').hidden=false
 $('scores').hidden=type==='exam'
 $('focusMode').hidden=session.config.mode!=='flash'
 $('pairs').hidden=type!=='pairs'
 document.body.classList.toggle('matching',type==='pairs')
 if(type==='pairs'&&!a)renderPairs()
 if(type==='speed'&&!a&&session.index>0){
   const last=session.answers[session.index-1]
   $('feedback').textContent=last?.ok?'Réponse précédente correcte':'Réponse précédente incorrecte'
   $('feedback').className=last?.ok?'good':'bad'
 }
 if(type==='survival')$('missed').textContent='Erreurs · '+Object.values(session.answers).filter(x=>!x.ok).length+' / 3'
 if(type==='letters'&&!a){
   const letters=Array.from(target())
   let shuffled=mix(letters).join('')
   if(shuffled===target())shuffled=letters.reverse().join('')
   $('hint').textContent=shuffled.split('').join(' ')
 }
 tick()
}
// Only aggregates and folder identifiers stay on this device.
function recentSessions(){
 return JSON.parse(readLocal('@recentSessions')||'[]')
}
function logSession(done){
 if(!$('save').checked)return
 const answers=Object.values(session.answers)
 if(!answers.length)return
 const entry={
   start:session.start,at:Date.now(),done,
   decks:cross?sources.map(f=>f.id):[folder.id],
   count:answers.length,hits:answers.filter(a=>a.ok).length
 }
 const previous=recentSessions().filter(e=>e.start!==entry.start)
 storeLocal('@recentSessions',[entry,...previous].slice(0,30))
}
function renderRecent(){
 const decks=new Map(catalog.map(f=>[f.id,f.name]))
 const entries=recentSessions().filter(e=>e.decks.every(id=>decks.has(id)))
 const out=$('sessionLog')
 out.replaceChildren()
 if(!entries.length)out.textContent='Les séances avec au moins une réponse apparaîtront ici.'
 let index=0
 function more(){
   for(const e of entries.slice(index,index+5)){
     const row=el('div','')
     const title=e.decks.map(id=>decks.get(id)).join(' / ')
     const date=new Date(e.at).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'})
     row.append(el('strong',title),el('span',e.hits+' / '+e.count+' réussies'),el('small',date+(e.done?' · Terminée':' · Interrompue')))
     out.append(row)
   }
   index+=5
   $('moreSessions').hidden=index>=entries.length
 }
 $('moreSessions').onclick=more
 more()
}
function finishStudy(ok,n){
 logSession(true)
 flushTime()
 const type=session.config.challenge
 const answered=Object.keys(session.answers).length
 const out=$('summary')
 if(type==='exam')out.textContent='Note · '+(20*ok/n).toFixed(1)+' / 20 · '+ok+' bonnes réponses sur '+n
 if(type==='perfect')out.textContent='Tous les mots réussis · '+(n-ok)+' reprises'
 if(type==='speed'||type==='survival')out.textContent=ok+' bonnes réponses sur '+answered+' tentatives'
 if(type==='pairs')out.textContent=ok+' associations réussies du premier coup sur '+n
 $('reviewSession').hidden=!['standard','smart','reverse','letters',undefined].includes(type)
 if(type==='perfect'){
   $('retry').disabled=true
   $('errors').replaceChildren()
 }
 if(['speed','survival'].includes(type)){
   $('errors').replaceChildren()
   for(const [i,a] of Object.entries(session.answers))if(!a.ok)$('errors').append(el('p',data[session.ids[i]].slice(1,3).join(' · ')))
 }
}
function renderPairs(){
 const out=$('pairs'),start=session.index
 if(session.round&&start<session.round.end&&out.childElementCount)return
 const end=Math.min(start+6,session.ids.length)
 session.round={end}
 out.replaceChildren()
 const left=el('div',''),right=el('div',''),info=el('p','Choisis un mot anglais puis sa traduction.')
 out.append(left,right,info)
 const rows=session.ids.slice(start,end).map(id=>({id,wrong:false}))
 let selectedRow=null
 for(const row of rows){
   const button=el('button',data[row.id][1])
   row.left=button
   button.onclick=()=>{
     selectedRow?.left.removeAttribute('aria-pressed')
     selectedRow=row
     button.setAttribute('aria-pressed','true')
   }
   left.append(button)
 }
 for(const row of mix(rows)){
   const button=el('button',data[row.id][2])
   button.onclick=()=>{
     if(!selectedRow)return
     if(data[selectedRow.id][2]!==button.textContent){
       selectedRow.wrong=true
       info.textContent='Essaie une autre traduction.'
       return
     }
     const i=session.index,j=session.ids.indexOf(selectedRow.id,i)
     ;[session.ids[i],session.ids[j]]=[session.ids[j],session.ids[i]]
     button.disabled=selectedRow.left.disabled=true
     selectedRow.left.removeAttribute('aria-pressed')
     info.textContent=selectedRow.left.textContent+' · '+button.textContent
     const ok=!selectedRow.wrong
     selectedRow=null
     mark(ok,button.textContent)
   }
   right.append(button)
 }
}
function initializeStudy(){
 setupReports()
 $('challenge').onchange=updateRules
 updateRules()
 $('difficult').onclick=()=>rateCard(true,0,'hard')
 $('easy').onclick=()=>rateCard(true,0,'easy')
 $('focusMode').onclick=()=>{
   document.body.classList.toggle('focused')
   $('focusMode').textContent=document.body.classList.contains('focused')?'Quitter la concentration':'Concentration'
 }
 const media=matchMedia('(prefers-color-scheme: dark)')
 const appearance=$('appearance')
 appearance.value=readLocal('toeicAppearance')||(readLocal('toeicDark')==='1'?'dark':'auto')
 function apply(){
   document.body.classList.toggle('dark',appearance.value==='auto'?media.matches:appearance.value==='dark')

 }
 appearance.onchange=()=>{vault.setItem('toeicAppearance',appearance.value);apply()}
 const size=$('textSize')
 size.value=readLocal('toeicTextSize')||'100'
 const resize=()=>{
   document.documentElement.style.fontSize=(size.value||100)+'%'
   document.documentElement.classList.toggle('enlarged',Number(size.value)>100)
 }
 size.onchange=()=>{resize();vault.setItem('toeicTextSize',size.value)}
 resize()
 media.addEventListener('change',apply)
 apply()
 $('scale').value=readLocal('toeicScale')||'1'
 const scale=()=>document.body.style.setProperty('--scale',$('scale').value)
 $('scale').onchange=()=>{scale();vault.setItem('toeicScale',$('scale').value)}
 scale()
 initializeLibrary()
 if(!folder)dashboard()
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){flushTime();snapshot()}else tick()

 })
}

// Local calendar days, including daylight-saving changes.
function dayKey(offset=0){
 const d=new Date()
 d.setDate(d.getDate()+offset)
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
function dayRecord(day){
 return JSON.parse(readLocal('toeicDay:'+day)||'{"words":{},"ms":0}')
}
let activeTime=0
function flushTime(){
 if(!activeTime)return
 const day=dayKey(),record=dayRecord(day)
 record.ms+=activeTime
 if(storeLocal('toeicDay:'+day,record))activeTime=0
}
window.addEventListener('pagehide',flushTime)
function activity(id,ok){
 if(!$('save').checked)return
 const day=dayKey(),record=dayRecord(day),word=wordKey(id)
 const pair=record.words[word]||[0,0]
 pair[0]++
 pair[1]+=Number(ok)
 record.words[word]=pair
 storeLocal('toeicDay:'+day,record)
 return {day,word,ok}
}
function undoActivity(event){
 if(!event)return
 const record=dayRecord(event.day),pair=record.words[event.word]
 if(!pair)return
 pair[1]-=Number(event.ok)
 if(--pair[0]<=0)delete record.words[event.word]
 storeLocal('toeicDay:'+event.day,record)
}
function prepareDailyRetry(){
 const today=dayRecord(dayKey()).words
 const missed=[]
 data.forEach((row,id)=>{
   const pair=today[wordKey(id)]
   if(active(id)&&pair&&pair[0]>pair[1])missed.push(id)
 })
 $('todayRetry').hidden=!missed.length
 $('todayRetry').onclick=()=>{
   if(session&&!session.done&&!confirm('Remplacer ta séance en pause par la révision des erreurs du jour ?'))return
   const groups=[...new Set(missed.map(id=>data[id][0]))]
   start(mix(missed),{...studyConfig(),mode:'flash',challenge:'standard',groups})
 }
}
function dashboard(){
 $('dashboard').hidden=!!folder
 $('hard').replaceChildren()
 renderRecent()
 const days=Array.from({length:365},(_,i)=>{
   const date=dayKey(-i),record=dayRecord(date)
   return {date,n:Object.keys(record.words).length,ms:record.ms}
 })
 let streak=0
 for(let offset=days[0].n?0:1;;offset++){
   const n=days[offset]?.n??Object.keys(dayRecord(dayKey(-offset)).words).length
   if(!n)break
   streak++
 }
 const updateGoal=()=>{
   $('goalBar').max=+$('goal').value
   $('goalBar').value=days[0].n
   $('daily').textContent=days[0].n+' / '+$('goal').value+' mots distincts · '+streak+' j consécutifs'
 }
 $('goal').value=readLocal('toeicGoal')||'20'
 $('goal').onchange=()=>{vault.setItem('toeicGoal',$('goal').value);updateGoal()}
 updateGoal()
 let total=0,known=0,learning=0
 const hard=[]
 for(const f of catalog){
   const scores=scoresOf(f.id),rows=rowsFor(f.id)
   rows.forEach((row,i)=>{
     if(!row)return
     total++
     const h=scores[i]
     if(h?.streak>=3)known++
     else if(h?.tries)learning++
     if(h && h.tries>h.correct)hard.push({label:f.name+' · '+row[1]+' · '+row[2],errors:h.tries-h.correct})
   })
 }
 $('mastery').textContent=known+' maîtrisés · '+learning+' en apprentissage · '+(total-known-learning)+' jamais révisés'
 const last=catalog.find(f=>f.id===JSON.parse(readLocal('toeicLast')||'null'))||catalog[0]
 $('continue').hidden=!last
 if(last){
   $('continue').href='?folder='+last.id+'&resume=1'
   $('continue').textContent='Continuer avec '+last.name
 }
 for(const h of hard.sort((a,b)=>b.errors-a.errors).slice(0,20))$('hard').append(el('p',h.label+' · '+h.errors+' erreurs'))
 if(!hard.length)$('hard').textContent='Aucune erreur enregistrée.'
 function draw(){
   const list=days.slice(0,+$('period').value).reverse()
   const minutes=ms=>Math.floor(ms/60000)+' min '+Math.floor(ms/1000%60)+' s'
   $('totals').textContent=list.filter(d=>d.n).length+' jours actifs · '+minutes(list.reduce((t,d)=>t+d.ms,0))+' de révision'
   const max=Math.max(1,...list.map(d=>d.n))
   $('chart').replaceChildren()
   $('calendar').replaceChildren()
   $('calendar').classList.toggle('year',list.length===365)
   for(const d of list){
     const label=new Date(d.date+'T12:00').toLocaleDateString('fr-FR')+' · '+d.n+' mots · '+minutes(d.ms)
     const bar=el('span','')
     bar.style.height=100*d.n/max+'%'
     bar.title=label
     $('chart').append(bar)
     const cell=el('button',list.length===365?'':String(+d.date.slice(-2)))
     cell.title=label
     cell.setAttribute('aria-label',label)
     if(d.n)cell.className='studied'
     cell.onclick=cell.onfocus=()=>{$('dayInfo').textContent=label}
     $('calendar').append(cell)
   }
   $('axis').replaceChildren(...[list[0],list.at(-1)].map(day=>el('span',new Date(day.date+'T12:00').toLocaleDateString('fr-FR'))))
   $('dayInfo').textContent=$('calendar').lastChild.title
 }
 $('period').onchange=draw
 draw()
}

function summarizeSession(){
 const exam=session.config.challenge==='exam'
 const answers=Object.entries(session.answers)
 const errors=[],groups=new Map()
 for(const [i,a] of answers){
   const [g,en,fr]=data[session.ids[i]]
   const group=groups.get(g)||{name:names[g],count:0,hits:0}
   group.count++
   if(a.ok)group.hits++
   else if(!exam)errors.push([en,fr,a.value])
   groups.set(g,group)
 }
 return {
   sourceIds:cross?sources.map(f=>f.id):[folder.id],start:session.start,at:session.pausedAt||Date.now(),folder:folder.name,
   total:session.ids.length,count:answers.length,
   hits:answers.filter(([,a])=>a.ok).length,errors,groups:[...groups.values()],
   exam,deadline:session.deadline,pausedMs:session.pausedMs||0
 }
}
function drawReport(out,report){
 const {at,start,pausedMs,count,total,hits,groups,errors,exam,deadline}=report
 const seconds=Math.max(0,Math.floor((at-start-pausedMs)/1000))
 const progress=el('progress','')
 progress.max=total
 progress.value=count
 progress.setAttribute('aria-label','Questions traitées')
 out.replaceChildren(
   el('p',report.folder+' · '+new Date(at).toLocaleString('fr-FR')),
   el('strong',count+' / '+total+' questions traitées · '+(total-count)+' restantes'),
   progress,el('p',Math.floor(seconds/60)+' min '+seconds%60+' s de séance'))
 if(deadline)out.append(el('p','Le chronomètre continue pendant la pause. Fin prévue à '+new Date(deadline).toLocaleTimeString('fr-FR')+'.'))
 if(!count){out.append(el('p','Aucune réponse enregistrée pour le moment.'));return}
 if(exam){
   out.append(el('p','La note et les corrections seront disponibles à la fin de l’examen.'))
   return
 }
 out.append(el('h3',Math.round(100*hits/count)+' % de réussite'),
   el('p',hits+' bonnes réponses · '+(count-hits)+' à revoir'))
 for(const g of groups)out.append(el('p',g.name+' · '+g.hits+' / '+g.count))
 if(errors.length){
   const list=el('details','')
   list.append(el('summary','Mots à revoir ('+errors.length+')'))
   for(const [en,fr,value] of errors){
     const line=el('p',en+' — '+fr)
     if(value)line.append(el('br',''),el('small','Ta réponse · '+value))
     list.append(line)
   }
   out.append(list)
 }
}
function clearReport(){
 if(!session)return
 try{
   if(JSON.parse(readLocal('toeicPause')||'null')?.start===session.start)vault.removeItem('toeicPause')
 }catch{}
}
function resumeClock(){
 if(session.pausedAt){
   session.pausedMs=(session.pausedMs||0)+Math.max(0,Date.now()-session.pausedAt)
   delete session.pausedAt
 }
 lastTick=0
}
function rememberPause(){
 if(!session||session.done||!folder)return
 session.pausedAt ||= Date.now()
 const report=summarizeSession()
 logSession(false)
 if($('save').checked){
   persist()
   try{vault.setItem('toeicPause',JSON.stringify(report))}catch{}
 }
 return report
}
function openReport(){
 if(expired())return
 if('speechSynthesis' in window)speechSynthesis.cancel()
 const report=rememberPause()
 show('pause')
 drawReport($('report'),report)
 if(cross||!$('save').checked)$('report').append(el('p','Pour reprendre cette séance, garde cette page ouverte.'))
 $('continueSession').textContent=report.deadline?'Reprendre ou afficher le résultat':'Reprendre la séance'
}
function setupReports(){
 if(!folder){
   const report=JSON.parse(readLocal('toeicPause')||'null')
   if(report){
     $('lastPause').hidden=false
     drawReport($('lastReport'),report)
   }
   return
 }
 const leave=()=>{if(!$('quiz').hidden&&!session?.pausedAt)rememberPause()}
 window.addEventListener('pagehide',leave)
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden)leave()
   else if(!$('quiz').hidden&&session?.pausedAt)resumeClock()
 })
}
