# Portfolio Dark Ruby

Portfolio one-page React + TypeScript + Vite, bilingue FR/EN.

## Démarrer en local

```bash
npm install
npm run dev
```

Vite affiche ensuite l'adresse locale (généralement http://localhost:5173).

## Générer la version de production

```bash
npm run build
npm run preview
```

Le site compilé est généré dans `dist/`.

## Personnaliser les liens des projets

Ouvrir `src/data/projects.ts` et remplacer les URL de démonstration par tes vrais dépôts GitHub ou tes sites publiés.

Les URL provisoires utilisent `https://github.com/TON-PSEUDO/...` : elles sont volontairement faciles à repérer et ne correspondent pas à de vrais dépôts.

## Personnaliser les coordonnées

Ouvrir `src/data/site.ts` et remplacer l'adresse e-mail et les liens LinkedIn / GitHub.

Le formulaire de contact utilise `mailto:` : il ouvre le logiciel de messagerie du visiteur. Pour un formulaire avec envoi direct, il faudra connecter un service ou créer une API.

## Ajouter ton CV

Déposer ton CV PDF dans `public/cv/` sous le nom `cv.pdf`. Le bouton de téléchargement est déjà prévu.

## Déploiement

Après `npm run build`, publier le contenu du dossier `dist/` sur le VPS et le servir avec Nginx.

## Version 6 changes

- The skills section is grouped into Backend, Frontend, Database, and Tools & Infrastructure.
- Project cards now use scroll-linked opacity, position, and scale transitions.
- The technical journey is a scroll-driven, reversible timeline with a bronze metallic sphere treatment, a growing vertical line, and progressive character reveal/erase.
- `blender/create_journey_spheres.py` is the Blender 4.x source for exporting the three bronze timeline spheres to `public/journey-spheres.glb`. The current page includes a CSS metallic sphere fallback.

To export the optional GLB, run the Blender command documented in `blender/README.md`.


## Timeline FIFO scroll behavior

The three journey cards use staggered, overlapping scroll windows. Each card types in on entry, remains fully readable while later cards appear, then erases only during its own exit phase. The overlap allows all three cards to be fully visible together. Scrolling upward reverses the same progress naturally.


## Timeline FIFO exit-order correction

The journey cards keep their independent, overlapping FIFO scroll windows. Each card now enters in date → title → description order, stays fully visible during the overlap, and exits in date → title → description → bronze sphere order. During text exit, characters are removed from the beginning of each string (left to right), leaving the final characters visible until last. Scrolling upward reverses the same progress naturally.
