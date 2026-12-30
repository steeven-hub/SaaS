EXPORTS STITCH V2 / WIREFRAME — VERSION HARMONISÉE

Les huit fichiers HTML du dossier screens/ sont les copies harmonisées des exports V2
récupérés du projet Stitch « Portfolio Low-Fidelity Wireframe » :

  screens/accueil-desktop/AccueilDesktop-copy-b372d9.html       Accueil v2 — desktop 1200 px
  screens/accueil-mobile/AccueilMobile-copy-223a66.html         Accueil v2 — mobile 390 px
  screens/projets-desktop/ProjetsDesktop-copy-9b5610.html       Projets v2 — desktop 1200 px
  screens/projets-mobile/ProjetsMobile-copy-4c3e5d.html         Projets v2 — mobile 390 px
  screens/a-propos-desktop/AProposDesktop-copy-80ab4f.html      À propos v2 — desktop 1200 px
  screens/a-propos-mobile/AProposMobile-copy-81da93.html        À propos v2 — mobile 390 px
  screens/contact-desktop/ContactDesktop-copy-7132a6.html       Contact v2 — desktop 1200 px
  screens/contact-mobile/ContactMobile-copy-728464.html         Contact v2 — mobile 390 px

Les noms de fichiers `-copy-…` sont conservés pour correspondre aux liens internes des exports
Stitch. Les pages sont autonomes : CSS intégré, aucun script et aucune ressource externe.
Chaque page contient un seul H1, puis des H2 et H3 dans l’ordre.

CORRECTIONS D’HARMONISATION APPLIQUÉES
--------------------------------------
- Le texte CSS des huit exports est porté à au moins 16 px, comme le demande le prompt v2.
- Les trois projets sont identiques dans les wireframes : Site vitrine — Boulangerie,
  Liste de tâches interactive et Page d’accueil — Association.
- La section « Compétences mobilisées » est présente aussi dans Projets mobile.
- Les cartes de l’Accueil portent les identifiants projet-1 à projet-3 (desktop) et p1 à p3
  (mobile). Les liens entre Accueil et Projets pointent vers ces cartes, sans lien vers soi-même.
- Les CTA « Voir mes projets » et « Me contacter » de l’Accueil utilisent les ancres locales
  #projets/#contact (desktop) et #projets-m/#contact-m (mobile).
- Les formulaires ont des labels associés, des champs requis, des longueurs minimales,
  autocomplete/inputmode et aria-describedby. Les exemples d’e-mail utilisent nom@exemple.com.
- Le bouton « Envoyer le message » est un aperçu désactivé (`type="submit" disabled`), sans
  action de soumission. Les erreurs et confirmations sont des aperçus : aucun e-mail ni donnée
  n’est transmis.
- Les coordonnées Contact reprennent Cotonou, Bénin et l’adresse personnalisée du site.

LIMITES ET UTILISATION
----------------------
Les exports sont des maquettes statiques : leurs liens et ancres sont fonctionnels, mais leurs
formulaires et leur bouton Menu illustrent les états sans JavaScript. Les six interactions
fonctionnelles du prototype local sont documentées dans ../figma/interactions.md. Le site final
conserve ses propres interactions et n’a pas été réécrit pendant cette harmonisation.

Les fichiers wireframe-desktop.svg et wireframe-mobile.svg sont des archives low-fidelity v1.
Ils ne sont pas la référence v2 ; les huit pages HTML ci-dessus sont la référence harmonisée.

Pour consulter les écrans, ouvrir par exemple :
  screens/accueil-desktop/AccueilDesktop-copy-b372d9.html
  screens/accueil-mobile/AccueilMobile-copy-223a66.html

Les prompts v1 et v2 se trouvent dans ../prompts/. Les pages HTML Stitch v2 peuvent servir de
référence pour le prototype et le site final.
