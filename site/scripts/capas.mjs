// Gera a imagem de compartilhamento (og:image) de cada post: public/og/blog/<slug>.png, 1200×630.
// Uso, com o preview no ar (npm run build && npm run preview):
//   node scripts/capas.mjs [slug ...]     sem argumentos gera de todos os posts
import { chromium } from 'playwright';
import { readdir, mkdir } from 'node:fs/promises';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const slugs = process.argv.slice(2).length
  ? process.argv.slice(2)
  : (await readdir('src/content/posts', { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);

await mkdir('public/og/blog', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const slug of slugs) {
  const resp = await page.goto(`${BASE}/capas/${slug}`);
  if (!resp?.ok()) { console.error(`falhou: ${slug} (${resp?.status()})`); process.exitCode = 1; continue; }
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/blog/${slug}.png` });
  console.log(`ok: public/og/blog/${slug}.png`);
}
await browser.close();
