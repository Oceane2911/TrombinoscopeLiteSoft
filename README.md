# Trombinoscope LiteSoft

Page web statique présentant l'équipe LiteSoft sous forme de cartes interactives.
Chaque carte affiche le nom, le rôle et la photo d'un membre, avec une description qui se révèle au survol (ou au tap sur mobile).

## Stack

- HTML5 sémantique
- SCSS (Sass) compilé en CSS, architecture mobile-first avec abstract/mixins/variables
- JavaScript vanilla (ES2017+), génération dynamique des cartes depuis un fichier JSON

## Structure du projet

```
Trombinoscope/
├── index.html
├── package.json
├── assets/
│   ├── css/
│   │   └── script.css           # généré par Sass — ne pas éditer à la main
│   ├── data/
│   │   └── members.json         # données de l'équipe
│   ├── img/                     # logos, photos des membres, fond, mascotte
│   ├── js/
│   │   └── script.js
│   └── scss/
│       ├── script.scss
│       └── abstract/
│           ├── _index.scss
│           ├── _mixins.scss
│           └── _variables.scss
└── README.md
```

## Installation

```bash
npm install
```

## Lancement en local

Le projet utilise `fetch()` pour charger `members.json` : ouvrir `index.html` directement via `file://` ne fonctionnera **pas** (CORS). Il faut servir les fichiers via HTTP.

**1. Compiler le SCSS** (en watch, à laisser tourner) :

```bash
npm run build
```

**2. Dans un autre terminal, démarrer un serveur HTTP local** :

```bash
npx http-server -p 8080
# puis ouvrir http://localhost:8080
```

> Astuce : si tu utilises VSCode, l'extension **Live Server** fait l'affaire en un clic.

## Ajouter un membre

1. Ajoute la photo dans `assets/img/` au format PNG, nommée d'après le prénom **en minuscules sans accents** (ex. `gael.png`, `franck.png`).
2. Ajoute une entrée dans [assets/data/members.json](assets/data/members.json) :

```json
{
  "name": "Prénom",
  "role": "Rôle dans l'équipe",
  "description": "Une phrase qui décrit la personne."
}
```

Si la photo manque, l'avatar affiche automatiquement l'initiale du prénom dans un cercle coloré.

## Personnalisation des couleurs

Les couleurs des cartes sont attribuées en rotation déterministe depuis [assets/js/script.js](assets/js/script.js#L1-L6) (`colorPairs`).
Les variables globales (palette, tailles, breakpoints) vivent dans [assets/scss/abstract/_variables.scss](assets/scss/abstract/_variables.scss).
