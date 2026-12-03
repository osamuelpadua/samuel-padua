// Uso: node scripts/capturar-sites.mjs [slug ...]   (sem argumentos captura todos)
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const ALVOS = {
  'augusto-ribeiro': 'https://www.draugustoribeiro.com.br/',
  'fred-soares': 'https://fredericofisioterapia.com.br/',
  'tatiana-ferreira': 'https://fisiotatianaferreira.com.br/',
  'monique-meirelles': 'https://moniquemeirelles.com.br/',
  'geovane-santiago': 'https://www.clinicanogueirasantiago.com.br/',
  'leavory': 'https://leavory.com/',
};

const VISTAS = [
  { nome: 'desktop', viewport: { width: 1440, height: 900 }, dpr: 1, max: 9000 },
  { nome: 'mobile', viewport: { width: 390, height: 844 }, dpr: 2, max: 8000 },
];

async function rolarAteOFim(page) {
  await page.evaluate(async () => {
    const passo = 400;
    for (let y = 0; y < document.body.scrollHeight; y += passo) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 250));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
}

const slugs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(ALVOS);
const browser = await chromium.launch();
for (const slug of slugs) {
  const url = ALVOS[slug];
  if (!url) { console.error(`Sem URL para ${slug}`); process.exitCode = 1; continue; }
  const pasta = `src/assets/casos/${slug}`;
  await mkdir(pasta, { recursive: true });
  for (const v of VISTAS) {
    const ctx = await browser.newContext({ viewport: v.viewport, deviceScaleFactor: v.dpr });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 });
    await rolarAteOFim(page);
    // esconde botões flutuantes e banners de cookie que poluem o print
    await page.addStyleTag({ content: '[class*="whats" i],[id*="whats" i],[class*="cookie" i]{display:none!important}' });
    const altura = Math.min(await page.evaluate(() => document.body.scrollHeight), v.max);
    await page.screenshot({ path: `${pasta}/site-${v.nome}.png`, clip: { x: 0, y: 0, width: v.viewport.width, height: altura }, fullPage: true });
    console.log(`ok ${slug} ${v.nome} (${altura}px)`);
    await ctx.close();
  }
}
await browser.close();
