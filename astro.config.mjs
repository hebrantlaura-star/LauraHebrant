// @ts-check
import { defineConfig } from 'astro/config';

// Le dépôt s'appelle LauraHebrant (pas hebrantlaura-star.github.io) : GitHub
// Pages le sert donc sous /LauraHebrant/. Tous les liens et images passent
// par `url()` (src/lib/url.ts) pour tenir compte de ce préfixe.
export default defineConfig({
  site: 'https://hebrantlaura-star.github.io',
  base: '/LauraHebrant',
});
