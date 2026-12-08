import { test, expect } from '@playwright/test';
import { readdirSync } from 'node:fs';

// Todos os posts publicados entram nos testes de qualidade, sem precisar listar um por um.
const POSTS = readdirSync('src/content/posts', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => '/blog/' + d.name);
const PAGINAS = ['/', '/portfolio', '/casos/augusto-ribeiro', '/casos/vitor-fantoni', '/casos/reliquia-interiores', '/casos/gio-estetica', '/casos/geovane-santiago', '/casos/leavory', '/casos/stronger', '/casos/gutex', '/casos/garotada-store', '/blog', '/bio', '/privacidade', ...POSTS];

for (const caminho of PAGINAS) {
  test(`${caminho}: carrega, tem h1 único e lang pt-BR`, async ({ page }) => {
    const resp = await page.goto(caminho);
    expect(resp?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.locator('h1')).toHaveCount(1);
  });

  test(`${caminho}: nenhuma imagem sem alt`, async ({ page }) => {
    await page.goto(caminho);
    const semAlt = await page.locator('img:not([alt])').count();
    expect(semAlt).toBe(0);
  });

  test(`${caminho}: com movimento reduzido, nada fica invisível`, async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(caminho);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    // Com movimento reduzido, os blocos só esmaecem ao entrar: espera o esmaecer terminar.
    await expect.poll(() => page.$$eval('[data-revela]', (els) =>
      els.filter((el) => getComputedStyle(el).opacity !== '1' || getComputedStyle(el).visibility === 'hidden').length), { timeout: 5000 }).toBe(0);
    await ctx.close();
  });

  test(`${caminho}: não faz requisição a outro domínio (fora o Google Analytics)`, async ({ page }) => {
    const externas: string[] = [];
    // única exceção: a tag do Google Analytics (GA4)
    const analytics = (h: string) => h === 'www.googletagmanager.com' || h === 'www.google.com' || /(^|.)google-analytics.com$/.test(h) || /(^|.)analytics.google.com$/.test(h);
    page.on('request', (r) => { const u = new URL(r.url()); if (!['localhost', '127.0.0.1'].includes(u.hostname) && !analytics(u.hostname) && u.protocol.startsWith('http')) externas.push(r.url()); });
    await page.goto(caminho, { waitUntil: 'networkidle' });
    expect(externas).toEqual([]);
  });

  test(`${caminho}: tem a tag do Google Analytics`, async ({ page }) => {
    await page.goto(caminho);
    await expect(page.locator('head script[src*="googletagmanager.com/gtm.js?id=G-5EP0NMP6RL"]')).toHaveCount(1);
  });
}
