import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.mode-studio.es',
  integrations: [react(), sitemap()],
  image: {
    domains: ['res.cloudinary.com'],
  },
});
