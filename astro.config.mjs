import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sthefanymartinez.com',
  // El servidor sirve /ruta/ y responde 301 a /ruta. Fijarlo evita que cada
  // enlace interno pague un redirect y que el sitemap contradiga al canonical.
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ lastmod: new Date() })],
  vite: {
    plugins: [tailwindcss()],
  },
});
