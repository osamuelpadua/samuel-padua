// Uso: node scripts/capturar-sites.mjs [slug ...]   (sem argumentos captura todos)
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const ALVOS = {
  'augusto-ribeiro': 'https://www.draugustoribeiro.com.br/',
  'fred-soares': 'https://www.fredsoaresfisioterapia.com.br/',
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
    // no máximo 60 passos, para uma página que cresce com lazy load não prender o loop
    for (let i = 0, y = 0; i < 60 && y < document.body.scrollHeight; i++, y += passo) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 250));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
}

// header fixo/sticky fica só no topo do documento, sem repetir no meio do print
async function fixarPosicoes(page) {
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('*')) {
      const pos = getComputedStyle(el).position;
      if (pos === 'fixed') el.style.setProperty('position', 'absolute', 'important');
      else if (pos === 'sticky') el.style.setProperty('position', 'relative', 'important');
    }
  });
  await page.waitForTimeout(300);
}

const slugs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(ALVOS);
const browser = await chromium.launch();
try {
  for (const slug of slugs) {
    const url = ALVOS[slug];
    if (!url) { console.error(`Sem URL para ${slug}`); process.exitCode = 1; continue; }
    const pasta = `src/assets/casos/${slug}`;
    await mkdir(pasta, { recursive: true });
    for (const v of VISTAS) {
      let ctx;
      try {
        ctx = await browser.newContext({ viewport: v.viewport, deviceScaleFactor: v.dpr });
        const page = await ctx.newPage();
        await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 });
        await rolarAteOFim(page);
        // esconde botões flutuantes e banners de cookie que poluem o print
        await page.addStyleTag({ content: '[class*="whats" i],[id*="whats" i],[class*="cookie" i]{display:none!important}' });
        await fixarPosicoes(page);
        const altura = Math.min(await page.evaluate(() => document.body.scrollHeight), v.max);
        await page.screenshot({ path: `${pasta}/site-${v.nome}.png`, clip: { x: 0, y: 0, width: v.viewport.width, height: altura }, fullPage: true });
        console.log(`ok ${slug} ${v.nome} (${altura}px)`);
      } catch (e) {
        console.error(`ERRO ${slug} ${v.nome}: ${String(e.message).split('\n')[0]}`);
        process.exitCode = 1;
      } finally {
        await ctx?.close();
      }
    }
  }
} finally {
  await browser.close();
}
