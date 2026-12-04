import { test, expect } from '@playwright/test';

test.describe('case Augusto Ribeiro', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/casos/augusto-ribeiro'); });

  test('mostra nome, metadados e as seções na ordem', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Dr. Augusto Ribeiro');
    await expect(page.locator('#ficha').getByText('Campinas/SP')).toBeVisible();
    const ids = await page.$$eval('main section[id]', (s) => s.map((x) => x.id));
    expect(ids).toEqual(['ficha', 'capa', 'cenario', 'style-guide', 'blocos', 'desafios', 'ecossistema', 'resultado', 'cta', 'proximo']);
  });

  test('aplica a cor do cliente', async ({ page }) => {
    const cor = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--cor-cliente').trim());
    expect(cor.toLowerCase()).toBe('#d6f27f');
  });

  test('style guide lista a paleta com hex', async ({ page }) => {
    await expect(page.locator('#style-guide [data-hex]')).not.toHaveCount(0);
  });

  test('site do cliente aparece em moldura rolável com link ao vivo', async ({ page }) => {
    await expect(page.locator('.moldura--desktop img')).toBeVisible();
    await expect(page.getByRole('link', { name: /ver site ao vivo/i })).toHaveAttribute('href', 'https://www.draugustoribeiro.com.br/');
  });

  test('próximo caso aponta para outro case', async ({ page }) => {
    const href = await page.locator('#proximo a').getAttribute('href');
    expect(href).toMatch(/^\/casos\/[a-z-]+$/);
    expect(href).not.toBe('/casos/augusto-ribeiro');
  });
});
