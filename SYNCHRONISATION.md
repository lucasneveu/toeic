# Synchroniser un iPhone, un iPad et un ordinateur

Le mode local reste utilisable sans inscription. La synchronisation est facultative. Elle utilise Firebase Authentication et Realtime Database. Aucun compte de service, serveur payant ou abonnement Apple n’est nécessaire.

## Priorité à IndexedDB

Les révisions et les modifications sont enregistrées localement. Firebase est une copie facultative pour échanger les changements. Si tu ne veux plus du service, utilise **Déconnecter cet appareil** sur chaque appareil. Aucune connexion n’est nécessaire pour continuer à réviser, à créer du contenu ou à exporter tes données. Pour fonctionner hors ligne, ouvre d’abord le site en ligne et laisse son cache se charger.

## Avant la mise à jour

1. Sur chaque appareil contenant déjà des mots, exporte tes données dans le menu « Transférer entre appareils ». Garde les fichiers séparés, hors du dépôt public. L’export contient les images, les répertoires, les favoris et les scores. Il ne contient pas tout le calendrier, les séances ni la corbeille.
2. Ferme les autres onglets de l’application. Après publication, ouvre l’adresse habituelle avec le même navigateur et le même profil. Les données de l’ancienne version sont copiées vers IndexedDB puis relues avant retrait des anciennes clés. Les images restent dans leur base IndexedDB existante.
3. Vérifie tes répertoires et ton historique avant de connecter un compte. Une installation sur l’écran d’accueil et Safari peuvent avoir des stockages distincts. En navigation privée, les données peuvent disparaître à la fermeture.

## Configurer Firebase pour deux personnes

Un seul projet suffit. Le premier compte est administrateur. Le second s’inscrit sur invitation et peut connecter ses propres appareils. Chaque personne a ses répertoires, sa progression et ses images. Les 318 mots fournis avec le site sont publics. L’espace invité fonctionne sans compte et garde les anciennes données du navigateur.

### 1. Créer le projet et ton compte administrateur

1. Dans la [console Firebase](https://console.firebase.google.com/), crée un projet, par exemple TOEIC Duo. Laisse Google Analytics désactivé si proposé. Reste sur **Spark**, sans moyen de paiement ni compte Cloud Billing. Ne sélectionne pas Blaze, Cloud Storage ou Cloud Functions.
2. Dans **Authentication → Sign-in method**, active **Adresse e-mail/Mot de passe**. Laisse le lien sans mot de passe désactivé. Dans **Users / Utilisateurs**, clique sur Ajouter un utilisateur. Crée uniquement ton compte avec un mot de passe unique. Garde son UID exact.
3. Dans **Realtime Database**, crée une base en mode verrouillé. Choisis une région européenne si disponible. Copie son URL HTTPS. Ne choisis pas Cloud Firestore.
4. Dans **Realtime Database → Données**, au premier niveau de la base, ajoute une clé nommée exactement `adminUid` et, comme valeur de type chaîne, colle ton UID. Cette opération se fait avec tes droits de propriétaire du projet, depuis la console. L’autre personne ne doit pas recevoir ces droits.
5. Dans **Règles**, remplace tout le contenu par celui du fichier [database.rules.json](./database.rules.json), sans le modifier. Publie les règles. Elles refusent par défaut la lecture et l’écriture. Ne crée pas de règle publique. Le site consulte le champ adminUid pour reconnaître l’administrateur.

### 2. Vérifier les règles avant de synchroniser de vraies données

Dans le simulateur de règles, vérifie ces exemples en remplaçant les UID fictifs. Pour un test d’écriture, utilise une valeur conforme au champ, par exemple 100 pour un compteur de trafic.

| Identité | Opération | Résultat attendu |
|---|---|---|
| Anonyme | Lire ou écrire sous /users/UID_ADMIN/state | Refus |
| UID_ADMIN | Lire /users/UID_ADMIN/state | Autorisé |
| Autre compte non invité | Lire /users/SON_UID/state | Refus |
| Membre actif avec e-mail vérifié | Lire /users/UID_MEMBRE/state | Autorisé |
| Membre actif | Lire /users/UID_ADMIN/state ou modifier /adminUid | Refus |
| UID_ADMIN | Lire /users/UID_MEMBRE/state | Refus |
| UID_ADMIN | Lire /users/UID_MEMBRE/summary | Autorisé |
| Membre suspendu | Lire ou écrire ses données distantes | Refus |

Les tests liés au membre se font après activation de l’invitation. Les droits du propriétaire dans la console Firebase sont plus larges que ceux de l’application. Les contenus ne sont pas chiffrés de bout en bout.

### 3. Relier le site au projet

1. Dans **Paramètres du projet → Général → Vos applications**, ajoute une application Web avec le bouton `</>`. Ne coche pas Firebase Hosting. Il est inutile d’installer le SDK ou de recopier le code proposé.
2. Dans [firebase-config.js](./firebase-config.js), renseigne uniquement `apiKey` et `databaseURL` entre les apostrophes. Pour la seconde, reprends l’adresse exacte donnée dans Realtime Database, sans chemin ni suffixe .json. La clé Web identifie le projet. Ne mets jamais de mot de passe, de jeton ou de clé privée dans ce fichier.
3. Publie les fichiers du projet ensemble sur GitHub Pages. Tant que les deux valeurs sont vides, le mode invité fonctionne seul. Si tu as déjà publié la mise à jour, seule la configuration Web reste à publier. Recharge le site après publication.
4. Ouvre **Mon compte** sur l’accueil ou **☰ → Compte et synchronisation**. Connecte-toi avec ton adresse et le mot de passe créé dans Firebase. Le panneau **Administration** apparaît pour ton compte. Vérifie que le site indique une synchronisation réussie.

### 4. Conserver ton vocabulaire actuel

La connexion ne copie pas automatiquement les données de l’invité. Dans le profil invité de l’appareil le plus à jour, utilise **Transférer entre appareils → Exporter mes données** avant de te connecter. Dans ton compte administrateur, utilise **Importer et fusionner** avec ce fichier puis **Synchroniser maintenant**. Active la synchronisation des images si souhaité. Connecte ensuite tes autres appareils avec le même compte. Le calendrier passé et les séances de l’invité restent dans le profil invité. Son contenu reste accessible sur cet appareil.

### 5. Inviter la deuxième personne

1. Connecté à ton compte, ouvre **☰ → Administration**. Choisis la limite applicative du membre, saisis son adresse exacte en minuscules et génère un lien. Copie-le et transmets-le en privé. Aucun message d’invitation n’est envoyé automatiquement par le site.
2. Le lien est valable sept jours. La personne l’ouvre, renseigne l’adresse invitée et un mot de passe unique d’au moins 12 caractères, puis choisit **Créer mon compte**.
3. Elle confirme son adresse avec l’e-mail de Firebase puis revient dans l’onglet initial et clique sur **Se connecter**. Si l’onglet a été fermé, elle peut rouvrir le lien d’invitation et se connecter. Une fois le compte associé, ses autres appareils demandent seulement son adresse et son mot de passe.
4. Utilise **Actualiser** pour consulter son dernier relevé, modifier son plafond ou suspendre et réactiver son accès distant. Une invitation en attente peut être annulée. La suspension laisse ses données locales et les copies déjà partagées sur ses appareils.
5. Un compte Firebase Authentication créé en dehors du formulaire ne donne pas accès à la synchronisation. Les règles limitent l’accès aux deux UID autorisés. Le deuxième compte doit également avoir une adresse vérifiée. Spark ne fournit pas ici de verrou serveur sur la création de comptes Authentication elle-même.

### 6. Partager des mots sans les scores

Sur l’accueil, choisis **Partager un répertoire**, puis exporte le fichier du répertoire voulu. Transmets le fichier JSON en privé. L’autre personne clique sur **Importer un répertoire partagé** puis choisit un nom. Il s’agit d’une copie indépendante. L’export de partage contient les mots et images du répertoire sans l’historique, les favoris ni les scores. L’export général, lui, reste personnel.

### Appareil partagé

Les données IndexedDB et les images sont séparées par projet et par UID dans l’interface. Les jetons sont enregistrés pour l’onglet. Déconnecte-toi explicitement en fin de séance et ferme les autres onglets. Un profil de navigateur n’est pas une protection contre quelqu’un ayant un accès local complet à cet appareil. Utilisez des profils de navigateur ou des sessions système séparés pour les appareils partagés. Une fois déconnecté, il faut du réseau pour se reconnecter. L’espace invité reste accessible hors ligne.

## Réduire les transferts

- **Synchroniser les images** est décoché par défaut sur chaque appareil. Pour les partager, coche la case sur celui qui détient les photos, synchronise, puis coche-la sur les appareils destinataires. Une carte sans image locale affiche la traduction si elle existe. Désactiver cette case laisse en place les photos déjà envoyées. Le code de référence de la photo reste lié au mot. Les nouveaux imports sont compressés davantage. Les anciennes photos gardent leur qualité.
- Dans le menu, **Suspendre la synchronisation automatique** interrompt les échanges automatiques. Tu peux toujours lancer un échange manuel. **Déconnecter cet appareil** efface la connexion locale sans supprimer tes listes.
- L’application vérifie la version distante. Elle transfère les blocs modifiés, avec des groupes de 128 mots ou scores et des fragments de texte pour les gros objets. Les images sont transférées séparément. La première synchronisation et la conversion de l’ancien format peuvent demander davantage de trafic.
- Les jauges indiquent le stockage estimé de la copie active et les téléchargements estimés par les appareils sur ce compte depuis le début du mois UTC. Dans le site, chaque utilisateur a un budget de 5 Go de trafic par mois et 50 Mo de stockage par défaut. L’administrateur peut régler le stockage du membre à 10, 25 ou 50 Mo. Les seuils de 80 % et 90 % portent sur ces budgets. Ces estimations et plafonds sont appliqués par l’application, pas par un serveur de facturation. Un client modifié pourrait les ignorer. Elles incluent une marge par requête. Elles ne couvrent pas les autres clients, les lectures de la console, les anciens objets orphelins ou les octets réseau exacts. L’application ne lit pas la facturation Google.
- Repères Spark pour Realtime Database au moment de cette version, 1 Go de stockage et 10 Go de téléchargements par mois. Alerte dès 80 % et suspension préventive à 90 % selon l’estimation. Un gros envoi peut être refusé avant ce seuil. La pause ne garantit pas de rester sous les seuils réels. Contrôle les chiffres dans **Realtime Database → Utilisation**. Si tu atteins la limite de trafic, utilise les données locales et réessaie le mois suivant. Pour le stockage, réduis le volume en ligne après une sauvegarde. Aucun passage automatique à une offre payante n’est demandé par le code.
- En cas d’arrêt définitif, effectue un dernier transfert et un export depuis un appareil disposant des photos. Les photos qui ne sont pas téléchargées ne sont pas disponibles hors ligne. Si un export est incomplet, un message demande confirmation.

## Fonctionnement et test

- Active le transfert des images sur les appareils utilisés. Crée un répertoire Test et une carte illustrée sur l’ordinateur. Retourne à l’accueil puis clique sur Synchroniser maintenant. Sur l’iPhone, connecte-toi et vérifie que la carte se retourne. Réponds à la carte, quitte la séance et reviens au menu. Synchronise puis vérifie la progression sur l’iPad.
- Au démarrage, au retour au premier plan et à la reconnexion, FlashCard vérifie les données si la dernière tentative ou synchronisation remonte à au moins cinq minutes. Il n’y a pas de vérification périodique ni de requête à l’ouverture des paramètres.
- Une modification à synchroniser programme un envoi 15 secondes après la dernière modification. L’échéance survit au rechargement de la page. Pendant une séance, les réponses restent locales. Terminer ou quitter la séance déclenche une tentative immédiate si la connexion et les réglages le permettent.
- Pour récupérer une modification récente sur un autre appareil, utilise le bouton de synchronisation manuelle en dehors d’une séance ou d’une édition. Le navigateur ne garantit aucun transfert une fois fermé. Vérifie l’état avant de changer d’appareil.
- Les mots, images si activées, catégories, répertoires, favoris, statistiques, activité, objectif et corbeille sont partagés. Chaque appareil conserve ses préférences d’affichage, sa séance en cours, son dernier bilan et sa copie quotidienne. La synchronisation ne reprend pas une carte au même endroit sur un autre appareil.
- Évite les modifications simultanées d’une même liste. Les changements indépendants peuvent être fusionnés. En cas de conflit, exporte une copie sur chaque appareil avant toute décision. **APPAREIL** envoie toute la version de cet appareil. **DISTANT** récupère toute la version en ligne. Annuler laisse les deux copies séparées. Les compteurs concurrents du même mot ne sont pas additionnés.
- Supprime un mot fictif puis utilise **Corbeille** pour le récupérer. Les éléments expirent après 30 jours et sont écartés à la prochaine ouverture. Les anciens exports, les copies de récupération et certaines images peuvent subsister après expiration. La corbeille ne garantit pas un effacement confidentiel.
- L’espace indiqué dans Affichage est une estimation du quota Web de ce navigateur. Ce n’est ni le stockage libre exact de l’appareil ni le quota Firebase. Les images sont réduites à 1 280 pixels maximum puis enregistrées en JPEG. Un navigateur avec décodeur HEIC peut les convertir localement. Sinon, utilise un JPEG.
- La base Firebase contient des données lisibles pour le propriétaire du projet, sans chiffrement de bout en bout. Les accès passent par HTTPS. Le mot de passe n’est pas enregistré par l’application. Un jeton de connexion est conservé sur cet appareil. Utilise uniquement tes appareils personnels et protège-les par code. Le bouton Déconnecter retire la connexion locale sans effacer les données. Ne partage jamais le jeton, le mot de passe ou les sauvegardes. Les autres sites publiés sous le même domaine peuvent partager le stockage de ce navigateur.
- Garde des sauvegardes indépendantes. Les images et les transferts consomment les quotas Firebase. Consulte l’onglet Utilisation. Si tu atteins la limite gratuite, garde Spark et utilise le mode local et l’export manuel. Pour arrêter la synchronisation, déconnecte les trois appareils. Pour supprimer aussi la copie distante, supprime les données dans ta console Firebase après avoir vérifié tes exports.

## Références

[Tarification Realtime Database](https://firebase.google.com/pricing) · [Calcul du trafic](https://firebase.google.com/docs/database/usage/billing) · [Forfaits Firebase](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans) · [Règles de sécurité](https://firebase.google.com/docs/database/security/rules-conditions) · [Quota de stockage Web](https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/estimate) · [Formats de Safari 17](https://webkit.org/blog/14445/)
