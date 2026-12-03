import { test, expect } from '@playwright/test';

test.describe('home', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/'); });

  test('hero com headline e CTA para WhatsApp', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Pacientes escolhem');
    await expect(page.getByRole('link', { name: 'Quero um diagnóstico da minha presença' }).first()).toHaveAttribute('href', /wa\.me\/5516982006729/);
  });

  test('seções na ordem da spec', async ({ page }) => {
    const ids = await page.$$eval('main section[id]', (s) => s.map((x) => x.id));
    expect(ids).toEqual(['hero', 'clientes', 'destaques', 'sintomas', 'servicos', 'processo', 'quem-faz', 'depoimentos', 'faq', 'cta']);
  });

  test('4 cases em destaque e link para todos', async ({ page }) => {
    await expect(page.locator('#destaques .card')).toHaveCount(4);
    await expect(page.locator('#destaques a[href="/portfolio"]')).toBeVisible();
  });

  test('5 serviços e FAQ abrem', async ({ page }) => {
    await expect(page.locator('#servicos details')).toHaveCount(5);
    const item = page.locator('#faq details').first();
    await item.locator('summary').click();
    await expect(item).toHaveAttribute('open', '');
  });

  test('foto do Samuel presente', async ({ page }) => {
    await expect(page.locator('#quem-faz img')).toHaveAttribute('alt', /Samuel Pádua/);
  });
});
