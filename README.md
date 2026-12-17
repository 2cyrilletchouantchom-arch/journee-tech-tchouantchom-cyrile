# Journées Tech ISTILE : page vitrine (React + Vite)

**Auteur :** NOM Prénom · Niveau 3 · Contrôle continu 1 · ISTILE 2026/2027

## Lancer le projet

```bash
npm install      # installe les dépendances (node_modules)
npm run dev      # serveur de développement : http://localhost:5173
npm run build    # version de production dans dist/
npm run preview  # prévisualise la version de production
```

## Arborescence

```
src/
├── data/activites.js        tableau des 6 activités (annexe)
├── utils/statistiques.js    calculs : filter, reduce, destructuration, gabarits
├── components/              un composant par fichier (PascalCase)
├── App.jsx                  assemble les zones
├── main.jsx                 point d'entrée
└── index.css                CSS mobile d'abord + media query
```

## Arbre des composants

```
App
├── Header
│   └── Menu
├── main
│   ├── Accueil
│   ├── ChiffresCles
│   ├── Programme
│   ├── ActiviteUne
│   ├── Inscription
│   └── InfosPratiques   (composant corrigé, partie D)
└── Footer
```

## Erreurs corrigées (partie D)

| N° | Erreur | Correction |
|----|--------|------------|
| 1 | Nom `infos_pratiques` en minuscule : React le prend pour une balise HTML | Renommé `InfosPratiques` (PascalCase) |
| 2 | Plusieurs éléments racines dans le `return` | Tout est entouré d'une seule balise `<section>` |
| 3 | `class` est un mot réservé de JavaScript | Remplacé par `className` |
| 4 | `<img>` non fermée | Balise autofermante `<img ... />` |
| 5 | `<img>` sans attribut `alt` (accessibilité) | Ajout de `alt="Logo du site"` |
| 6 | `for` est un mot réservé de JavaScript | Remplacé par `htmlFor` |
| 7 | `<input>` non fermée | Balise autofermante `<input ... />` |
| 8 | Composant non exporté | Ajout de `export default InfosPratiques` |
