# Synchroniser un iPhone, un iPad et un ordinateur

Le mode local reste utilisable sans inscription. La synchronisation est facultative. Elle utilise Firebase Authentication et Realtime Database. Aucun compte de service, serveur payant ou abonnement Apple n’est nécessaire.

## Priorité à IndexedDB

Les révisions et les modifications sont enregistrées localement. Firebase est une copie facultative pour échanger les changements. Si tu ne veux plus du service, utilise **Déconnecter cet appareil** sur chaque appareil. Aucune connexion n’est nécessaire pour continuer à réviser, à créer du contenu ou à exporter tes données. Pour fonctionner hors ligne, ouvre d’abord le site en ligne et laisse son cache se charger.

## Avant la mise à jour

1. Sur chaque appareil contenant déjà des mots, exporte tes données dans le menu « Transférer entre appareils ». Garde les fichiers séparés, hors du dépôt public. L’export contient les images, les répertoires, les favoris et les scores. Il ne contient pas tout le calendrier, les séances ni la corbeille.
2. Ferme les autres onglets de l’application. Après publication, ouvre l’adresse habituelle avec le même navigateur et le même profil. Les données de l’ancienne version sont copiées vers IndexedDB puis relues avant retrait des anciennes clés. Les images restent dans leur base IndexedDB existante.
3. Vérifie tes répertoires et ton historique avant de connecter un compte. Une installation sur l’écran d’accueil et Safari peuvent avoir des stockages distincts. En navigation privée, les données peuvent disparaître à la fermeture.

## Configurer ton projet privé une fois

1. Dans la [console Firebase](https://console.firebase.google.com/), crée un projet personnel. Garde le forfait **Spark**, sans carte bancaire ni compte de facturation. Désactive Analytics si proposé. Ne passe pas à Blaze. Si une étape propose d’activer la facturation, arrête cette étape. L’application utilise Realtime Database, pas Cloud Storage ni Cloud Functions.
2. Dans Authentication, active la connexion par adresse e-mail et mot de passe. Ajoute ton utilisateur dans la console avec un mot de passe unique et copie son identifiant **UID**. Conserve cet identifiant pour les règles. Aucun formulaire de création de compte n’est intégré au site.
3. Dans Realtime Database, crée la base en mode verrouillé dans la région de ton choix. Relève son adresse HTTPS exacte. Dans l’onglet Règles, remplace les règles par le bloc suivant. Remplace les deux occurrences de TON_UID par ton UID réel avant de publier.

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "users": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid && auth.uid === 'TON_UID'",
        ".write": "auth != null && auth.uid === $uid && auth.uid === 'TON_UID'"
      }
    }
  }
}
```

4. Vérifie dans le simulateur de règles que la lecture et l’écriture sous /users/TON_UID/state sont refusées sans authentification et avec un autre UID. Elles doivent être autorisées uniquement avec ton UID. N’utilise pas le mode test public.
5. Dans les paramètres généraux du projet, enregistre une application Web si nécessaire et relève la clé API Web (apiKey). Tu n’as aucun code Firebase à coller dans le dépôt. N’utilise ni clé privée ni fichier de compte de service.
6. Mets à jour le site sur tous les appareils avant la première synchronisation. Sur ton appareil le plus à jour, ouvre le site publié en HTTPS, puis le menu en haut à droite et **Synchronisation entre appareils**. Saisis l’adresse de la base, la clé Web, ton e-mail et le mot de passe Firebase. Clique sur **Connecter et synchroniser**. Attends l’indication de réussite avant de connecter les deux autres appareils avec les mêmes informations.

## Réduire les transferts

- **Synchroniser les images** est décoché par défaut sur chaque appareil. Pour les partager, coche la case sur celui qui détient les photos, synchronise, puis coche-la sur les appareils destinataires. Une carte sans image locale affiche la traduction si elle existe. Désactiver cette case laisse en place les photos déjà envoyées. Le code de référence de la photo reste lié au mot. Les nouveaux imports sont compressés davantage. Les anciennes photos gardent leur qualité.
- Dans le menu, **Suspendre la synchronisation automatique** interrompt les échanges automatiques. Tu peux toujours lancer un échange manuel. **Déconnecter cet appareil** efface la connexion locale sans supprimer tes listes.
- L’application vérifie la version distante. Elle transfère les blocs modifiés, avec des groupes de 128 mots ou scores et des fragments de texte pour les gros objets. Les images sont transférées séparément. La première synchronisation et la conversion de l’ancien format peuvent demander davantage de trafic.
- Les jauges indiquent le stockage estimé de la copie active et les téléchargements estimés par les appareils sur ce compte depuis le début du mois UTC. Elles incluent une marge par requête. Elles ne couvrent pas les autres clients, les lectures de la console, les anciens objets orphelins ou les octets réseau exacts. L’application ne lit pas la facturation Google.
- Repères Spark pour Realtime Database au moment de cette version, 1 Go de stockage et 10 Go de téléchargements par mois. Alerte dès 80 % et suspension préventive à 90 % selon l’estimation. Un gros envoi peut être refusé avant ce seuil. La pause ne garantit pas de rester sous les seuils réels. Contrôle les chiffres dans **Realtime Database → Utilisation**. Si tu atteins la limite de trafic, utilise les données locales et réessaie le mois suivant. Pour le stockage, réduis le volume en ligne après une sauvegarde. Aucun passage automatique à une offre payante n’est demandé par le code.
- En cas d’arrêt définitif, effectue un dernier transfert et un export depuis un appareil disposant des photos. Les photos qui ne sont pas téléchargées ne sont pas disponibles hors ligne. Si un export est incomplet, un message demande confirmation.

## Fonctionnement et test

- Crée un répertoire Test et une carte illustrée sur l’ordinateur. Retourne à l’accueil puis clique sur Synchroniser maintenant. Sur l’iPhone, connecte-toi et vérifie que la carte se retourne. Réponds à la carte, quitte la séance et reviens au menu. Synchronise puis vérifie la progression sur l’iPad.
- La synchronisation se déclenche au lancement, au retour au premier plan, à la reconnexion réseau et après des changements enregistrés. Une séance active ou une modification en cours peut différer la réception. Aucun transfert en arrière-plan garanti quand le navigateur est fermé. Avant de changer d’appareil, quitte la séance et vérifie l’état dans le menu.
- Les mots, images si activées, catégories, répertoires, favoris, statistiques, activité, objectif et corbeille sont partagés. Chaque appareil conserve ses préférences d’affichage, sa séance en cours, son dernier bilan et sa copie quotidienne. La synchronisation ne reprend pas une carte au même endroit sur un autre appareil.
- Évite les modifications simultanées d’une même liste. Les changements indépendants peuvent être fusionnés. En cas de conflit, exporte une copie sur chaque appareil avant toute décision. **APPAREIL** envoie toute la version de cet appareil. **DISTANT** récupère toute la version en ligne. Annuler laisse les deux copies séparées. Les compteurs concurrents du même mot ne sont pas additionnés.
- Supprime un mot fictif puis utilise **Corbeille** pour le récupérer. Les éléments expirent après 30 jours et sont écartés à la prochaine ouverture. Les anciens exports, les copies de récupération et certaines images peuvent subsister après expiration. La corbeille ne garantit pas un effacement confidentiel.
- L’espace indiqué dans Affichage est une estimation du quota Web de ce navigateur. Ce n’est ni le stockage libre exact de l’appareil ni le quota Firebase. Les images sont réduites à 1 280 pixels maximum puis enregistrées en JPEG. Un navigateur avec décodeur HEIC peut les convertir localement. Sinon, utilise un JPEG.
- La base Firebase contient des données lisibles pour le propriétaire du projet, sans chiffrement de bout en bout. Les accès passent par HTTPS. Le mot de passe n’est pas enregistré par l’application. Un jeton de connexion est conservé sur cet appareil. Utilise uniquement tes appareils personnels et protège-les par code. Le bouton Déconnecter retire la connexion locale sans effacer les données. Ne partage jamais le jeton, le mot de passe ou les sauvegardes. Les autres sites publiés sous le même domaine peuvent partager le stockage de ce navigateur.
- Garde des sauvegardes indépendantes. Les images et les transferts consomment les quotas Firebase. Consulte l’onglet Utilisation. Si tu atteins la limite gratuite, garde Spark et utilise le mode local et l’export manuel. Pour arrêter la synchronisation, déconnecte les trois appareils. Pour supprimer aussi la copie distante, supprime les données dans ta console Firebase après avoir vérifié tes exports.

## Références

[Tarification Realtime Database](https://firebase.google.com/pricing) · [Calcul du trafic](https://firebase.google.com/docs/database/usage/billing) · [Forfaits Firebase](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans) · [Règles de sécurité](https://firebase.google.com/docs/database/security/rules-conditions) · [Quota de stockage Web](https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/estimate) · [Formats de Safari 17](https://webkit.org/blog/14445/)
