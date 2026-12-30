PROJET FINAL — PORTFOLIO PERSONNEL
Cours Développement Web · Niveau débutant · Version intégrée 2026-12-30
======================================================================

OBJECTIF
--------
Livrer un mini-site portfolio responsive en HTML sémantique, CSS3 et JavaScript,
avec huit maquettes desktop/mobile et les quatre photographies fournies.

Les huit HTML v2 et les quatre JPG du fichier zip.zip / des pièces jointes ont été
intégrés. Les anciens projets Atlas, Nova et ÉcoScore ont été retirés du site :
les trois projets sont maintenant Boulangerie, Liste de tâches et Association.
Le fichier zip.zip source reste inchangé. Le livrable est la version statique
HTML/CSS/JS décrite dans ce README.

CONTENU DU DOSSIER
------------------
ProjetFinal_Portfolio/
  site/
    index.html                      Accueil : présentation, À propos, Compétences,
                                    Projets et Contact
    projects.html                   Projets, filtres et Compétences mobilisées
    about.html                      Portrait, parcours et Compétences clés
    contact.html                    Coordonnées et formulaire de contact
    css/style.css                   Feuille de style responsive commune
    js/app.js                       Menu, filtres, validation et retour en haut
    assets/favicon.svg              Icône locale
    assets/images/                  Quatre JPG optimisés (voir tableau ci-dessous)
  wireframe/
    exports_stitch/
      screens/                      Huit HTML v2 desktop + mobile
      assets/wireframes.css         Styles communs des maquettes
      assets/wireframes.js          Menu mobile et validation des maquettes
      wireframe-desktop.svg         Archive low-fidelity v1
      wireframe-mobile.svg          Archive low-fidelity v1
      README.txt                    Guide des exports
    figma/
      prototype.html                Prototype interactif local autonome
      interactions.md               Interaction et navigation documentées
      README.md                     Guide du dossier de conception
    prompts/                        Prompts v1 et v2
  README.txt                        Ce guide et le rapport qualité

LES QUATRE PAGES DU SITE
------------------------
- index.html : hero avec portrait, À propos, quatre compétences, trois projets et contact.
- projects.html : présentation, filtres HTML/CSS, JavaScript et Wireframe, trois projets,
  puis Compétences mobilisées.
- about.html : portrait, approche, parcours et quatre compétences clés.
- contact.html : coordonnées et formulaire validé en JavaScript.

La navigation principale est présente sur les quatre pages. Le menu mobile utilise
aria-expanded et se ferme avec Échap. Les filtres mettent à jour les cartes et un statut
ARIA. Le formulaire demande un nom d’au moins 2 caractères, une adresse e-mail valide et
un message d’au moins 20 caractères ; il affiche les erreurs, place le focus sur le premier
champ invalide et confirme une validation réussie. Il ne transmet aucune donnée à un serveur.

LES HUIT MAQUETTES DESKTOP / MOBILE
-----------------------------------
Les exports v2 sont dans wireframe/exports_stitch/screens/, avec les noms des fichiers
fournis : Accueil, Projets, __propos et Contact, chacun en desktop 1200 px et mobile 390 px.
Les liens Stitch relatifs ont été remplacés par des liens entre ces pages et leurs ancres.

Les exports conservent leur CSS de maquette et utilisent aussi :
- wireframe/exports_stitch/assets/wireframes.css ;
- wireframe/exports_stitch/assets/wireframes.js.

Le script local gère le menu mobile et la validation des quatre formulaires de maquette.
Les formulaires restent des démonstrations sans envoi réseau. Pour conserver les liens des
images, ouvrir les pages depuis l’arborescence complète ProjetFinal_Portfolio/.

IMAGES FOURNIES ET OPTIMISATION
-------------------------------
Les photos sont des illustrations des thèmes, pas des captures d’écran des interfaces.
Les originaux restent dans zip.zip ; les copies du site ont été redimensionnées à 960 px
de large, suppression des métadonnées et compressées en JPEG.

Fichier                              Dimensions optimisées   Taille
portrait_wilson_1798640677613.jpg    960 × 717               57 425 octets
project_boulangerie_1798640676123.jpg 960 × 536              92 091 octets
project_todo_app_1798640675907.jpg   960 × 536               65 348 octets
project_association_1798640676503.jpg 960 × 536              123 599 octets

Les dimensions d’origine étaient respectivement 1200 × 896 pour le portrait et
1376 × 768 pour les trois photos de projets. Les attributs width/height des pages
correspondent aux versions optimisées. Les images sous la ligne de flottaison sont lazy ;
le portrait principal utilise fetchpriority="high".

OUVERTURE ET PUBLICATION LOCALE
-------------------------------
Option simple : ouvrir site/index.html dans un navigateur.

Pour tester comme un site en ligne depuis ce dossier :
  python3 -m http.server 8000 --directory site
puis ouvrir http://localhost:8000/.

Pour une publication GitHub Pages optionnelle, publier le contenu de site/ avec ses
chemins relatifs. Pour consulter les maquettes, conserver le dossier complet et ouvrir,
par exemple, wireframe/exports_stitch/screens/accueil-desktop/Accueil_v2___Desktop__1200px_.html.

RAPPORT QUALITÉ
===============
1) STRUCTURE SÉMANTIQUE
   header, nav, main, section et footer sont utilisés ; chaque page a un lien d’évitement
   vers #contenu sur le site principal et un H1 sur les douze documents HTML.

2) HIÉRARCHIE ET navigation
   Les titres H1/H2/H3 sont hiérarchisés. Les liens entre pages, les ancres, les ressources
   CSS/JS/JPG et les références ARIA ont été contrôlés statiquement.

3) IMAGES ET ALTERNATIVES
   Les 24 images des douze documents ont un alt non vide et des dimensions. Les alternatives
   décrivent les photographies sans présenter les photos comme des captures de projets.

4) FORMULAIRES ET FEEDBACK
   Les champs requis ont des labels for/id et aria-describedby. Les erreurs sont textuelles,
   les champs invalides reçoivent aria-invalid et le focus est déplacé vers le premier champ
   invalide. Une confirmation et une réinitialisation sont affichées après validation.

5) CLAVIER, FOCUS ET CONTRASTE
   Les styles :focus-visible, les boutons d’au moins 44 px et les libellés ARIA sont conservés.
   La palette du site utilise un texte principal #17232d, un texte secondaire #52616b et des
   boutons blancs sur vert foncé ; les maquettes conservent leurs contrastes noir/blanc.

6) RESPONSIVE
   Le site utilise Flexbox/Grid et des media queries à 900 px, 768 px et 480 px. Les maquettes
   ont des largeurs cibles de 1200 px et 390 px, avec des grilles empilées sur mobile.

7) PERFORMANCE
   Une seule feuille CSS et un script defer pour le site ; aucune police, bibliothèque ou
   image distante. Les quatre JPG sont optimisés et les anciennes illustrations SVG du site
   ont été retirées. Les ressources des maquettes sont locales.

8) ROBUSTESSE JavaScript
   site/js/app.js et wireframes.js passent node --check. Les interactions sont couvertes par
   46 contrôles DOM jsdom : menu, Échap/focus, filtres, erreurs, e-mail, confirmation,
   réinitialisation et retour en haut.

9) ÉCO-CONCEPTION ET MOTION
   Les ressources sont locales, les images sont compressées et prefers-reduced-motion est
   respecté par le site principal. Aucun envoi de formulaire n’est effectué.

CONTRÔLES TECHNIQUES EFFECTUÉS
------------------------------
- 12 documents HTML analysés : 4 pages du site + 8 exports v2.
- 24 images avec dimensions et alternatives ; 6 formulaires présents.
- Audit statique : liens, ressources, ancres, IDs, labels, ARIA, H1 et alt sans erreur.
- 46 contrôles DOM jsdom réussis sur le site et les huit exports.
- Syntaxe Node validée pour les deux scripts JavaScript ; git diff --check sans erreur.
- 12 ressources du site et 14 pages/ressources des maquettes testées en HTTP 200.
- jsdom ne valide pas le rendu visuel réel : un contrôle dans un navigateur aux largeurs
  360 px, 768 px et desktop reste recommandé avant la remise.

PERSONNALISATION AVANT REMISE
-----------------------------
Les projets sont des démonstrations fictives. Vérifier le nom, l’adresse e-mail et les photos
avant publication. Le formulaire est front-end uniquement : pour recevoir réellement les
messages, il faudra le connecter à un service d’e-mail ou à un backend.

Le fichier SOGBOSSI_Wilson_ProjetFinal_Semaine6.zip à la racine du dépôt contient ce dossier
complet, y compris ce README. Le fichier zip.zip reste la source fournie et n’est pas confondu
avec ce livrable final.

CONCEPTION FIGMA
----------------
Le travail sur le fichier Figma « Portfolio — Wilson Bienvenu SOGBOSSI » était déclaré terminé
par l’utilisateur dans la version précédente. Lien conservé pour référence :
https://www.figma.com/design/m2X0rb8Bhk85rOidbM8l2y/Portfolio-%E2%80%94-Wilson-Bienvenu-SOGBOSSI?node-id=1-2&t=UfON9kHw2XW9VKB9-1
Le prototype HTML local reste distinct du fichier Figma ; son contenu Figma n’a pas été modifié.
