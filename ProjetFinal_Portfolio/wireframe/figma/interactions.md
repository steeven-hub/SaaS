# Prototype — interactions à recréer dans Figma

Le fichier `prototype.html` est une maquette interactive locale et autonome. Il ne contient aucune ressource externe et implémente **6 interactions**.

| # | Interaction | État de départ | État après action | Preuve dans le prototype |
| --- | --- | --- | --- | --- |
| 1 | Menu mobile | Bouton `Menu`, `aria-expanded="false"` | Menu déployé, bouton à `true` | Bouton + navigation `#proto-nav` |
| 2 | Navigation par ancres | Menu et CTA vers les sections | Défilement vers `#apropos`, `#competences`, `#projets`, `#contact` | Liens `href="#..."` |
| 3 | Filtres des projets | Trois cartes visibles | Une ou plusieurs cartes filtrées + compteur | Boutons `data-filter` |
| 4 | Erreurs du formulaire | Champs vides ou e-mail invalide | Messages d’erreur sous chaque champ + focus sur le premier champ | `data-proto-error` |
| 5 | Confirmation de contact | Formulaire valide | Message « Confirmation : message validé (démo) » | `data-proto-status` |
| 6 | Retour en haut | Bouton masqué en haut de page | Bouton visible après défilement | Bouton `data-top` |

## Navigation entre les pages du site final

Le site HTML Final contient quatre pages reliées par le menu : `index.html`, `about.html`,
`projects.html` et `contact.html`. Cette navigation entre les pages doit également être recréée
dans Figma avec les frames correspondantes ; elle ne fait pas partie des 6 interactions du
prototype local.

## Fichier Figma

Le fichier Figma « Portfolio — Wilson Bienvenu SOGBOSSI » a été finalisé manuellement.
Lien fourni :

https://www.figma.com/design/m2X0rb8Bhk85rOidbM8l2y/Portfolio-%E2%80%94-Wilson-Bienvenu-SOGBOSSI?node-id=1-2&t=UfON9kHw2XW9VKB9-1

Les interactions à recréer dans ce fichier sont celles du tableau ci-dessus. Le prototype
HTML local reste distinct du fichier Figma.
