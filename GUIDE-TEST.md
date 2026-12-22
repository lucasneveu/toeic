# TOEIC Vocabulaire | Compte-rendu et guide de test

## Essayer la mise à jour sans modifier ses résultats

1. Ouvre le fichier index.html dans un navigateur sur ordinateur. Après publication, tu peux aussi ouvrir [le site TOEIC](https://lucasneveu.github.io/toeic/) dans une fenêtre privée. Garde cette fenêtre ouverte pendant les tests. Les données de la fenêtre privée disparaissent à sa fermeture.
2. Sur l’accueil, crée un répertoire nommé Essai puis ouvre **Gérer les catégories et les mots**. Crée deux catégories, par exemple Bureau et Commerce. Sélectionne Bureau.
3. Déplie **Importer plusieurs mots** et charge [exemple-vocabulaire.csv](exemple-vocabulaire.csv). Vérifie le texte puis clique sur **Ajouter à la catégorie**. Le bilan attendu est de 10 ajouts et 1 doublon. Une seconde validation doit donner 0 ajout et 11 doublons.
4. Si tu préfères le collage, utilise deux colonnes depuis un tableur ou des lignes comme celles-ci.

```text
To book ; Réserver
A receipt ; Un reçu
To pay ; Payer
```

Le lecteur accepte les séparateurs point-virgule, tabulation et virgule. Utilise du CSV UTF-8 ou un fichier Excel .xlsx standard de moins de 5 Mo, avec anglais en colonne A et français en B dans sheet1. Les autres colonnes Excel sont ignorées. Utilise des valeurs sans formules. Les anciens .xls, classeurs protégés et feuilles complexes ne sont pas pris en charge.

## Préparer une séance

Ouvre **Révision**, sélectionne les thèmes et choisis le **Type de séance**. Les types qui imposent un format désactivent les boutons de mode. Pour retrouver les quatre boutons, choisis Entraînement. Pour une séance croisée, sélectionne ECL et Essai dans **Réviser plusieurs répertoires** sur l’accueil. Les réponses alimentent les scores du répertoire d’origine.

| Type | Manipulation et résultat attendu |
|---|---|
| Révision intelligente | Rate un mot puis relance avec les mêmes catégories. Les mots échus, oubliés et difficiles passent avant les nouveaux, puis viennent les mots déjà connus dont l’échéance est future. Le filtre des mots à revoir permet de se limiter aux échéances atteintes. |
| Examen | Sélectionne 10 mots. Donne 8 réponses exactes et passe les 2 autres. La note doit être de 16/20. Les réponses sont écrites et la correction arrive à la fin. Le chronomètre de 5 minutes continue si tu reviens au menu. Les questions sans réponse à l’échéance valent zéro. |
| Sans erreur | En mode Cartes, classe un mot à revoir. La séance s’allonge d’une carte. Ce mot revient jusqu’à réussite. |
| Association | Choisis un mot anglais puis sa traduction. Une erreur laisse la paire disponible. Les séries comportent jusqu’à six paires. Le bilan compte les associations réussies du premier coup. |
| Contre-la-montre | Réponds aux QCM. Le test s’arrête au bout de 60 secondes ou lorsque la sélection est épuisée. |
| Survie | Fais trois erreurs, même non consécutives. La troisième termine la séance. |
| Lettres mélangées | Lis la traduction française, utilise les lettres affichées puis écris le terme anglais. |
| Alternance des langues | Avance de trois cartes. Les langues de départ doivent être français, anglais, français. |

## Mémorisation et favoris

- Dans **Paramètres**, ouvre **Ancrages et mémorisation**. Les délais fixes par défaut sont de 2 jours pour une réussite et 7 jours pour une erreur. Vérifie la date dans le Lexique après une réponse dans chaque mode. Une journée commence à minuit, heure locale.
- Sélectionne les délais progressifs et enregistre. Sur un mot neuf, trois réussites donnent 2, 4 puis 8 jours. Une erreur donne 7 jours, puis une réussite donne 2 jours. Le délai des réussites est plafonné à 90 jours.
- En mode Cartes, coche **Quatre niveaux de mémorisation**. Sur un mot neuf, les délais par défaut sont de 7 jours pour Oublié, 1 jour pour Difficile, 2 jours pour Bien et 14 jours pour Facile. Le glissement à gauche correspond à Oublié, celui à droite à Bien.
- Dans Accueil et Progrès, consulte les prochaines dates. **Réviser mes ancrages** apparaît dès qu’un mot est arrivé à échéance et prépare les répertoires concernés. Dans Réviser, le filtre **Ancrages à revoir** limite la sélection aux mots échus.
- Chaque appareil conserve ses réglages. La synchronisation habituelle des scores transporte aussi les échéances et la série progressive. Aucune lecture distante n’est nécessaire pour calculer les délais.
- Ajoute deux favoris depuis le Lexique ou une carte. Reviens à Révision et choisis **Favoris** dans le filtre Révision. Garde les thèmes correspondants cochés.
- Active **Concentration** sur une carte. Les commandes secondaires disparaissent. Quitte par le bouton prévu ou Échap.
- Les autres propositions du premier point, indices progressifs, phrases d’exemple et dictée, ont été exclues conformément au choix des trois étoiles.

## Suivre ses progrès

- Choisis un objectif de 10, 20 ou 30 mots sur l’accueil. Deux réponses au même mot dans la journée ne font avancer l’objectif que d’une unité. Les mots manqués comptent comme révisés. Le compteur est commun aux répertoires du navigateur.
- Trois réussites consécutives donnent le statut maîtrisé. Une réponse manquée remet le mot en apprentissage.
- Déplie **Historique et mots difficiles** et passe de 7 jours à 30 jours puis à 1 an. Sélectionne une date pour consulter le nombre de mots et la durée. Le compteur de temps mesure la présence sur l’écran de séance visible, y compris les pauses pendant lesquelles la page reste affichée.
- La liste des 20 mots les plus manqués et les taux de réussite par catégorie dans Progression utilisent aussi les anciens scores. Le temps, le calendrier et les séries de jours commencent à la mise à jour. La sauvegarde locale doit rester cochée. Les jours de révision sont calculés dans le fuseau local.
- Le lien Continuer sur l’accueil reprend la dernière séance individuelle enregistrée ou ouvre son répertoire. Les séances croisées restent temporaires.

## Modifier le lexique

1. Dans **Lexique**, cherche deadline, clique sur Modifier, change sa traduction et choisis Commerce. Enregistre puis vérifie la catégorie dans le lexique. Le mot garde son historique.
2. Dans **Gérer les catégories et les mots**, sélectionne Commerce puis utilise les commandes de renommage de la catégorie et du répertoire.
3. Supprime un mot d’essai via Modifier et confirme. Il disparaît des listes de révision. La suppression est logique pour conserver les identifiants des autres mots. Modifier ou supprimer un mot d’une séance active peut clore cette séance après confirmation.

## Affichage, installation et sauvegardes

- Dans **Affichage et sauvegarde locale**, teste les thèmes clair, sombre et automatique, puis les quatre tailles de mots. Le choix automatique suit l’appareil.
- Sur iPhone, ouvre le site publié dans Safari, touche Partager puis Sur l’écran d’accueil et active Ouvrir comme app web si proposé. Lance l’icône, visite une séance en ligne puis essaie le mode avion. Le manifeste existant utilise le mode autonome. [Instructions Apple](https://support.apple.com/fr-fr/guide/iphone/iph42ab2f3a7/ios).
- Une copie locale est créée à l’ouverture ou à la sortie de l’application quand des données sont disponibles. Elle est renouvelée au plus une fois toutes les 24 heures. Vérifie sa date avant une restauration. **Restaurer remplace les données de l’application dans ce navigateur.** Teste-le uniquement dans ton profil d’essai.
- Exporte aussi un fichier depuis **Transférer entre appareils** avant des modifications importantes. La copie et les données locales peuvent disparaître ensemble si tu effaces le stockage du navigateur. Les transferts incluent mots, modifications, favoris et scores. Les réglages, séances et jours d’activité restent locaux. Des changements incompatibles peuvent bloquer une fusion pour protéger les données.
- Aucun service cloud ajouté. Les données du site publié, du fichier local et d’une fenêtre privée sont séparées. Ouvrir une nouvelle installation ne garantit pas de retrouver les données du navigateur.

## Vérifications faites pendant le développement

Tests Edge en profil temporaire avec scénarios simulés. Les contrôles ont porté sur la notation, la fin du chronomètre simulée, la survie, la répétition des erreurs, les paires, les lettres, l’alternance, les favoris, le mode concentration, un intervalle Facile, l’import par texte et un fichier de test XML compressé au format XLSX, les statistiques, l’édition, le déplacement, la suppression, le rechargement, les scores croisés, la lecture de l’ancien format de transfert et la restauration locale. La largeur du contenu de l’accueil a été contrôlée à 320, 375 et 430 px dans Edge. Safari iPhone, l’installation réelle et le fonctionnement hors connexion après publication restent à valider.

## Publication

Depuis la racine du projet, inclure tous les fichiers applicatifs et le guide dans le même commit.

```powershell
git add index.html sw.js study.js library.js study.css GUIDE-TEST.md exemple-vocabulaire.csv
git commit -m "Ajout des séances de révision, du tableau de bord et de la gestion du lexique"
git push
```

