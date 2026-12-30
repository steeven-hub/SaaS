PROJET FINAL — PORTFOLIO PERSONNEL
Cours Développement Web · Niveau débutant · Semaine 6
======================================================================

OBJECTIF
--------
Réaliser un mini-site portfolio responsive en HTML sémantique, CSS3 et JavaScript,
avec une conception low-fidelity, des interactions et une démarche qualité documentée.

Ce dossier suit l’arborescence demandée par l’énoncé. Le nom et l’adresse e-mail ont été
personnalisés avec les informations de Wilson Bienvenu SOGBOSSI. Les trois projets restent
des contenus de démonstration à remplacer par vos vraies réalisations avant la remise.

CONTENU DU DOSSIER
------------------
ProjetFinal_Portfolio/
  wireframe/
    prompts/
      prompt_v1.txt                 Prompt initial de wireframe
      prompt_v2.txt                 Prompt amélioré (sobriété + accessibilité)
    exports_stitch/
      wireframe-desktop.svg         Wireframe low-fidelity desktop
      wireframe-mobile.svg          Wireframe low-fidelity mobile
      screens/                      8 exports HTML Stitch v2 desktop + mobile
      README.txt                    Description des exports et corrections
    figma/
      prototype.html                Prototype interactif local autonome
      interactions.md               6 interactions + navigation et instructions Figma
      README.md                     Guide du dossier de conception
  site/
    index.html                      Accueil + toutes les sections obligatoires
    projects.html                   Page Projets avec filtres
    about.html                      Page À propos + compétences
    contact.html                    Page Contact + formulaire
    css/style.css                   Unique feuille de style Flex/Grid
    js/app.js                       Interactions et validation, chargé avec defer
    assets/
      favicon.svg                   Icône locale légère
      images/
        hero-workspace.svg          Illustration de présentation
        projet-atlas.svg            Illustration projet 1
        projet-nova.svg             Illustration projet 2
        projet-eco.svg              Illustration projet 3
  README.txt                        Ce guide et le rapport qualité

LES 4 PAGES ET LES SECTIONS
---------------------------
- index.html : Hero/Présentation, À propos, Compétences, Projets et Contact.
- projects.html : présentation, filtres, trois projets et lien vers le profil.
- about.html : présentation, approche, compétences et appel au contact.
- contact.html : présentation, coordonnées et formulaire validé en JavaScript.

La navigation principale est présente sur les quatre pages. Sur l’accueil, les CTA
« Voir mes projets » et « Me contacter » utilisent des ancres (#projets et #contact).
Le formulaire est front-end uniquement : il affiche des erreurs et une confirmation,
mais n’envoie aucune donnée à un serveur.

OUVERTURE ET PUBLICATION LOCALE
-------------------------------
Option simple : ouvrir site/index.html dans un navigateur.

Pour tester comme un site en ligne depuis ce dossier :
  python3 -m http.server 8000 --directory site
puis ouvrir http://localhost:8000/.

Pour une publication GitHub Pages optionnelle, publiez le contenu du dossier site/
et conserver les chemins relatifs entre les pages, le CSS, le JS et les assets.

PERSONNALISATION AVANT REMISE
-----------------------------
Le nom « Wilson Bienvenu SOGBOSSI », le monogramme « WBS » et l’adresse e-mail ont déjà
été intégrés dans les quatre pages HTML.
1. Remplacer les trois projets de démonstration par 2 à 4 vrais projets.
2. Remplacer les illustrations par vos propres images légères si souhaité, en gardant
   des dimensions adaptées, un attribut alt pertinent et des formats compressés.
3. Le ZIP est nommé SOGBOSSI_Wilson_ProjetFinal_Semaine6.zip ; conservez ce format pour la remise.

CONCEPTION : WIREFRAME ET PROTOTYPE
-----------------------------------
Les prompts v1 et v2 sont archivés dans wireframe/prompts/. Les huit exports HTML Stitch v2
sont archivés dans wireframe/exports_stitch/screens/ : Accueil, Projets, À propos et Contact,
en desktop 1200 px et mobile 390 px. Les SVG low-fidelity complètent ces références avec
la structure des sections, la hiérarchie H1/H2/H3, la navigation et les CTA.

Le prototype local wireframe/figma/prototype.html contient 6 interactions :
menu mobile, ancres, filtres de projets, erreurs de formulaire, confirmation
et retour en haut. La navigation entre les 4 pages est implémentée dans le site final.
Le tableau détaillé se trouve dans wireframe/figma/interactions.md.

PROTOTYPE FIGMA : le fichier « Portfolio — Wilson Bienvenu SOGBOSSI » a été finalisé
manuellement. Lien fourni :
https://www.figma.com/design/m2X0rb8Bhk85rOidbM8l2y/Portfolio-%E2%80%94-Wilson-Bienvenu-SOGBOSSI?node-id=1-2&t=UfON9kHw2XW9VKB9-1

Le prototype HTML local reste distinct du fichier Figma.

======================================================================
QUALITÉ — RÉSUMÉ
======================================================================
Méthode : après la première version fonctionnelle, un audit a été réalisé sur la
structure, l’accessibilité, les performances, le formulaire et les ressources. Les
corrections sont appliquées dans les fichiers du site. Les preuves sont les fichiers
indiqués ci-dessous et les résultats de contrôle consignés à la fin de ce document.

1) ACCESSIBILITÉ — STRUCTURE SÉMANTIQUE
- Problème détecté : des blocs génériques peuvent rendre la structure peu compréhensible
  aux technologies d’assistance.
- Correction : utilisation de header, nav, main, section et footer, avec un lien
  d’évitement « Aller au contenu principal ».
- Résultat final : chaque page possède une structure sémantique explicite.
- Preuve : site/index.html, site/about.html, site/projects.html, site/contact.html.

2) ACCESSIBILITÉ — HIÉRARCHIE DES TITRES
- Problème détecté : plusieurs titres de même niveau peuvent brouiller la hiérarchie.
- Correction : un seul H1 par page, puis des H2 pour les sections et des H3 pour les
  cartes ou sous-sections.
- Résultat final : hiérarchie vérifiée sur les quatre pages.
- Preuve : attributs aria-labelledby et balises H1/H2/H3 dans les pages HTML.

3) ACCESSIBILITÉ — IMAGES
- Problème détecté : une image sans alternative est inutilisable pour un lecteur d’écran.
- Correction : attribut alt descriptif sur toutes les illustrations de contenu ; les
  dimensions width/height sont renseignées pour limiter les déplacements de mise en page.
- Résultat final : aucune illustration de contenu sans alt.
- Preuve : images dans site/index.html et site/projects.html.

4) ACCESSIBILITÉ — FORMULAIRE
- Problème détecté : des champs sans label ou sans message d’erreur sont difficiles à
  comprendre et à corriger.
- Correction : label for/id associé à chaque champ, indications aria-describedby,
  messages d’erreur texte et attribution de l’attribut aria-invalid.
- Résultat final : les champs requis et les erreurs sont compréhensibles.
- Preuve : formulaires de site/index.html et site/contact.html ; js/app.js.

5) NAVIGATION CLAVIER ET FOCUS
- Problème détecté : sans style de focus ou lien d’évitement, la navigation clavier est
  difficile à suivre.
- Correction : style :focus-visible, lien d’évitement, bouton menu avec aria-expanded,
  fermeture avec Échap et retour du focus au bouton.
- Résultat final : tous les liens et boutons restent accessibles au clavier.
- Preuve : css/style.css et js/app.js.

6) CONTRASTE ET LISIBILITÉ
- Problème détecté : un texte gris trop clair sur fond clair réduit la lisibilité.
- Correction : palette sobre avec texte principal #17232d, texte secondaire #52616b,
  boutons avec texte blanc sur vert foncé et corps de texte de 16 px.
- Mesures WCAG calculées : texte principal/fond 14,97:1, texte secondaire/fond 6,00:1,
  bouton blanc/vert 6,43:1 (seuil AA pour texte normal : 4,5:1).
- Résultat final : contrastes renforcés et texte de lecture confortable.
- Preuve : variables de couleurs dans site/css/style.css.

7) RESPONSIVE — BREAKPOINTS
- Problème détecté : une grille desktop peut être illisible sur un écran étroit.
- Correction : Grid/Flex, breakpoints à 900 px, 768 px et 480 px, menu mobile et cartes
  empilées ; points de contrôle 360×640, 768×1024 et desktop.
- Résultat final : mise en page adaptative sans défilement horizontal prévu.
- Preuve : media queries dans site/css/style.css.

8) PERFORMANCE — IMAGES ET MÉDIAS
- Problème détecté : de grandes images ou des photos lourdes augmentent le poids et le
  nombre de ressources.
- Correction : illustrations SVG locales de 1 à 2 Ko, dimensions adaptées, loading="lazy"
  pour les images sous la ligne de flottaison et decoding="async".
- Résultat final : aucune image bitmap ou média distant ; images légères et réutilisables.
- Preuve : dossier site/assets/images/ et attributs des balises img.

9) PERFORMANCE — CSS, JS ET CHARGEMENT
- Problème détecté : plusieurs fichiers de style, des dépendances ou un script bloquant
  peuvent augmenter les requêtes et retarder le rendu.
- Correction : une seule feuille css/style.css, un seul script js/app.js avec defer,
  aucune police ou bibliothèque externe, fonctions JavaScript organisées.
- Résultat final : ressources locales limitées et rendu non bloqué par le script.
- Preuve : en-têtes des pages HTML et fichiers css/js.

10) ROBUSTESSE — VALIDATION ET FEEDBACK
- Problème détecté : des champs vides ou un e-mail incorrect peuvent passer inaperçus.
- Correction : validation des champs requis, longueur minimale, expression régulière
  d’e-mail, focus sur le premier champ invalide et message de succès après validation.
- Résultat final : cas invalides gérés avec feedback utilisateur et confirmation.
- Preuve : 19 contrôles DOM automatisés réussis, dont 16 sur les pages principales.

11) ROBUSTESSE — LIENS ET CONSOLE
- Problème détecté : un lien cassé ou une exception JavaScript dégrade l’expérience.
- Correction : contrôle des fichiers et ancres locaux, syntaxe JavaScript vérifiée avec
  Node, et absence d’appel réseau dans le formulaire de démonstration.
- Résultat final : toutes les ressources testées répondent en HTTP 200 ; aucune erreur
  JavaScript détectée pendant les tests DOM.
- Preuve : rapport de contrôle ci-dessous.

12) ÉCOCONCEPTION ET MOTION
- Problème détecté : les polices distantes, animations et effets coûteux augmentent la
  consommation et peuvent gêner certaines personnes.
- Correction : système de polices local, une palette, des SVG légers et respect de
  prefers-reduced-motion.
- Résultat final : expérience claire avec moins de ressources et animations réduites.
- Preuve : site/css/style.css et absence d’URL externe dans les ressources.

MESURES DE PERFORMANCE (FICHIERS LIVRÉS)
----------------------------------------
Mesure indicative par les fichiers, hors en-têtes HTTP. Les images lazy de l’accueil sont
incluses pour mesurer le chargement complet de la page.
- index.html   : 8 ressources locales, 34 418 octets, soit environ 33,6 Ko.
- projects.html: 7 ressources locales, 28 499 octets, soit environ 27,8 Ko.
- about.html   : 4 ressources locales, 24 123 octets, soit environ 23,6 Ko.
- contact.html : 4 ressources locales, 23 693 octets, soit environ 23,1 Ko.
- Aucune requête vers une police, une bibliothèque ou une image externe.
Pour une mesure DevTools exacte, ouvrir Network, recharger avec cache désactivé et
comparer le transfert compressé par le serveur de publication.

CONTRÔLES TECHNIQUES EFFECTUÉS
------------------------------
- 4 pages HTML analysées : un H1 par page et balises sémantiques présentes.
- 5 documents HTML (4 pages + prototype) validés avec html-validate, sans erreur.
- Liens de fichiers et références d’ID vérifiés ; toutes les ressources locales existent.
- 7 fichiers SVG analysés comme XML valides.
- Syntaxe de site/js/app.js et du prototype validée avec Node.
- 19 contrôles DOM réussis : 16 sur les pages principales et 3 sur le prototype,
  couvrant menu, Échap, filtres, erreurs, e-mail, confirmation, réinitialisation,
  retour haut et année dynamique.
- 12 ressources du site testées via le serveur local : toutes répondent HTTP 200.
- Les tests responsives sont prévus aux largeurs 360, 768 et desktop dans les media queries ;
  un contrôle visuel dans deux navigateurs reste recommandé avant la remise.

CHECKLIST FINALE D’AUTO-CONTRÔLE
--------------------------------
[x] Wireframe desktop + mobile, 8 exports Stitch v2 et prompts v1/v2 sauvegardés.
[x] Prototype local avec 6 interactions documentées + navigation entre 4 pages.
[x] Fichier Figma finalisé et lien ajouté (lien fourni).
[x] HTML sémantique + navigation cohérente sur les 4 pages.
[x] CSS Flex/Grid + 3 breakpoints.
[x] JS : validation du formulaire + feedback utilisateur.
[x] Qualité : 12 améliorations documentées avec problème, correction et résultat.
[x] Aucune erreur JavaScript détectée dans les tests DOM ; ressources testées HTTP 200.
[x] ZIP propre + README.txt avec instructions et rapport qualité.
[x] Nom et e-mail personnalisés avec les informations de Wilson Bienvenu SOGBOSSI.
[ ] Remplacer les trois projets de démonstration par vos vraies réalisations.
[ ] Faire un dernier contrôle visuel dans deux navigateurs et dans DevTools.

POUR LA REMISE
--------------
Le ZIP SOGBOSSI_Wilson_ProjetFinal_Semaine6.zip est fourni à la racine du dépôt et contient
ce dossier complet. Avant de le remettre, remplacez les projets de démonstration par vos
vraies réalisations. Le lien du fichier Figma est consigné dans la section « CONCEPTION ».
