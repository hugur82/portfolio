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
