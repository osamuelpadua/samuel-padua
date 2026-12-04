import { test, expect } from '@playwright/test';

const PAGINAS = ['/', '/portfolio', '/casos/augusto-ribeiro', '/casos/vitor-fantoni', '/casos/reliquia-interiores', '/casos/gio-estetica', '/casos/geovane-santiago', '/casos/leavory', '/casos/stronger', '/casos/gutex', '/casos/garotada-store', '/blog', '/blog/chatgpt-indica-profissionais', '/blog/figma-para-codigo-sem-retrabalho', '/blog/google-nao-le-seu-site', '/blog/ia-escreve-codigo-quem-garante', '/blog/logo-menor-parte-da-marca', '/blog/paciente-fecha-site-5-segundos', '/blog/redesenhei-meu-site-com-ia', '/blog/site-invadido-seguranca', '/blog/wordpress-site-lento'];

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
    const invisiveis = await page.$$eval('[data-revela]', (els) =>
      els.filter((el) => getComputedStyle(el).opacity !== '1' || getComputedStyle(el).visibility === 'hidden').length);
    expect(invisiveis).toBe(0);
    await ctx.close();
  });

  test(`${caminho}: não faz requisição a outro domínio`, async ({ page }) => {
    const externas: string[] = [];
    page.on('request', (r) => { const u = new URL(r.url()); if (!['localhost', '127.0.0.1'].includes(u.hostname) && u.protocol.startsWith('http')) externas.push(r.url()); });
    await page.goto(caminho, { waitUntil: 'networkidle' });
    expect(externas).toEqual([]);
  });
}
