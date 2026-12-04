import { test, expect } from '@playwright/test';

test.describe('menu do cabeçalho', () => {
  test('no celular, o botão Menu abre os links e leva ao blog', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'só no celular');
    await page.goto('/');
    const botao = page.getByRole('button', { name: 'Menu' });
    await expect(botao).toBeVisible();
    await expect(botao).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('header nav a[href="/blog"]')).toBeHidden();
    await botao.click();
    await expect(botao).toHaveAttribute('aria-expanded', 'true');
    await page.locator('header nav a[href="/blog"]').click();
    await expect(page).toHaveURL(/\/blog\/?$/);
  });

  test('no celular, Esc fecha o menu', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'só no celular');
    await page.goto('/blog');
    const botao = page.getByRole('button', { name: 'Menu' });
    await botao.click();
    await expect(page.locator('header nav a[href="/portfolio"]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(botao).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('header nav a[href="/portfolio"]')).toBeHidden();
  });

  test('no computador, os links ficam à vista e não há botão Menu', async ({ page, isMobile }) => {
    test.skip(isMobile, 'só no computador');
    await page.goto('/');
    await expect(page.locator('header nav a[href="/blog"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
  });
});

test('cards do blog cabem na tela do celular', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'só no celular');
  await page.goto('/blog');
  const largura = await page.evaluate(() => document.documentElement.clientWidth);
  for (const card of await page.locator('.card').all()) {
    const caixa = await card.boundingBox();
    expect(caixa!.x + caixa!.width).toBeLessThanOrEqual(largura);
  }
});
