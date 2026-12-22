const [baseNames,baseData]=[["General", "Around the house", "People and clothes", "Jobs", "Entertainment/Leisure", "Office equipment", "Shopping and stores", "Travel", "Banking", "Education", "Workshop/manual work", "General work-place", "General economics", "Advertising", "Insurance", "Law"], [[0, "A ladder", "une échelle", ""], [0, "A bench", "un banc", ""], [0, "A ditch", "un fossé", ""], [0, "A mop", "une serpillière", ""], [0, "A broom", "un balai", ""], [0, "A shed", "une hutte", "un abri / un cabanon"], [0, "A cabin", "une cabane", ""], [0, "A bell", "une cloche", ""], [0, "A crate", "une caisse", ""], [0, "A barrel", "un tonneau", ""], [0, "A flag", "un drapeau", ""], [0, "A pole", "un poteau", "un mât"], [0, "A candle", "une bougie", ""], [0, "A match", "une allumette", ""], [0, "A well", "un puits", ""], [1, "A roof", "un toit", ""], [1, "A step", "une marche", ""], [1, "Stairs", "escaliers", ""], [1, "Floor/Storey", "étage", ""], [1, "A lawn", "une pelouse", ""], [1, "A fence", "une clôture", ""], [1, "A railing", "une rambarde", ""], [1, "A footpath", "un sentier", ""], [1, "double-glazing", "double vitrage", ""], [1, "A grate", "une bouche d’égout", "une grille"], [1, "A cabinet/closet/cupboard", "un placard", ""], [1, "Drapes", "rideaux", ""], [1, "An oven", "un four", ""], [1, "A drawer", "un tiroir", ""], [1, "A shelf", "une étagère", ""], [1, "A blanket", "une couverture", ""], [1, "A rug", "un petit tapis", ""], [1, "carpet/fitted carpet/wall-to-wall carpeting", "Tapis/moquette", ""], [1, "Furniture", "les meubles", ""], [1, "A frame", "un cadre", ""], [1, "A bucket", "un seau", ""], [1, "A garbage can", "une poubelle", ""], [1, "An ashtray", "un cendrier", ""], [1, "A down-payment", "un acompte", ""], [1, "A deposit", "Arrhes", "un dépôt / une caution"], [1, "To move", "déménager", ""], [2, "Contact lenses", "lentilles", ""], [2, "Glasses", "lunettes", ""], [2, "A beard", "une barbe", ""], [2, "Bald", "chauve", ""], [2, "A tie", "une cravate", ""], [2, "A shirt", "une chemise", ""], [2, "A sweater", "un pullover", ""], [2, "Gloves", "gants", ""], [2, "A suit", "un costume", ""], [2, "Pants", "pantalon", ""], [2, "A raincoat", "un imperméable", ""], [2, "An overcoat", "un pardessus", ""], [2, "A belt", "une ceinture", ""], [2, "striped", "à rayures", ""], [2, "Checked", "à carreaux", ""], [2, "Spotted", "à pois", ""], [2, "A solid color", "une couleur unie", ""], [2, "Flowered", "à fleurs", ""], [2, "A briefcase", "serviette/porte-document", ""], [2, "A purse", "sac à main", "un porte-monnaie"], [2, "A suitcase", "une valise", ""], [2, "A swimsuit", "un maillot de bain", ""], [2, "Shoulder", "épaule", ""], [2, "To lean on/against", "s’appuyer sur", ""], [2, "To bend down/crouch down", "s’accroupir", ""], [2, "To sit down", "s’asseoir", ""], [2, "To stand up", "se mettre debout", ""], [3, "A conductor", "un contrôleur", "un chef d’orchestre / un conducteur"], [3, "An editor", "un rédacteur", ""], [3, "An accountant", "un expert comptable", ""], [3, "A realtor", "agent immobilier", ""], [3, "A clerk", "employé de bureau", "un employé"], [3, "A bookkeeper", "comptable", ""], [3, "An attorney", "un avocat", ""], [3, "A waiter/waitress", "serveur/serveuse", ""], [3, "A draftsman", "dessinateur industriel", ""], [3, "A stockbroker", "un agent de change", ""], [3, "A bank teller", "un caissier", ""], [3, "A photographer", "un photographe", ""], [3, "A plumber", "un plombier", ""], [3, "A librarian", "un bibliothécaire", ""], [3, "An engineer", "un ingénieur", ""], [3, "A nurse", "une infirmière/un infirmier", ""], [3, "A mechanic", "un mécanicien", ""], [3, "A manager", "un manager/un cadre/un gestionnaire", ""], [3, "An electrician", "un électricien", ""], [3, "A painter and decorator", "un peintre décorateur", ""], [4, "Movie theater", "cinema", ""], [4, "A game", "un match", ""], [4, "A play", "une pièce de théâtre", ""], [4, "A part", "un rôle", ""], [4, "An aisle seat", "fauteuil côté couloir", ""], [4, "To perform a play", "donner un spectacle", ""], [4, "To rehearse", "répéter", ""], [4, "A pitch", "un terrain", ""], [4, "A track", "une piste", ""], [4, "A helmet", "un casque", ""], [4, "A racket", "une raquette", ""], [4, "A net", "un filet", ""], [4, "Gear / equipment", "matériel de sport", ""], [4, "Play-offs", "éliminatoires", ""], [4, "A draw", "un match nul", ""], [4, "A court", "un court", "un terrain de sport / un tribunal"], [4, "A stadium", "un stade", ""], [4, "Trainers/sneakers", "chaussures de sport/baskets", ""], [4, "A trainer", "entraineur/formateur-trice", "un entraîneur / un formateur"], [4, "Try-outs", "épreuves pour faire partie d’une équipe", ""], [4, "A race", "une course", ""], [4, "Art exhibition", "exposition d’art", ""], [5, "A typist’s chair", "une chaise de dactylographe", ""], [5, "Data-processing", "traitement des données", ""], [5, "Word-processor", "un traitement de texte", ""], [5, "Keyboard", "clavier", ""], [5, "Screen", "écran", ""], [5, "Software", "logiciel", ""], [5, "Notebook", "calepin", ""], [5, "File", "dossier", ""], [5, "Folder", "classeur", ""], [5, "Typewriter", "machine à écrire", ""], [5, "Vending machine", "distributeur", ""], [5, "Elevator", "ascenseur", ""], [5, "Drawing pin", "punaise", ""], [5, "Paper clip", "trombone", ""], [5, "Guillotine", "massicot", ""], [5, "A form", "un formulaire", ""], [5, "Office supplies", "fournitures de bureau", ""], [5, "Stationery", "papeterie", ""], [5, "Slides", "diapositives", ""], [5, "A chart", "un tableau", "un graphique"], [5, "A bulletin board", "panneau d’affichage", ""], [5, "A desk", "bureau (table)", ""], [5, "A diary", "un agenda", ""], [5, "The agenda", "L’ordre du jour", ""], [5, "To staple", "agraffer", ""], [5, "A cluttered desk", "un bureau recouvert de papiers", ""], [6, "Warehouse", "entrepôt", ""], [6, "Hardware store", "quincaillerie, droguerie", ""], [6, "Notions store", "mercerie", ""], [6, "Drugstore", "drugstore (pharmacie et alimentation)", ""], [6, "Grocery store", "épicerie", ""], [6, "A mall", "centre commercial", ""], [6, "Merchandise", "marchandise", ""], [6, "First floor", "rez-de-chaussée", ""], [6, "Shelf/Shelves", "étagère(s)", ""], [6, "Department", "rayon", ""], [6, "Groceries", "provisions", ""], [6, "A showroom", "salle d’exposition", ""], [6, "To pile up/ stack up", "empiler", ""], [6, "To stock up", "s’approvisionner", ""], [6, "To load a truck", "charger un camion", ""], [6, "To reimburse/refund", "rembourser", ""], [6, "To wait in line", "faire la queue", ""], [6, "To wrap", "envelopper", ""], [6, "To purchase", "acheter", ""], [6, "A retailer", "détaillant", ""], [6, "A wholesaler", "un grossiste", ""], [6, "A receipt", "ticket de caisse", ""], [6, "A bargain", "une bonne affaire", ""], [6, "Out of stock", "manquer en magasin", "en rupture de stock"], [6, "Under warranty", "sous garantie", ""], [7, "Jet lag", "décalage horaire", ""], [7, "A flight", "un vol", ""], [7, "Luggage/baggage", "bagages", ""], [7, "Boarding card", "carte d’embarquement", ""], [7, "Connecting flight", "correspondance", ""], [7, "A gate", "porte", ""], [7, "Check-in", "enregistrement", ""], [7, "A delay", "un retard", ""], [7, "To postpone/put off", "remettre/retarder", ""], [7, "To vacate the room", "libérer la chambre", ""], [7, "A cab", "un taxi", ""], [7, "A limo", "une limousine", ""], [7, "A business trip", "un voyage d’affaires", ""], [7, "To book into a hotel", "prendre une chambre", ""], [7, "The lobby", "l’entrée de l’hôtel", ""], [7, "The front desk", "la réception", ""], [7, "To attend a conference", "assister à une conference", ""], [7, "A bell-hop", "un garçon d’étage", "un bagagiste"], [7, "To pick somebody up at the airport", "aller chercher quelqu’un à l’aéroport", ""], [7, "A stay", "un séjour", ""], [7, "A tip", "un pourboire", ""], [7, "A complimentary beverage", "une boisson offerte", ""], [8, "Bank statement", "relevé de compte", ""], [8, "A coin", "une pièce de monnaie", ""], [8, "The mint", "l’hôtel de la monnaie", ""], [8, "A safe", "un coffre-fort", ""], [8, "A branch", "une agence", "une branche / une succursale"], [8, "Exchange rates", "taux de change", ""], [8, "Local currency", "monnaie locale", ""], [8, "To fill out a cheque", "remplir un cheque", ""], [8, "To endorse", "endosser", ""], [8, "A 10$ bill", "un billet de 10$", ""], [8, "Pin number", "numéro de code", ""], [8, "A bank account", "un compte bancaire", ""], [8, "To withdraw money", "retirer de l’argent", ""], [8, "To deposit", "déposer de l’argent", ""], [8, "A mortgage loan", "une hypothèque/ un emprunt-logement", "un prêt hypothécaire"], [8, "A loan", "un prêt", ""], [8, "To be overdrawn", "être à découvert", ""], [8, "To go bankrupt", "faire faillite", ""], [9, "To hold a training course/workshop", "organiser un stage de formation/atelier", ""], [9, "To attend a course", "suivre des cours", ""], [9, "Registration fee", "droits d’inscription", ""], [9, "Enrollment", "inscription", ""], [9, "Tuition", "enseignement", "frais de scolarité"], [9, "Alumni", "anciens élèves", ""], [9, "A freshman", "étudiant en première année", ""], [9, "An undergraduate", "étudiant.e en premier cycle", ""], [9, "A sophomore", "étudiant en deuxième année", ""], [9, "To graduate from …", "être diplômé de", ""], [9, "To major in …", "études spécialistes en…", "se spécialiser en…"], [9, "To write a paper", "écrire un devoir", ""], [9, "To read an assignment", "lire un devoir", "lire un travail demandé"], [9, "To hand in", "rendre (un travail)", ""], [9, "To sign up for…", "S’inscrire pour des cours", ""], [9, "Room mate", "personne avec qui une chambre est partagée", ""], [9, "Skills", "Compétences", ""], [9, "Ability", "capacité", ""], [9, "Previous experience", "expérience antérieure", ""], [9, "To apply for a job/To submit an application for", "poser sa candidature pour un poste", ""], [9, "A pre-requisite condition", "une condition préalable", ""], [10, "Electrical appliances", "appareils électriques", ""], [10, "Tools", "outils", ""], [10, "A drill", "une perceuse", ""], [10, "A hammer", "un marteau", ""], [10, "A screw", "une vis", ""], [10, "A nail", "un clou", ""], [10, "A bolt", "boulon (aussi verrou)", ""], [10, "A nut", "un écrou", ""], [10, "Screw-driver", "tourne-vis", ""], [10, "Wrench", "clé", ""], [10, "Saw", "scie", ""], [10, "Blow torch", "chalumeau", ""], [10, "Weld", "souder", ""], [10, "A burst pipe", "un tuyau éclaté", ""], [10, "Mend/fix/repair", "réparer", ""], [10, "Gears", "engrenages", ""], [10, "Crane", "grue", ""], [10, "Upkeep", "maintenance", ""], [10, "Plumbing", "plomberie", ""], [10, "An industrial plant/site", "Un site industriel", ""], [10, "Factory", "usine", ""], [10, "Assembly line", "chaine de montage", ""], [11, "Shifts", "travail par roulement (les trois huit)", ""], [11, "Skilled workers", "personnel qualifié", ""], [11, "To make an appointment", "prendre un rendez-vous", ""], [11, "To schedule a meeting", "programmer une réunion", ""], [11, "Firm/company/concern", "société/entreprise", ""], [11, "Subsidiary", "filiale", ""], [11, "Wages/earnings/salary", "salaire", ""], [11, "Fees", "honoraires", ""], [11, "To give a raise", "augmenter (le salaire)", ""], [11, "To hire/take on/recruit", "embaucher", ""], [11, "To lay off", "licencier", ""], [11, "Lay-offs", "licenciements", ""], [11, "To dismiss/sack/fire", "renvoyer", ""], [11, "To call off/cancel", "annuler", ""], [11, "To subcontract", "sous-traiter", ""], [11, "To lease", "louer", ""], [11, "The layout (of an office)", "conception", "l’aménagement (d’un bureau)"], [12, "A slump", "crise économique", "une forte baisse / une récession"], [12, "The economic outlook", "les perspectives économiques", ""], [12, "A trend", "conjecture", "une tendance"], [12, "Cost of living", "coûts de la vie", ""], [12, "A recovery/upturn", "une reprise", ""], [12, "A downturn", "tendance à la baisse", "un ralentissement"], [12, "On the rise", "en évolution, en croissance", ""], [12, "Quarterly", "trimestriel", ""], [12, "Stocks", "valeurs", ""], [12, "Shares", "actions", ""], [12, "Bullish", "en hausse", ""], [12, "Bearish", "en baisse", ""], [12, "A buoyant market", "un marché dynamique", ""], [12, "Prices have plummeted", "les prix ont chuté", ""], [12, "Costs have skyrocketed/have gone through the roof/have soared", "les prix ont monté en flèche", "les coûts ont fortement augmenté"], [12, "Gloomy", "manque de perspectives", "sombre / pessimiste"], [12, "Sluggish", "lent", ""], [12, "A sales forecast", "prévisions de vente", ""], [13, "To subscribe to", "s’abonner à", ""], [13, "A trade mark", "une marque déposée", ""], [13, "A consumer", "un consommateur", ""], [13, "A brand image", "image de marque", ""], [13, "A billboard", "panneau d’affichage", ""], [13, "A catch-phrase", "formule favorite", "une formule accrocheuse"], [13, "A slogan", "un slogan", ""], [13, "A commercial break", "un spot publicitaire", "une coupure publicitaire"], [13, "A target", "une cible", ""], [13, "A trade fair", "un salon commercial", ""], [13, "Up-market", "haut de gamme", ""], [13, "Boastful", "vantard", ""], [13, "Untruthful", "mensonger", ""], [13, "Misleading", "trompeur", ""], [13, "To boost sales", "Stimuler les ventes", ""], [13, "To launch a new product", "lancer un nouveau produit", ""], [13, "Catchy", "facile à retenir", ""], [13, "Gossip", "potin", ""], [13, "A flyer", "un tract", ""], [13, "A pamphlet", "un dépliant", ""], [14, "Insurance policy", "police d’assurance", ""], [14, "A premium", "prime d’assurance", ""], [14, "To put in a claim", "faire une déclaration", ""], [14, "To file a claim", "faire une déclaration de sinistre", ""], [14, "To settle a claim", "régler une déclaration", "régler un sinistre"], [14, "Property/material damage", "dégâts matériels", ""], [14, "Third party liability", "responsabilité civile", ""], [14, "$ 100 deductible", "Franchise de $100", ""], [14, "Due date", "date d’échéance", ""], [14, "Coverage", "garantie, couverture", ""], [15, "Damages", "dommages et intérêts", ""], [15, "To sue", "intenter un procès", ""], [15, "A lawsuit", "un procès", ""], [15, "An attorney, a barrister", "avocat", ""], [15, "A fine", "une amende", ""], [15, "Guilty", "coupable", ""], [15, "Breach of contract", "rupture de contrat", "une violation de contrat"], [15, "Bail", "liberté sous caution", ""], [15, "Patent", "brevet", ""]]];const $=id=>document.getElementById(id);window.addEventListener('pageshow',e=>{if(e.persisted)reloadSaved()})
function readLocal(name){
 try{return vault.getItem(name)}catch{return null}
}
const folders=JSON.parse(readLocal('toeicFolders')||'[]')
const includeEcl=readLocal('toeicEclRemoved')!=='1'
const folderRecords=includeEcl?[{id:'ecl',name:'ECL'},...folders]:folders
const catalog=folderRecords.map(f=>({...f}))
const params=new URLSearchParams(location.search)
const sources=catalog.filter(f=>params.getAll('source').includes(f.id))
const cross=sources.length>=2
const folder=cross?{id:'mixed',name:'Révision croisée'}:catalog.find(f=>f.id===params.get('folder'))
const sourceKey=(id,name)=>id==='ecl'?name:name+':'+id
const wordsOf=id=>JSON.parse(readLocal(sourceKey(id,'toeicWords'))||'{"names":[],"data":[]}')
const scoresOf=id=>JSON.parse(readLocal(sourceKey(id,'toeicHistory'))||'{}')
const originByWord=[]
const mixedHistory={}
if(cross){
 $('editor').hidden=true
 $('start').after(el('small','Les réponses sont enregistrées par répertoire si la sauvegarde est active. Termine le test avant de fermer cette page.'))

 $('reset').disabled=true
 $('reset').style.display='none'
}
const key=name=>folder?.id==='ecl'?name:name+':'+folder?.id
const additions=JSON.parse(readLocal(key('toeicWords'))||'{"names":[],"data":[]}')
const names=folder?.id==='ecl'?[...baseNames]:[]
const data=folder?.id==='ecl'?[...baseData]:[]
names.push(...additions.names)
data.push(...additions.data)
for(const source of cross?sources:[]){
 const extra=wordsOf(source.id),scores=scoresOf(source.id)
 const offset=names.length
 const groups=source.id==='ecl'?[...baseNames,...extra.names]:extra.names
 const rows=source.id==='ecl'?[...baseData,...extra.data]:extra.data
 names.push(...groups.map(n=>source.name+' · '+n))
 rows.forEach(([g,...text],i)=>{
   if(scores[i])mixedHistory[data.length]=scores[i]
   originByWord.push([source.id,i])
   data.push([offset+g,...text])
 })
}
function saveMixed(id){
 const [source,i]=originByWord[id]
 const scores=scoresOf(source)
 if(history[id])scores[i]=history[id]
 else delete scores[i]
 storeLocal(sourceKey(source,'toeicHistory'),scores)
}
$('combine').onsubmit=e=>{
 e.preventDefault()
 const query=new URLSearchParams(new FormData(e.target))
 if(query.getAll('source').length<2)return alert($('combineHelp').textContent)
 navigateSaved('?'+query.toString())
}
$('folderTransfer').hidden=!folder||cross
applyLibrary()
function storeLocal(k,value){
 try{vault.setItem(k,JSON.stringify(value));return true}
 catch{alert("Enregistrement impossible. Vérifie l’espace disponible et les autorisations du navigateur.");return false}
}
for(const item of catalog){
 const link=el('a',item.name)
 link.href='?folder='+item.id
 const extra=JSON.parse(readLocal(item.id==='ecl'?'toeicWords':'toeicWords:'+item.id)||'{}')
 const n=(extra.data?.length||0)+(item.id==='ecl'?baseData.length:0)-removedCount(item.id)
 link.append(el('small',n+(n===1?' mot':' mots')))
 const line=el('div','')
 const remove=el('button','Supprimer')
 remove.setAttribute('aria-label','Supprimer le répertoire '+item.name)
 remove.onclick=()=>confirmFolderRemoval(item,n)
 line.append(link,remove)
 $('folderList').append(line)
 const label=el('label',''),box=document.createElement('input')
 box.type='checkbox'
 box.name='source'
 box.value=item.id
 box.disabled=!n
 label.append(box,el('span',item.name),el('small',link.querySelector('small').textContent))
 $('sources').append(label)
}
function updateSelection(){
 const available=$('sources').querySelectorAll('input:enabled').length
 const checked=$('sources').querySelectorAll('input:checked').length
 $('combine').querySelector('button').disabled=checked<2
 $('combineHelp').textContent=available<2
   ? 'Ajoute des mots dans un deuxième répertoire pour lancer une révision croisée.'
   : checked<2 ? 'Sélectionne au moins deux répertoires.' : checked+' répertoires sélectionnés'
}
$('combine').onchange=updateSelection
updateSelection()

function uniqueName(form,existing){
 const name=form.querySelector('input').value.trim()
 if(!name || existing.some(n=>n.toLowerCase()===name.toLowerCase())){
   alert('Choisis un nom non vide et différent des noms existants.')
   return
 }
 return name
}
$('newFolder').onsubmit=e=>{
 e.preventDefault()
 const name=uniqueName(e.target,catalog.map(f=>f.name))
 if(!name)return
 if(name.toLowerCase()==='ecl'&&!includeEcl)return alert('Utilise Réinstaller ECL d’origine ou choisis un autre nom.')
 const id=Date.now().toString(36)
 if(storeLocal('toeicFolders',[...folders,{id,name}]))navigateSaved('?folder='+id)
}
$('folderName').textContent=folder?.name||''
const emptyFolder=!!folder&&!cross&&!data.some((_,i)=>active(i))

function refreshGroups(){
 $('group').replaceChildren(...names.map((n,i)=>new Option(n,i)))
 $('newWord').hidden=!names.length
}
refreshGroups()
$('newCategory').onsubmit=e=>{
 e.preventDefault()
 const name=uniqueName(e.target,names)
 if(!name)return
 const next=[...additions.names,name]
 if(!storeLocal(key('toeicWords'),{...additions,names:next}))return
 additions.names=next
 names.push(name)
 refreshGroups()
 $('group').value=names.length-1
 const checked=selected()
 renderParts([...checked,names.length-1])
 saveSettings()
 e.target.reset()
 refreshTopics();$('notice').textContent='Catégorie créée · '+name
 $('editor').dispatchEvent(new Event('categorycreated'))
 refreshView()
}
function refreshView(){
 if(!$('browse').hidden)browse(!$('reset').hidden)
}
$('newWord').onsubmit=async e=>{
 e.preventDefault()
 const g=Number($('group').value),en=$('english').value.trim(),fr=$('french').value.trim()
 if(!en||(!fr&&!newPicture.has())||!names[g])return alert('Renseigne la catégorie et les deux traductions.')
 if(duplicate(en,fr))return alert('Ce mot et sa traduction existent déjà.')
 const row=[g,en,fr,'']
 if(newPicture.has()&&!await newPicture.attach(row))return
 const next=[...additions.data,row]
 if(!storeLocal(key('toeicWords'),{...additions,data:next}))return
 additions.data=next
 data.push(row)
 renderParts([...selected(),g])
 saveSettings()
 $('search').value='';$('topic').value=g;$('notice').textContent=en+' · '+fr+' ajouté dans '+names[g]
 $('english').value=$('french').value='';newPicture.reset()
 $('english').focus()
 refreshView()
}
let history={},session=null,storage=true;try{history=JSON.parse(vault.getItem(key('toeicHistory'))||'{}');session=JSON.parse(vault.getItem(key('toeicSession'))||'null');
if(session?.ids.some(i=>!active(i)))session=null;if(vault.getItem('toeicDark')==='1')document.body.classList.add('dark')}catch(e){storage=false}if(cross){history=mixedHistory;session=null}
function persist(changed){if(!$('save').checked)return;
 if(cross){
   if(changed!==undefined)saveMixed(changed)
   return
 }
 try{vault.setItem(key('toeicHistory'),JSON.stringify(history));vault.setItem(key('toeicSession'),JSON.stringify(session))}catch(e){$('storage').textContent='Sauvegarde indisponible dans ce navigateur.'}}$('storage').textContent=storage?'Progression enregistrée dans ce navigateur si le stockage local est autorisé.':'Stockage local indisponible.';function el(tag,txt){let e=document.createElement(tag);e.textContent=txt;return e}function show(id){if(id!=='quiz'){
 if(!$('quiz').hidden&&$('save').checked&&Object.keys(session.answers).length)window.dispatchEvent(new Event('study-ended'))
 document.body.classList.remove('focused','matching')
 $('focusMode').textContent='Concentration'
 flushTime()
 }
 $('folders').hidden=!!folder
 $('destinations').hidden=!!folder&&!['menu','browse'].includes(id)
 $('workspace').hidden=!folder||!['menu','browse'].includes(id)
 if(!folder)id='folders'
 if(id==='menu')tab('revision')
 if($(id).hidden)window.scrollTo(0,0);for(let x of ['menu','quiz','result','browse','pause'])$(x).hidden=x!==id}function tab(active){
 $('editor').hidden=cross||active!=='library'
 $('filters').hidden=active!=='library'
 $('activity').hidden=active!=='stats'
 if(active==='stats'){
   dashboard()
   prepareDailyRetry()
   renderAnchors()
 }
 if($('editTools'))$('editTools').hidden=$('editor').hidden
 if($('mixDecks'))$('mixDecks').hidden=active!=='revision'
 window.scrollTo(0,0)
 if(folder&&window.history.state?.tab!==active){
   window.history.replaceState({...window.history.state,tab:active},'')
 }
 for(const b of document.querySelectorAll('nav button')){
 if(b.id===active)b.setAttribute('aria-current','page')
 else b.removeAttribute('aria-current')
 }
}
function renderParts(checked){
 $('parts').replaceChildren()
 names.forEach((n,i)=>{let l=el('label','');let c=document.createElement('input');c.type='checkbox';c.checked=checked?checked.includes(i):cross||i<3;c.value=i;c.onchange=count;l.append(c,n,el("small",data.filter((r,j)=>active(j)&&r[0]===i).length));$('parts').append(l)})}
renderParts()
function selected(){return [...$('parts').querySelectorAll('input:checked')].map(e=>+e.value)}function count(){let n=eligible().length;$('count').textContent=n+(n===1?' carte':' cartes');$('start').disabled=!n}count();$('all').onclick=()=>{$('parts').querySelectorAll('input').forEach(e=>e.checked=true);count()};$('none').onclick=()=>{$('parts').querySelectorAll('input').forEach(e=>e.checked=false);count()};function mix(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}function start(ids,config){
 clearReport()
 $('pairs').replaceChildren()
 document.body.classList.remove('focused')
 $('focusMode').textContent='Concentration'
 if(!ids.length)return;
 if(config.challenge==='pairs'&&ids.length<2)config={...config,challenge:'standard',mode:'write'}
 if(config.challenge==='smart')ids=prioritize(ids)
 if(config.challenge==='perfect')ids=[...new Set(ids)]
 if(folder&&!cross)storeLocal('toeicLast',folder.id)
 session={ids,config,index:0,answers:{},flipped:false,start:Date.now(),directions:ids.map(()=>config.dir==='mix'?(Math.random()<.5?'fr':'en'):config.dir),options:{},baseline:{}}
 if(config.challenge==='reverse')session.directions=ids.map((_,i)=>i%2?'en':'fr')
 if(config.challenge==='speed'||config.challenge==='exam')session.deadline=Date.now()+(config.challenge==='exam'?300000:60000)
 persist();render();autoSpeak()}$('start').onclick=()=>{let ids=eligible();if($('challenge').value==='pairs'&&ids.length<2)return alert('Choisis au moins deux mots.');if($('shuffle').checked)ids=mix(ids);if($('challenge').value==='smart')ids=prioritize(ids);else if($('priority').checked)ids.sort((a,b)=>(history[a]?.due||0)-(history[b]?.due||0));if(cross){
 const first=new Map()
 for(const i of ids){
   const source=originByWord[i][0]
   if(!first.has(source))first.set(source,i)
 }
 if(first.size<2)return alert('Choisis des thèmes avec des mots disponibles dans au moins deux répertoires.')
 const chosen=new Set(first.values())
 ids=[...chosen,...ids.filter(i=>!chosen.has(i))]
}
if(($('challenge').value==='speed'||(!forcedModes[$('challenge').value]&&$('mode').value==='qcm'))&&ids.length<2)return alert('Sélectionne au moins deux mots pour le QCM.')
if($('limit').value!=='all')ids=ids.slice(0,+$('limit').value);start(ids,{groups:selected(),...studyConfig(),articles:$('articles').checked,accents:$('accents').checked})};function current(){return data[session.ids[session.index]]}function direction(){return session.directions[session.index]}function target(){return current()[direction()==='fr'?1:2]}function norm(s){s=s.toLowerCase().replace(/[’']/g,"'").replace(/[-–]/g,' ').replace(/[.,…!?]/g,'').replace(/\s+/g,' ').trim();if(session.config.accents)s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(session.config.articles)s=s.replace(/^(a |an |the |un |une |des |du |de la |les |le |la |l')/,'');return s}function variants(s){let a=s.split(/\s*\/\s*|,\s*/);let first=a[0];return [...a,s,...a.slice(1).map(x=>first.startsWith('To ')?'to '+x:x),...a.map(x=>x.replace(/\s*\([^)]*\)/g,''))].map(norm)}function valid(v){let r=current();let a=variants(target());if(direction()==='en'&&r[3])a.push(...variants(r[3]));return a.includes(norm(v))}function mark(ok,value,grade){if(expired())return;let i=session.index,id=session.ids[i];if(session.answers[i])return;session.baseline ||= {};session.baseline[i]=history[id]?JSON.parse(JSON.stringify(history[id])):null;session.answers[i]={ok,value};let h={...(history[id]||{tries:0,correct:0,streak:0})};h.tries++;h.correct+=+ok;h.streak=ok?h.streak+1:0;schedule(h,ok,grade)
 session.answers[i].event=activity(id,ok)
 history[id]=h;session.flipped=true;persist(id);render();afterAnswer(ok)}
function editAnswer(){let i=session.index,id=session.ids[i],a=session.answers[i];if(!a)return;if(session.baseline && Object.prototype.hasOwnProperty.call(session.baseline,i)){let old=session.baseline[i];if(old)history[id]=old;else delete history[id]}else{if(!confirm('Réponse V1 : les compteurs seront corrigés, mais la série antérieure exacte est inconnue. Continuer ?'))return;let h=history[id];if(h){h.tries=Math.max(0,h.tries-1);h.correct=Math.max(0,h.correct-Number(a.ok));h.streak=a.ok?Math.max(0,h.streak-1):0;h.due=0;if(!h.tries)delete history[id]}}undoActivity(a.event);delete session.answers[i];session.done=false;session.flipped=false;persist(id);render()}
function render(){if(expired())return;show('quiz');let i=session.index,r=current(),a=session.answers[i],f=session.flipped||!!a,mode=session.config.mode; $('status').textContent=`${i+1} / ${session.ids.length} · ${Array.from($('modes').children).find(b=>b.value===mode)?.textContent||mode}`
 const answers=Object.values(session.answers)
 const correct=answers.filter(answer=>answer.ok).length
 $('missed').textContent='À revoir · '+(answers.length-correct)
 $('known').textContent='Acquis · '+correct
 $('progress').max=session.ids.length;$('progress').value=Object.keys(session.answers).length;$('category').textContent=`${names[r[0]]}`;$('lang').textContent=f?(direction()==='fr'?'ANGLAIS':'FRANÇAIS'):(direction()==='fr'?'FRANÇAIS':'ANGLAIS');$('word').textContent=f?target():r[direction()==='fr'?2:1];if(mode==='listen'&&!f)$('word').textContent='🔊 Écoute puis traduis';$('audio').disabled=mode==='listen'&&!f&&direction()==='fr';$('audioFr').disabled=mode==='listen'&&!f&&direction()==='en';$('edit').hidden=!a;$('note').textContent=f&&r[3]?'Autre signification : '+r[3]:'';$('hint').textContent=mode==='flash'?'Touche la carte pour la retourner ou glisse-la pour répondre.':'';$('flip').hidden=mode!=='flash';$('rating').hidden=mode!=='flash'||!!a;$('form').hidden=!['write','listen'].includes(mode)||!!a;$('answer').value='';$('choices').replaceChildren();if(mode==='qcm'){if(!session.options[i]){let key=direction()==='fr'?1:2;let others=mix(data.filter((x,j)=>active(j)&&x[2]&&(!session.config.groups||session.config.groups.includes(x[0]))&&x!==r&&!variants(x[key]).some(v=>variants(target()).includes(v)))).map(x=>x[key]);session.options[i]=mix([target(),...new Set(others)].slice(0,4));persist()}for(let v of session.options[i]){let b=el('button',v);b.disabled=!!a;b.onclick=()=>mark(valid(v),v);$('choices').append(b)}}$('feedback').textContent=a?(a.ok?'Bonne réponse !':'À revoir — '+target()+(a.value?' · Ta réponse : '+a.value:'')):'';$('feedback').className=a?(a.ok?'good':'bad'):'';$('prev').disabled=i===0;$('next').disabled=!a;$('next').textContent=i===session.ids.length-1?'Résultats':'Suivant';$('skip').hidden=!!a;persist();showPicture(r,mode,f);renderStudy();if(mode==='write'&&!a&&!matchMedia('(pointer:coarse)').matches)$('answer').focus()}function flip(){if(session.config.mode==='flash'&&!session.answers[session.index]){session.flipped=!session.flipped
 render()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   $('word').animate?.([{transform:'perspective(700px) rotateX(-80deg)',opacity:0},{transform:'perspective(700px) rotateX(0deg)',opacity:1}],180)
}}$('card').onclick=flip;$('flip').onclick=flip;$('right').onclick=()=>rateCard(true);$('wrong').onclick=()=>rateCard(false);$('form').onsubmit=e=>{e.preventDefault();let v=$('answer').value.trim();if(v)mark(valid(v),v)};function advance(){if(session.done||expired())return;if(session.index===session.ids.length-1){finish();return}session.index++;session.flipped=false;render();autoSpeak()}$('next').onclick=advance;$('skip').onclick=()=>{mark(false,'');if(!['exam','speed'].includes(session.config.challenge))advance()};$('prev').onclick=()=>{session.index--;session.flipped=false;render()};let utterance=null;function speak(lang){if(lang==='fr'&&!current()[2])return;if(!('speechSynthesis' in window)){ $('audioStatus').textContent='Synthèse vocale indisponible';return}let synth=window.speechSynthesis;let locale=lang==='fr'?'fr-FR':$('accent').value;let text=current()[lang==='fr'?2:1];let u=new SpeechSynthesisUtterance(text);u.lang=locale;u.rate=Number($('rate').value);let voices=synth.getVoices();let voice=voices.find(v=>v.lang.replace('_','-')===locale)||voices.find(v=>v.lang.startsWith(locale.slice(0,2)));if(voice)u.voice=voice;u.onstart=()=>{$('audioStatus').textContent='Lecture '+locale};u.onend=()=>{$('audioStatus').textContent=''};u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))$('audioStatus').textContent='Audio indisponible : réessaie en touchant EN ou FR.'};synth.cancel();utterance=u;synth.speak(u);synth.resume()}
$('audio').onclick=()=>speak('en');$('audioFr').onclick=()=>speak('fr');function autoSpeak(){if(session.done)return;if(!['pairs','exam','letters'].includes(session.config.challenge)&&($('auto').checked||session.config.mode==='listen'))speak(direction())}if('speechSynthesis'in window){speechSynthesis.getVoices();speechSynthesis.addEventListener('voiceschanged',()=>speechSynthesis.getVoices())}
$('edit').onclick=editAnswer;$('reviewSession').onclick=()=>{session.done=false;session.index=session.ids.length-1;render()};
function finish(){if(session.done)return;clearReport();show('result');let a=Object.values(session.answers),ok=a.filter(x=>x.ok).length,n=session.ids.length;$('summary').textContent=`${ok} / ${n} · ${Math.round(100*ok/n)} % · ${Math.round((Date.now()-session.start-(session.pausedMs||0))/1000)} s`;$('errors').replaceChildren();for(let g of new Set(session.ids.map(id=>data[id][0]))){let ii=session.ids.map((id,i)=>data[id][0]===g?i:-1).filter(i=>i>=0);$('errors').append(el('p',`${g+1}. ${names[g]} : ${ii.filter(i=>session.answers[i]?.ok).length}/${ii.length}`))}for(let [i,id] of session.ids.entries())if(!session.answers[i]?.ok)$('errors').append(el('p',data[id][1]+' — '+(data[id][2]||'Image')+(data[id][3]?' · Autre signification : '+data[id][3]:'')));$('retry').disabled=ok===n;session.done=true;finishStudy(ok,n);persist()}$('retry').onclick=()=>start(session.ids.filter((id,i)=>!session.answers[i]?.ok),session.config);$('again').onclick=()=>start(mix(session.ids),session.config);function home(){show('menu');count();$('reviewPause').hidden=$('resume').hidden=!session||session.done}
$('home').onclick=$('reviewPause').onclick=openReport
$('returnMenu').onclick=home
$('continueSession').onclick=()=>$('resume').click()
$('back').onclick=home;$('resume').onclick=()=>{resumeClock();render();autoSpeak()}
const initialTab=window.history.state?.tab||params.get('tab')
if(folder&&initialTab==='stats')browse(true)
else if(folder&&(emptyFolder||initialTab==='library'))browse(false)
else home()
function browse(stats){tab(stats?'stats':'library');show('browse');$('browseTitle').textContent=stats?'Progression par catégorie':'Liste du vocabulaire';$('search').hidden=stats;$('reset').hidden=!stats;function list(){let out=$('listing');out.replaceChildren();if(stats){names.forEach((n,g)=>{let ids=data.map((r,i)=>active(i)&&r[0]===g?i:-1).filter(i=>i>=0);let known=ids.filter(i=>history[i]?.streak>=3).length,learning=ids.filter(i=>history[i]?.tries>0&&!(history[i]?.streak>=3)).length;out.append(el('p',`${n} — ${known}/${ids.length} maîtrisés · ${learning} en apprentissage`));const tries=ids.reduce((n,i)=>n+(history[i]?.tries||0),0),hits=ids.reduce((n,i)=>n+(history[i]?.correct||0),0)
out.append(el('small',tries?Math.round(hits*100/tries)+' % de réussite sur '+tries+' réponses':'Aucune réponse'))
let bar=el('div','');bar.className='statbar';for(let [cls,num] of [['master',known],['learning',learning]]){let x=el('span','');x.className=cls;x.style.width=(100*num/(ids.length||1))+'%';bar.append(x)}out.append(bar)})}else{let t=el('table','');for(const [id,r] of data.entries()){
 if(!active(id)||($('topic').value!==''&&+$('topic').value!==r[0])||![names[r[0]],...r].join(' ').toLowerCase().includes($('search').value.toLowerCase()))continue
 let tr=el('tr','');for(let s of [names[r[0]],r[1],r[2],r[3]?'Autre signification : '+r[3]:''])tr.append(el('td',s));libraryActions(tr,id);t.append(tr)}out.append(t)}}$('topic').onchange=$('search').oninput=list;list()}$('library').onclick=()=>browse(false);$('stats').onclick=()=>browse(true);$('revision').onclick=home;$('reset').onclick=()=>{if(confirm('Réinitialiser les statistiques de ce répertoire ?')){history={};persist();browse(true)}};setInterval(tick,500);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('focused'))$('focusMode').click();if($('quiz').inert||$('quiz').hidden||['INPUT','BUTTON','SELECT'].includes(document.activeElement.tagName))return;if(session.config.mode==='flash' && ['ArrowLeft','ArrowRight'].includes(e.key) && !session.answers[session.index]){
 e.preventDefault()
 if(!e.repeat)rateCard(e.key==='ArrowRight')
 return
}
if(e.code==='Space'&&session.config.mode==='flash'){e.preventDefault();flip()}if(e.key==='Enter'&&session.answers[session.index])advance()});

function eligible(){const flash=studyConfig().mode==='flash';let filter=$('filter').value,groups=new Set(selected());return data.map((r,i)=>active(i)&&(flash||r[2])&&groups.has(r[0])?i:-1).filter(i=>i>=0).filter(i=>filter==='all'||(filter==='images'?!!data[i][4]:filter==='fav'?isFavorite(i):filter==='weak'?(history[i]?.streak||0)<3:anchorDue(history[i])))}
const icons={
 flash:'M6 6h15v14H6z M3 16V3h15 M10 13h7',
 write:'M4 16L16 4l4 4L8 20H4z M13 7l4 4 M13 20h8',
 qcm:'M3 6l2 2 4-5 M12 6h9 M3 16l2 2 4-5 M12 16h9',
 listen:'M3 16v-4a9 9 0 0 1 18 0v4 M3 13h4v7H5a2 2 0 0 1-2-2z M21 13h-4v7h2a2 2 0 0 0 2-2z'
}
function syncModes(){
 for(const button of $('modes').children)
   button.setAttribute('aria-pressed',button.value===$('mode').value)
}
for(const option of $('mode').options){
 const button=document.createElement('button')
 button.value=option.value
 button.innerHTML=`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[option.value]}"/></svg>`
 button.append(({flash:'Cartes',write:'Écrire',listen:'Écouter',qcm:'QCM'})[option.value])
 button.onclick=()=>{
   $('mode').value=option.value
   syncModes()
   updateRules();saveSettings()
 }
 $('modes').append(button)
}
syncModes()
const settingsIds=['challenge','levels','mode','dir','limit','shuffle','priority','articles','accents','save','filter','accent','rate','auto','vibrate'];function settings(){return {parts:selected(),...Object.fromEntries(settingsIds.map(id=>[id,$(id).type==='checkbox'?$(id).checked:$(id).value]))}}function applySettings(p){if(!p)return;if(!cross&&Array.isArray(p.parts))$('parts').querySelectorAll('input').forEach(e=>e.checked=p.parts.includes(+e.value));for(let id of settingsIds)if(id in p){let e=$(id);if(e.type==='checkbox')e.checked=!!p[id];else if([...e.options].some(o=>o.value===p[id]))e.value=p[id]}syncModes();count()}try{applySettings(JSON.parse(vault.getItem(key('toeicSettings'))||'null'))}catch(e){}function saveSettings(){count();try{vault.setItem(key('toeicSettings'),JSON.stringify(settings()))}catch(e){}}$('menu').addEventListener('change',saveSettings);for(let id of ['all','none'])$(id).addEventListener('click',saveSettings);
$('export').onclick=()=>{let blob=new Blob([JSON.stringify({version:3,folderId:folder.id,history,session,settings:settings()},null,2)],{type:'application/json'});let a=el('a','');a.href=URL.createObjectURL(blob);a.download='toeic-progression.json';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)};$('import').onclick=()=>$('importFile').click();$('importFile').onchange=async()=>{try{let p=JSON.parse(await $('importFile').files[0].text());if((p.folderId||'ecl')!==folder.id)return alert('Ouvre le répertoire correspondant à cette sauvegarde.');if(!p.history||typeof p.history!=='object'||Array.isArray(p.history)||Object.entries(p.history).some(([k,h])=>!/^\d+$/.test(k)||+k>=data.length||!h||!['tries','correct','streak','due'].every(x=>Number.isFinite(h[x])&&h[x]>=0)||h.correct>h.tries||h.streak>h.correct))throw Error();if(p.session&&(!Array.isArray(p.session.ids)||!p.session.ids.length||p.session.ids.some(i=>!Number.isInteger(i)||!data[i]||!active(i))||!Number.isInteger(p.session.index)||!p.session.ids[p.session.index]&&p.session.ids[p.session.index]!==0||!p.session.config||!p.session.answers||!Array.isArray(p.session.directions)))throw Error();if(!confirm('Remplacer la progression locale par cette sauvegarde ?'))return;history=p.history;session=p.session||null;applySettings(p.settings);updateRules();$('save').checked=true;persist();saveSettings();home();alert('Progression importée')}catch(e){alert('Fichier de sauvegarde invalide ou inaccessible')}finally{$('importFile').value=''}};
async function rateCard(ok,dx=0,grade){
 const quiz=$('quiz')
 if(quiz.inert || session.answers[session.index])return
 quiz.inert=true
 drag=null
 card.classList.add('drag')
 card.dataset.swipe=ok?'yes':'no'
 const sign=ok?1:-1
 const distance=Math.max(Math.abs(dx)+120, (innerWidth+card.offsetWidth)/2+50)
 let animation
 try{
   if(card.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches){
     animation=card.animate([
       {transform:card.style.transform||'none',opacity:1},
       {transform:`translateX(${sign*distance}px) rotate(${sign*14}deg)`,opacity:0}
     ],{duration:280,easing:'cubic-bezier(.36,0,.68,1)',fill:'forwards'})
     await animation.finished
   }
 }catch(error){console.warn(error)}
 finally{
   animation?.cancel()
   card.style.transform=''
   delete card.dataset.swipe
   card.getBoundingClientRect()
   card.classList.remove('drag')
   quiz.inert=false
 }
 mark(ok,'',grade)
 advance()
}
function archiveData(){
 return {format:'toeic-folders-1',library:overrides,favorites:[...favorites],items:folderRecords.map(({id,name})=>({id,name,words:wordsOf(id),scores:scoresOf(id)}))}
}
$('backup').onclick=async()=>{
 const archive=archiveData()
 try{
   await exportPictures(archive)
   if(archive.missingImages.length&&!confirm(archive.missingImages.length+' image(s) absente(s) de cet appareil. Exporter les données sans ces images ?'))return
 }catch{return alert('Export interrompu. Une image est inaccessible sur cet appareil.')}
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([JSON.stringify(archive)],{type:'application/json'}))
 link.download='toeic-repertoires.json'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
function mergeArchive(archive){
 if(archive.format!=='toeic-folders-1'||!Array.isArray(archive.items))throw Error()
 const changes=new Map(),seen=new Set(),merged=[...folders]
 const text=v=>typeof v==='string'&&v.trim().length>0
 for(const {id,name,words,scores} of archive.items){
   if(typeof id!=='string'||!/^[a-z0-9]+$/.test(id)||seen.has(id)||!text(name)||!Array.isArray(words.names)||!words.names.every(text)||!Array.isArray(words.data)||!scores||typeof scores!=='object'||Array.isArray(scores))throw Error()
   seen.add(id)
   if(id==='ecl'&&!includeEcl)changes.set('toeicEclRemoved','0')
   const size=(id==='ecl'?baseNames.length:0)+words.names.length
   for(const row of words.data){
     if(!validCardShape(row)||!Number.isInteger(row[0])||row[0]<0||row[0]>=size||!text(row[1])||typeof row[2]!=='string'||(!text(row[2])&&!row[4])||typeof row[3]!=='string')throw Error()
   }
   const current=wordsOf(id),local=scoresOf(id)
   const existing=id==='ecl'?{name:'ECL'}:folders.find(f=>f.id===id)
   if(existing&&existing.name!==name)throw Error('conflict')
   if(!existing)merged.push({id,name})
   for(const field of ['names','data']){
     const a=current[field],b=words[field]
     if(a.some((v,i)=>i<b.length&&JSON.stringify(v)!==JSON.stringify(b[i])))throw Error('conflict')
     if(b.length>a.length)current[field]=b
   }
   for(const [i,h] of Object.entries(scores)){
     if(!/^(0|[1-9][0-9]*)$/.test(i)||+i>=words.data.length+(id==='ecl'?baseData.length:0)||!h||!['tries','correct','streak','due'].every(k=>Number.isSafeInteger(h[k])&&h[k]>=0)||h.correct>h.tries||h.streak>h.correct)throw Error()
     if(!local[i]||local[i].tries<h.tries)local[i]=h
   }
   changes.set(sourceKey(id,'toeicWords'),JSON.stringify(current))
   changes.set(sourceKey(id,'toeicHistory'),JSON.stringify(local))
 }
 mergeMetadata(archive,changes)
 changes.set('toeicFolders',JSON.stringify(merged))
 return changes
}
$('restore').onclick=()=>$('archive').click()
$('archive').onchange=async e=>{
 const input=e.target
 try{
   const archive=JSON.parse(await input.files[0].text())
   const changes=mergeArchive(archive)
   const absent=Array.isArray(archive.missingImages)?archive.missingImages.length:0
   if(!confirm((absent?absent+' image(s) manquante(s) dans cet export. ':'')+'Fusionner ces données avec celles de cet appareil ?'))return
   await importPictures(archive)
   const before=new Map()
   try{
     for(const [k,v] of changes){
       before.set(k,vault.getItem(k))
       vault.setItem(k,v)
     }
   }catch{
     for(const [k,v] of [...before].reverse())v===null?vault.removeItem(k):vault.setItem(k,v)
     throw Error('storage')
   }
   reloadSaved()
 }catch(err){
   alert(err.message==='conflict'?'Les listes de mots ont été modifiées différemment sur les deux appareils. Import annulé pour protéger tes données.':err.message==='storage'?'Espace de stockage insuffisant.':'Fichier invalide. Utilise le fichier exporté depuis Mes répertoires.')
 }finally{input.value=''}
}
let drag=null,suppress=false;const card=$('card');card.addEventListener('pointerdown',e=>{if(session?.config.mode!=='flash'||session.answers[session.index]||!e.isPrimary||e.button!==0)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};card.setPointerCapture(e.pointerId)});card.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)<Math.abs(dy))return;card.classList.add('drag');card.style.transform=`translateX(${dx}px) rotate(${dx/20}deg)`;card.dataset.swipe=dx>20?'yes':dx< -20?'no':''});function clearDrag(){drag=null;card.style.transform='';delete card.dataset.swipe;card.classList.remove('drag')}card.addEventListener('pointercancel',clearDrag);card.addEventListener('pointerup',e=>{if(!drag)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.3){suppress=true;setTimeout(()=>suppress=false,350);if($('vibrate').checked&&navigator.vibrate)navigator.vibrate(35);rateCard(dx>0,dx)}else{clearDrag()}});card.addEventListener('click',e=>{if(suppress){e.stopImmediatePropagation();e.preventDefault()}},true);

initializeStudy()
initializeBin()
initializeSync()

function refreshTopics(){
 $('topic').replaceChildren(new Option('Toutes les catégories',''),...names.map((n,i)=>new Option(n,i)))
}

function setupNavigation(){
 const paths={
  landing:'M3 10 12 3l9 7v11h-7v-7h-4v7H3Z',
  revision:'M3 16V4h15 M7 8h14v12H7Z M11 14h6',
  library:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  stats:'M4 20v-6m8 6V4m8 16V9'
 }
 for(const [id,path] of Object.entries(paths)){
   const label=$(id).textContent
   $(id).title=label
   $(id).setAttribute('aria-label',label)
   $(id).replaceChildren(el('span',label))
   $(id).insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>')
 }
 const nav=$('destinations')
 const toggle=action('',()=>{
   const compact=!nav.classList.contains('compact')
   setSidebar(compact)
   vault.setItem('@compactSidebar',compact?'1':'0')
 })
 toggle.id='sidebarToggle'
 toggle.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/></svg><span>Réduire</span>'
 nav.append(toggle)
 function setSidebar(compact){
   nav.classList.toggle('compact',compact)
   toggle.title=compact?'Développer le menu':'Réduire le menu'
   toggle.setAttribute('aria-label',toggle.title)
   toggle.setAttribute('aria-expanded',String(!compact))
 }
 setSidebar(readLocal('@compactSidebar')==='1')
 $('landing').onclick=()=>folder?navigateSaved('?'):window.scrollTo(0,0)
 const choice=$('deckChoice')
 choice.replaceChildren(...(cross?[folder,...catalog]:catalog).map(f=>new Option(f.name,f.id)))
 choice.value=folder?.id||''
 choice.onchange=()=>navigateSaved('?folder='+encodeURIComponent(choice.value)+'&tab='+window.history.state.tab)
 if(!folder){
   tab('landing')
   for(const id of ['revision','library','stats']){
     $(id).onclick=()=>{
       if(!catalog.length)return $('newFolder').querySelector('input').focus()
       const url=new URL($('continue').href)
       url.searchParams.delete('resume')
       url.searchParams.set('tab',id)
       navigateSaved(url.search)
     }
   }
 }else{
   $('browse').prepend($('activity'))
   refreshTopics()
 }
 function action(label,fn){
   const b=el('button',label)
   b.type='button'
   b.onclick=fn
   return b
 }
 function sheet(node,title,host=node.parentElement){
   const dialog=document.createElement('dialog')
   dialog.className='sheet'
   dialog.setAttribute('aria-label',title)
   const top=el('div','')
   top.className='row'
   top.append(el('h2',title),action('Fermer',()=>dialog.close()))
   host.append(dialog)
   dialog.append(top,node)
   if(node.tagName==='DETAILS'){
     node.querySelector('summary').hidden=true
     dialog.onclose=()=>node.open=false
   }
   return ()=>{
     if(node.tagName==='DETAILS')node.open=true
     dialog.showModal()
     dialog.scrollTop=0
   }
 }
 const mix=sheet($('multi'),'Révision croisée',document.querySelector('main'))
 const available=$('sources').querySelectorAll('input:enabled').length>=2
 const mixButton=action('Combiner des répertoires',mix)
 mixButton.id='mixDecks'
 mixButton.hidden=$('menu').hidden
 if(!available)mixButton.style.display='none'
 mixButton.title=available?'':'Ajoute des mots dans deux répertoires pour les combiner.'
 choice.after(mixButton)
 const share=action('Partager ou importer',sheet($('exchange'),'Partager ou importer'))
 $('folderList').after(share)
 if(available)share.after(action('Révision croisée',mix))
 const options=action('Options et prononciation',sheet($('moreOptions'),'Options et prononciation'))
 $('start').parentElement.before(options)
 const editor=$('editor')
 const edit=sheet(editor,'Lexique')
 const tools=el('div','')
 tools.id='editTools'
 tools.hidden=editor.hidden
 $('filters').before(tools)
 const bulk=$('manage').querySelector('details')
 bulk.open=true
 bulk.querySelector('summary').hidden=true
 const groupLabel=$('group').parentElement
 function editorPage(page){
   const importing=page==='Importer'
   const category=page==='Catégorie'
   $('newCategory').hidden=!category
   $('newWord').hidden=category||!names.length
   for(const child of $('newWord').children)child.hidden=importing&&child!==groupLabel
   $('manage').hidden=page==='Mot'
   bulk.hidden=!importing
   $('renameFolder').hidden=$('renameGroup').hidden=!category
   if(category)$('newCategory').after(groupLabel)
   else $('newWord').prepend(groupLabel)
   editor.parentElement.querySelector('h2').textContent=page==='Mot'?'Ajouter un mot':category?'Gérer les catégories':page
   if(!editor.parentElement.open)$('notice').textContent=''
   if($('topic').value)$('group').value=$('topic').value
   if(!editor.parentElement.open)edit()
 }
 editor.addEventListener('categorycreated',()=>{
   $('topic').value=$('group').value
   editorPage('Mot')
   $('english').focus()
 })
 for(const label of ['Mot','Catégorie','Importer']){
   const b=action(label==='Mot'?'Ajouter un mot':label==='Catégorie'?'Catégories':label,()=>editorPage(!names.length?'Catégorie':label))
   if(label==='Mot')b.className='primary'
   tools.append(b)
 }
 if(emptyFolder&&!editor.hidden)editorPage(names.length?'Mot':'Catégorie')
 const panel=$('settingsPanel')
 const pages=[...panel.querySelectorAll(':scope > details')]
 const back=action('Retour',()=>{
   for(const page of pages)page.open=false
   panel.scrollTop=0
 })
 back.id='settingsBack'
 $('settingsTitle').before(back)
 for(const page of pages)page.addEventListener('toggle',()=>{
   if(!page.open)return
   for(const other of pages)if(other!==page)other.open=false
   panel.scrollTop=0
 })
 panel.addEventListener('close',()=>back.click())
}
setupNavigation()
initializeAnchors()
