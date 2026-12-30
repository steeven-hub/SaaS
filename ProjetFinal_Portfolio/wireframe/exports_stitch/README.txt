EXPORTS STITCH V2 / WIREFRAME — VERSION INTÉGRÉE
================================================

Source
------
Les huit pages sont les exports v2 desktop/mobile fournis avec le portfolio, harmonisés
pour former un ensemble navigable. Les noms des fichiers joints sont conservés :

  screens/accueil-desktop/Accueil_v2___Desktop__1200px_.html       Accueil — desktop 1200 px
  screens/accueil-mobile/Accueil_v2___Mobile__390px_.html          Accueil — mobile 390 px
  screens/projets-desktop/Projets_v2___Desktop__1200px_.html       Projets — desktop 1200 px
  screens/projets-mobile/Projets_v2___Mobile__390px_.html          Projets — mobile 390 px
  screens/a-propos-desktop/__propos_v2___Desktop__1200px_.html     À propos — desktop 1200 px
  screens/a-propos-mobile/__propos_v2___Mobile__390px_.html        À propos — mobile 390 px
  screens/contact-desktop/Contact_v2___Desktop__1200px_.html       Contact — desktop 1200 px
  screens/contact-mobile/Contact_v2___Mobile__390px_.html          Contact — mobile 390 px

Les anciens liens Stitch relatifs ont été remplacés par des liens entre ces huit pages.
Chaque document contient un seul H1, des titres H2/H3, des labels associés et des références
ARIA vérifiées. Les cartes de projets portent les ancres utilisées par les liens Accueil ↔ Projets.

CSS, JS ET IMAGES
-----------------
- Le CSS de mise en page des maquettes reste intégré dans chaque HTML.
- assets/wireframes.css ajoute les styles communs des images, du menu et des messages.
- assets/wireframes.js gère le menu mobile et la validation locale des formulaires.
- Les seize emplacements d’image des six maquettes concernées utilisent les quatre JPG
  optimisés du dossier ../../site/assets/images/. Les deux maquettes Contact n’ont pas
  d’emplacement image dans la maquette fournie.
- Les alternatives décrivent les photographies, et non de fausses captures d’interface.
- Aucune police, bibliothèque ou ressource distante n’est nécessaire.

Pour conserver les chemins d’image, ouvrir les pages depuis l’arborescence complète
ProjetFinal_Portfolio/ et ne pas déplacer screens/ sans aussi déplacer site/.

INTERACTIONS ET LIMITES
-----------------------
Avec JavaScript : le bouton Menu ouvre/ferme la navigation mobile, Échap la ferme et
redonne le focus au bouton. Les quatre formulaires ( Accueil desktop/mobile et Contact
desktop/mobile ) valident le nom, l’e-mail et le message, affichent les erreurs et une
confirmation, puis réinitialisent le formulaire valide.

Les formulaires sont des démonstrations front-end : aucune donnée n’est transmise. Sans
JavaScript, les boutons d’envoi des maquettes restent désactivés et les messages illustrent
les états ; le site principal dans ../../site/ possède sa propre validation complète.

Les fichiers wireframe-desktop.svg et wireframe-mobile.svg sont des archives low-fidelity v1.
Ils ne sont pas la référence v2 ; les huit pages HTML ci-dessus sont la référence intégrée.

CONTRÔLES
---------
Les liens, ressources, ancres, identifiants, labels, références ARIA, H1 et alternatives sont
contrôlés statiquement. Les interactions sont testées avec jsdom ; le détail et les limites
des tests sont consignés dans ../../README.txt.
