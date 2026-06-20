import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// NOTA: el dominio definitivo está pendiente (Paso 8 del plan).
// Cuando se defina, reemplazar aquí y en src/data/site.ts.
export default defineConfig({
  site: 'https://www.sthefanymartinez.co',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
