import { test, expect } from '@playwright/test';

test.describe('portfólio', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/portfolio'); });

  test('lista todos os casos e mostra o contador', async ({ page }) => {
    const total = await page.locator('.card').count();
    expect(total).toBe(7);
    await expect(page.locator('[data-contador]')).toHaveText('7 casos');
  });

  test('filtra por entrega e atualiza o contador', async ({ page }) => {
    await page.getByRole('button', { name: 'Sistema' }).click();
    const visiveis = page.locator('.card:visible');
    await expect(visiveis).toHaveCount(await page.locator('.card[data-entregas~="sistema"]').count());
    await expect(page.getByRole('button', { name: 'Sistema' })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Todos' }).click();
    await expect(page.locator('.card:visible')).toHaveCount(7);
  });

  test('Leavory fica depois do divisor "Fora da saúde"', async ({ page }) => {
    const ordem = await page.$$eval('[data-divisor], .card', (els) => els.map((e) => e.getAttribute('data-divisor') ?? e.getAttribute('data-id')));
    expect(ordem.indexOf('fora')).toBeLessThan(ordem.indexOf('leavory'));
  });

  test('sem JS, todos os casos aparecem', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/portfolio');
    await expect(page.locator('.card:visible')).toHaveCount(7);
    await ctx.close();
  });
});
