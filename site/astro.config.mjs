import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://samuelpadua.com.br',
  integrations: [sitemap({ filter: (p) => !p.includes('/capas/') })],
});
