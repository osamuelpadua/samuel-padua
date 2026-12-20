import { test, expect } from '@playwright/test';

test.describe('portfólio', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/portfolio'); });

  test('lista todos os casos e mostra o contador', async ({ page }) => {
    const total = await page.locator('.card').count();
    expect(total).toBe(11);
    await expect(page.locator('[data-contador]')).toHaveText('11 casos');
  });

  test('filtra por entrega e atualiza o contador', async ({ page }) => {
    await page.getByRole('button', { name: 'Sistema' }).click();
    const visiveis = page.locator('.card:visible');
    await expect(visiveis).toHaveCount(await page.locator('.card[data-entregas~="sistema"]').count());
    await expect(page.getByRole('button', { name: 'Sistema' })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Todos' }).click();
    await expect(page.locator('.card:visible')).toHaveCount(11);
  });

  test('filtro E-commerce mostra as 3 lojas', async ({ page }) => {
    await page.getByRole('button', { name: 'E-commerce' }).click();
    await expect(page.locator('.card:visible')).toHaveCount(3);
    for (const id of ['stronger', 'gutex', 'garotada-store']) await expect(page.locator(`.card[data-id="${id}"]`)).toBeVisible();
  });

  test('Leavory aparece na mesma grade dos outros casos', async ({ page }) => {
    await expect(page.locator('.grade .card[data-id="leavory"]')).toHaveCount(1);
    await expect(page.locator('[data-divisor]')).toHaveCount(0);
  });

  test('sem JS, todos os casos aparecem', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/portfolio');
    await expect(page.locator('.card:visible')).toHaveCount(11);
    await ctx.close();
  });
});
