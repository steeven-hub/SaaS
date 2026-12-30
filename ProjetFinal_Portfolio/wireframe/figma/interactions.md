# Prototype — interactions

Le fichier `prototype.html` est une maquette interactive locale et autonome. Il ne contient
aucune ressource externe et implémente **6 interactions**. Son JavaScript est intentionnel ;
les huit exports HTML de `../exports_stitch/` utilisent leur propre script local pour le menu
mobile et la validation des formulaires de démonstration.

| # | Interaction | État de départ | État après action | Preuve dans le prototype |
| --- | --- | --- | --- | --- |
| 1 | Menu mobile | Bouton `Menu`, `aria-expanded="false"` | Menu déployé, bouton à `true`, libellé « Fermer le menu » | Bouton + navigation `#proto-nav` |
| 2 | Navigation par ancres | Menu et CTA vers les sections | Défilement vers `#apropos`, `#competences`, `#projets`, `#contact` | Liens `href="#..."` |
| 3 | Filtres des projets | Trois cartes visibles | Filtres Tous, HTML & CSS, JavaScript ou Wireframe + compteur | Boutons `data-filter` et catégories multiples `data-category` |
| 4 | Erreurs du formulaire | Champs vides ou invalides | Messages sous chaque champ + focus sur le premier champ invalide | `data-proto-error` |
| 5 | Confirmation de contact | Formulaire valide | « Merci ! Votre message est validé. Cette démo n’envoie aucun e-mail. » | `data-proto-status` |
| 6 | Retour en haut | Bouton masqué en haut de page | Bouton visible après défilement | Bouton `data-top` |

## Contenu et validation harmonisés

Le prototype reprend le contenu du site final : hero « Des sites web clairs, utiles et
accessibles. », sections « Apprendre, construire, améliorer. », « Les outils de mon quotidien »
et « Des idées devenues interfaces ». Les trois cartes sont Boulangerie, Liste de tâches et
Association, avec les descriptions de l’Accueil du site final. Les compétences comprennent
aussi Accessibilité & Éco-conception. Les emplacements photos restent des illustrations
low-fidelity et ne sont pas présentés comme des captures d’interface.

Le formulaire utilise les mêmes règles que la démo du site final : nom de 2 caractères
minimum, adresse e-mail valide et message de 20 caractères minimum. Les labels indiquent
les champs obligatoires et chaque message d’erreur est associé au champ par
`aria-describedby`. Le formulaire est une démonstration front-end : aucune donnée n’est
transmise à un serveur.

## Navigation entre les pages du site final

Le site HTML Final contient quatre pages reliées par le menu : `index.html`, `about.html`,
`projects.html` et `contact.html`. Cette navigation appartient au site final ; elle ne fait
pas partie des 6 interactions du prototype local.

## Fichier Figma

Le travail sur le fichier Figma « Portfolio — Wilson Bienvenu SOGBOSSI » est déclaré terminé
par l’utilisateur. Lien fourni :

https://www.figma.com/design/m2X0rb8Bhk85rOidbM8l2y/Portfolio-%E2%80%94-Wilson-Bienvenu-SOGBOSSI?node-id=1-2&t=UfON9kHw2XW9VKB9-1

Le tableau ci-dessus documente les 6 interactions du prototype HTML local, qui reste distinct
du fichier Figma. Le contenu de Figma n’a pas été vérifié ou modifié par l’agent.
