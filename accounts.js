// Authentication uses the public web configuration. Access is enforced by database.rules.json.
const invitationSlot=accountSlot+':invite'
function codeFrom(text){
 const code=text.trim().split('#invite=').pop()
 return /^[0-9a-f-]{36}$/.test(code)?code:''
}
async function authAction(action,body){
 const url='https://identitytoolkit.googleapis.com/v1/accounts:'+action+'?key='+encodeURIComponent(firebaseProject.apiKey)
 const response=await requestSync(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 return response.json()
}
async function accountRequest(path,token,method='GET',payload,etag){
 const url=syncOrigin(firebaseProject.databaseURL)+'/'+path+'.json'+(token?'?auth='+encodeURIComponent(token):'')
 const headers=etag?{'if-match':etag}:method==='GET'&&path==='member'?{'X-Firebase-ETag':'true'}:{}
 const response=await requestSync(url,{method,headers,body:payload===undefined?undefined:JSON.stringify(payload)})
 return {value:await response.json(),etag:response.headers.get('etag')}
}
async function canRead(path,token){
 try{return (await accountRequest(path,token)).value}
 catch(error){if(error.message==='auth')return null;throw error}
}
async function requireInvitation(){
 const code=codeFrom($('inviteCode').value)
 if(!code||await canRead('member/keys/'+code)!==true)throw Error('invite')
 sessionStorage.setItem(invitationSlot,code)
 return code
}
async function connectAccount(action){
 const form=$('syncLogin')
 const mail=$('syncMail')
 const email=mail.value.trim().toLowerCase()
 if(!mail.reportValidity())return
 if(action!=='reset'&&!form.reportValidity())return
 const password=$('syncPass').value
 $('syncPass').value=''
 const buttons=form.querySelectorAll('button')
 buttons.forEach(b=>b.disabled=true)
 try{
   if(action==='reset'){
     await authAction('sendOobCode',{requestType:'PASSWORD_RESET',email})
     return syncUI('Si le compte existe, consulte tes e-mails pour choisir un nouveau mot de passe.')
   }
   if(action==='create'){
     if(password.length<12)throw Error('short')
     await requireInvitation()
   }
   const auth=await authAction(action==='create'?'signUp':'signInWithPassword',{email,password,returnSecureToken:true})
   const {idToken,localId}=auth
   if(!idToken||!localId)throw Error('auth')
   if(action==='create'||action==='resend'){
     try{await authAction('sendOobCode',{requestType:'VERIFY_EMAIL',idToken})}
     catch{throw Error('resend')}
     return syncUI('Vérifie ton adresse avec le lien reçu par e-mail, puis reviens ici et connecte-toi avec ton invitation.')
   }
   const url=syncOrigin(firebaseProject.databaseURL)
   const probe=await fetch(url+'/users/'+encodeURIComponent(localId)+'/state.json?shallow=true',{
     signal:AbortSignal.timeout(20000),cache:'no-store',credentials:'omit',redirect:'error'})
   if(![401,403].includes(probe.status))throw Error('public')
   const admin=await canRead('adminUid',idToken)===localId
   if(!admin){
     const lookup=await authAction('lookup',{idToken})
     if(!lookup.users?.[0]?.emailVerified)throw Error('verify')
     if(await canRead('member/claim/uid',idToken)!==localId){
       const code=await requireInvitation()
       await accountRequest('member/claim',idToken,'PUT',{uid:localId,code})
     }
   }
   // Check access to this UID before opening its local workspace.
   await accountRequest('users/'+localId+'/state/version',idToken)
   await vault.flush()
   sessionStorage.removeItem(invitationSlot)
   sessionStorage.setItem(accountSlot,JSON.stringify({url,key:firebaseProject.apiKey,uid:localId,email,admin,
     token:idToken,refresh:auth.refreshToken,until:Date.now()+Number(auth.expiresIn)*1000}))
   location.replace(location.pathname)
 }catch(error){
   const messages={
     invite:'Invitation absente, expirée ou déjà utilisée. Vérifie le lien ou demande à l’administrateur de vérifier ton accès.',
     verify:'Confirme ton adresse e-mail avant de te connecter.',
     resend:'Le compte existe. Renseigne ton mot de passe puis clique sur Renvoyer le mail de vérification.',
     short:'Pour créer un compte, choisis au moins 12 caractères.',
     public:'Connexion bloquée. La base est accessible sans authentification. Vérifie les règles Firebase.'
   }
   syncUI(messages[error.message]||'Opération impossible. Vérifie ton adresse, ton mot de passe, ton invitation et les règles Firebase.')
 }finally{buttons.forEach(b=>b.disabled=false)}
}
let memberVersion,memberRecord
async function adminTask(action='read'){
 const controls=$('adminMenu').querySelectorAll('button')
 controls.forEach(b=>b.disabled=true)
 try{
   const token=await authenticate(syncAccount)
   const limit=Number($('memberLimit').value)
   if(action==='limit'&&memberRecord&&memberVersion){
     await accountRequest('member/limit',token,'PUT',limit)
   }
   if(action==='create'){
     const email=$('inviteEmail').value.trim().toLowerCase()
     if(email===syncAccount.email||memberRecord?.claim||!memberVersion)throw Error()
     if(memberRecord&&!confirm('Remplacer le lien précédent ? Il ne sera plus valable.'))return
     const code=crypto.randomUUID()
     await accountRequest('member',token,'PUT',{email,limit,active:true,expires:Date.now()+7*86400000,keys:{[code]:true}},memberVersion)
   }
   if(action==='toggle'){
     if(!memberRecord||!memberVersion)return
     if(!memberRecord.claim){
       if(!confirm('Annuler cette invitation ?'))return
       await accountRequest('member',token,'DELETE',undefined,memberVersion)
     }else{
       await accountRequest('member',token,'PUT',{...memberRecord,active:!memberRecord.active},memberVersion)
     }
   }
   const result=await accountRequest('member',token)
   memberVersion=result.etag
   const m=memberRecord=result.value
   $('memberLimit').value=m?.limit||50
   $('saveLimit').hidden=!m
   $('issueInvite').hidden=!!m?.claim
   $('copyInvite').textContent='Copier le lien'
   $('toggleMember').hidden=!m
   $('inviteResult').hidden=true
   $('memberUsage').textContent=''
   if(!m){
     $('adminStatus').textContent='Une place disponible sur deux. Ton compte occupe la première.'
     return
   }
   if(!m.claim){
     $('toggleMember').textContent='Annuler l’invitation'
     $('adminStatus').textContent=m.email+' · Invitation valable jusqu’au '+new Date(m.expires).toLocaleString('fr-FR')
     if(m.expires>Date.now()){
       $('inviteLink').value=location.origin+location.pathname+'#invite='+Object.keys(m.keys)[0]
       $('inviteResult').hidden=false
     }
     return
   }
   $('adminStatus').textContent=m.email+(m.active?' · Accès actif':' · Accès suspendu')
   $('toggleMember').textContent=m.active?'Suspendre la synchronisation du membre':'Réactiver le membre'
   const stats=(await accountRequest('users/'+m.claim.uid+'/summary',token)).value
   const mb=bytes=>(Number(bytes)/1e6).toFixed(2)+' Mo'
   $('memberUsage').textContent=stats?'Estimations du membre · '+mb(stats.storage)+' stockés · '+mb(stats.down)+' téléchargés en '+stats.month:'Pas encore de relevé du membre.'
 }catch(err){
   $('adminStatus').textContent=err.message==='race'?'L’invitation a changé. Actualise avant de continuer.':'Administration indisponible. Vérifie les règles et la connexion.'
 }finally{controls.forEach(b=>b.disabled=false)}
}
function initializeAccounts(){
 const ready=!!(firebaseProject.apiKey&&firebaseProject.databaseURL)
 const code=codeFrom(location.hash)
 if(code){
   sessionStorage.setItem(invitationSlot,code)
   window.history.replaceState(null,'',location.pathname+location.search)
 }
 $('inviteCode').value=sessionStorage.getItem(invitationSlot)||''
 $('setupHint').hidden=ready
 $('loginFields').hidden=!ready
 $('profileButton').textContent=syncAccount?syncAccount.email:'Invité · Se connecter'
 $('profileButton').title=$('profileButton').textContent
 $('profileLabel').textContent=syncAccount?(syncAccount.admin?'Administrateur · ':'Membre · ')+syncAccount.email:'Invité · Stockage local'
 $('profileButton').onclick=()=>{
   $('openSettings').click()
   $('syncMenu').open=true
   $('syncMenu').scrollIntoView({block:'start'})
 }
 if(code&&!syncAccount){
   $('signupSection').open=true
   $('profileButton').click()
 }
 $('syncLogin').onsubmit=e=>{e.preventDefault();connectAccount('login')}
 $('guestMode').onclick=()=>$('settingsPanel').close()
 $('register').onclick=()=>connectAccount('create')
 $('forgot').onclick=()=>connectAccount('reset')
 $('resend').onclick=()=>connectAccount('resend')
 $('syncOff').onclick=async()=>{
   await vault.flush()
   syncAccount=null
   sessionStorage.removeItem(accountSlot)
   location.replace(location.pathname)
 }
 $('imageOption').hidden=!syncAccount
 $('saveLimit').onclick=()=>adminTask('limit')
 $('adminMenu').hidden=!syncAccount?.admin
 $('adminMenu').ontoggle=()=>{if($('adminMenu').open&&syncAccount?.admin)adminTask()}
 $('issueInvite').onsubmit=e=>{e.preventDefault();adminTask('create')}
 $('toggleMember').onclick=()=>adminTask('toggle')
 $('refreshMember').onclick=()=>adminTask()
 $('copyInvite').onclick=async()=>{
   try{
     await navigator.clipboard.writeText($('inviteLink').value)
     $('copyInvite').textContent='Lien copié'
   }catch{$('inviteLink').select()}
 }
 initializeSharing()
}
function initializeSharing(){
 const select=$('exchangeDeck')
 for(const f of catalog)select.add(new Option(f.name,f.id))
 $('sendDeck').disabled=!catalog.length
 $('sendDeck').onclick=async()=>{
   try{
     const id=select.value
     const extra=wordsOf(id)
     const groups=id==='ecl'?[...baseNames,...extra.names]:extra.names
     const archive={format:'toeic-deck-1',items:[{id:'copy',name:catalog.find(f=>f.id===id).name,
       words:{names:groups.map((n,i)=>overrides[id]?.groups?.[i]||n),data:rowsFor(id).filter(Boolean)}}]}
     await exportPictures(archive)
     if(archive.missingImages.length)throw Error()
     const link=el('a','')
     link.href=URL.createObjectURL(new Blob([JSON.stringify(archive)],{type:'application/json'}))
     link.download='vocabulaire-partage.json'
     link.click()
     setTimeout(()=>URL.revokeObjectURL(link.href),3000)
   }catch{alert('Export impossible. Vérifie que toutes les images sont disponibles sur cet appareil.')}
 }
 $('receiveDeck').onclick=()=>$('deckFile').click()
 $('deckFile').onchange=async e=>{
   try{
     const file=JSON.parse(await e.target.files[0].text())
     if(file.format!=='toeic-deck-1'||file.items.length!==1)throw Error()
     const {words,name}=file.items[0]
     const valid=s=>typeof s==='string'&&s.trim()
     if(!valid(name)||!Array.isArray(words.names)||!words.names.every(valid)||!Array.isArray(words.data))throw Error()
     for(const r of words.data){
       if(!validCardShape(r)||!Number.isInteger(r[0])||r[0]<0||r[0]>=words.names.length||!valid(r[1])||
          typeof r[2]!=='string'||(!valid(r[2])&&!r[4])||typeof r[3]!=='string')throw Error()
     }
     const id=crypto.randomUUID().replaceAll('-','')
     const title=prompt('Nom de la copie de '+words.data.length+' mots',name)?.trim()
     if(!title)return
     if(catalog.some(f=>f.name.toLowerCase()===title.toLowerCase()))return alert('Ce nom existe déjà. Choisis un autre nom.')
     await importPictures({items:[{id,words}],images:file.images})
     vault.setItem(sourceKey(id,'toeicWords'),JSON.stringify({names:words.names,data:words.data}))
     vault.setItem('toeicFolders',JSON.stringify([...folders,{id,name:title}]))
     await reloadSaved()
   }catch{alert('Fichier invalide ou incomplet. Sélectionne un répertoire partagé.')}
   finally{e.target.value=''}
 }
}
