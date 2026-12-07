import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// Data de cada post, para o <lastmod> do sitemap.
const datasDosPosts = Object.fromEntries(
  readdirSync('src/content/posts', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => {
    const fm = readFileSync(`src/content/posts/${d.name}/index.md`, 'utf8').match(/^data:\s*(\S+)/m);
    return [d.name, fm?.[1]];
  }),
);

export default defineConfig({
  // O domínio sem www redireciona para o www (Vercel); tudo aponta para o endereço final.
  site: 'https://www.samuelpadua.com.br',
  // Uma URL por página: sem barra no final (a Vercel redireciona /pagina/ para /pagina).
  trailingSlash: 'never',
  integrations: [sitemap({
    filter: (p) => !p.includes('/capas/') && !p.endsWith('/bio'),
    serialize: (item) => {
      const slug = item.url.match(/\/blog\/([^/]+)$/)?.[1];
      if (slug && datasDosPosts[slug]) item.lastmod = new Date(datasDosPosts[slug]).toISOString();
      return item;
    },
  })],
});
