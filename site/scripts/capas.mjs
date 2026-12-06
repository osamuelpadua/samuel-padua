// Gera as imagens de compartilhamento (og:image), 1200×630: a padrão do site (public/og/site.png) e a de cada post
// (public/og/blog/<slug>.png). Gera também os ícones em PNG a partir do favicon.svg.
// Uso, com o preview no ar (npm run build && npm run preview):
//   node scripts/capas.mjs [slug ...]     sem argumentos gera de todos os posts
import { chromium } from 'playwright';
import { readdir, mkdir, readFile } from 'node:fs/promises';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const slugs = process.argv.slice(2).length
  ? process.argv.slice(2)
  : (await readdir('src/content/posts', { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);

await mkdir('public/og/blog', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(`${BASE}/capas/site`);
await page.evaluate(() => document.fonts.ready);
await page.waitForLoadState('networkidle');
await page.screenshot({ path: 'public/og/site.png' });
console.log('ok: public/og/site.png');

// Ícones: o favicon.svg já tem o fundo escuro arredondado; nos PNGs o fundo preenche o quadrado inteiro
// (o iOS e o Android arredondam por conta própria).
const svg = await readFile('public/favicon.svg', 'utf8');
for (const [nome, lado] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  const icone = await browser.newPage({ viewport: { width: lado, height: lado } });
  const html = svg.replace(/<rect[^>]*\/>/, '').replace('<svg', `<svg style="width:${lado}px;height:${lado}px;display:block"`);
  await icone.setContent(`<body style="margin:0;background:#0B0B0F">${html}</body>`);
  await icone.screenshot({ path: `public/${nome}`, omitBackground: false });
  await icone.close();
  console.log(`ok: public/${nome}`);
}

for (const slug of slugs) {
  const resp = await page.goto(`${BASE}/capas/${slug}`);
  if (!resp?.ok()) { console.error(`falhou: ${slug} (${resp?.status()})`); process.exitCode = 1; continue; }
  await page.evaluate(() => document.fonts.ready);
  // espera a imagem da capa terminar de carregar antes de fotografar
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));
  await page.screenshot({ path: `public/og/blog/${slug}.png` });
  console.log(`ok: public/og/blog/${slug}.png`);
}
await browser.close();
