# Site de Laura Hebrant

Astro (même stack que le site d'Alizée), CSS maison, déployé sur GitHub Pages
via `.github/workflows/deploy.yml` → https://hebrantlaura-star.github.io/LauraHebrant/

- Tout le texte : `src/data/content.ts` (repères « À COMPLÉTER » / « À METTRE À JOUR »)
- Photos : `public/photos/`
- Couleurs et typo : `src/styles/global.css`

```sh
npm install
npm run dev        # http://localhost:4321/LauraHebrant/
npm run build
npm test           # tests responsive mobile (Playwright)
```
