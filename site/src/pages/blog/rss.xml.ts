// Feed RSS do blog: leitores de feed, agregadores e buscadores descobrem os posts novos por aqui.
import type { APIRoute } from 'astro';
import { getPosts } from '../../lib/colecao';
import { SITE } from '../../data/site';
import { url } from '../../lib/seo';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const itens = posts.map((p) => {
    const link = url(`/blog/${p.id}`);
    return `    <item>
      <title>${esc(p.titulo)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${esc(p.descricao)}</description>
      <pubDate>${p.data.toUTCString()}</pubDate>
      <dc:creator>${esc(SITE.nome)}</dc:creator>
      <category>${esc(p.palavraChave)}</category>
    </item>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Blog — ${esc(SITE.nome)}</title>
    <link>${url('/blog')}</link>
    <atom:link href="${url('/blog/rss.xml')}" rel="self" type="application/rss+xml" />
    <description>Sites, SEO para Google e para IA, marca, segurança e IA no trabalho de design, por ${esc(SITE.nome)}.</description>
    <language>pt-BR</language>
    <lastBuildDate>${(posts[0]?.data ?? new Date()).toUTCString()}</lastBuildDate>
${itens}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
