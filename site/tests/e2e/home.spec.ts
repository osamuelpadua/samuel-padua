import { test, expect } from '@playwright/test';

test.describe('home', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/'); });

  test('hero com headline e CTA para WhatsApp', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('lembrados, entendidos e escolhidos');
    await expect(page.getByRole('link', { name: 'Vamos conversar' }).first()).toHaveAttribute('href', /wa\.me\/5516982006729/);
    await expect(page.locator('#hero a[href="/portfolio"]')).toBeVisible();
  });

  test('seções na ordem da spec', async ({ page }) => {
    const ids = await page.$$eval('main section[id]', (s) => s.map((x) => x.id));
    expect(ids).toEqual(['hero', 'clientes', 'destaques', 'servicos', 'processo', 'sobre', 'depoimentos', 'faq', 'cta']);
  });

  test('página clara com seções escuras alternadas', async ({ page }) => {
    await expect(page.locator('html')).toHaveClass(/tema-claro/);
    for (const id of ['hero', 'destaques', 'depoimentos', 'cta']) await expect(page.locator(`#${id}`)).toHaveClass(/tema-escuro/);
  });

  test('faixa com as seis frentes de trabalho, sem bloco de logos', async ({ page }) => {
    await expect(page.locator('#clientes img')).toHaveCount(0);
    const frentes = page.locator('#clientes .palavras ul:not([aria-hidden]) li');
    await expect(frentes).toHaveCount(6);
    await expect(frentes.first()).toContainText('Product design');
  });

  test('4 cases em destaque e link para todos', async ({ page }) => {
    await expect(page.locator('#destaques .projeto')).toHaveCount(4);
    await expect(page.locator('#destaques .projeto__cartao').first()).toHaveAttribute('href', /^\/casos\//);
    await expect(page.locator('#destaques a[href="/portfolio"]')).toBeVisible();
  });

  test('5 serviços em cards, com título e texto', async ({ page }) => {
    const cards = page.locator('#servicos .servico');
    await expect(cards).toHaveCount(5);
    for (let i = 0; i < 5; i++) {
      await expect(cards.nth(i).locator('h3')).not.toBeEmpty();
      await expect(cards.nth(i).locator('.servico__texto')).toBeVisible();
    }
  });

  test('processo com 4 passos', async ({ page }) => {
    await expect(page.locator('#processo .passos > li')).toHaveCount(4);
  });

  test('FAQ abre', async ({ page }) => {
    const item = page.locator('#faq details').first();
    await item.locator('summary').click();
    await expect(item).toHaveAttribute('open', '');
  });

  test('sobre: foto do Samuel e links profissionais', async ({ page }) => {
    await expect(page.locator('#sobre img')).toHaveAttribute('alt', /Samuel Pádua/);
    await expect(page.locator('#sobre a[href*="linkedin.com/in/osamuelpadua"]')).toBeVisible();
    await expect(page.locator('#sobre a[href="https://www.behance.net/osamuelpadua"]')).toBeVisible();
    await expect(page.locator('#sobre a[href="https://github.com/osamuelpadua"]')).toBeVisible();
  });

  test('nada vaza na horizontal', async ({ page }) => {
    const largura = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(largura).toBeLessThanOrEqual(0);
  });
});
