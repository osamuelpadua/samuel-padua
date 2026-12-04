import { test, expect } from '@playwright/test';
import { readdirSync } from 'node:fs';

const TOTAL = readdirSync('src/content/posts', { withFileTypes: true }).filter((d) => d.isDirectory()).length;

test.describe('blog', () => {
  test('lista os posts e filtra por trilha', async ({ page }) => {
    await page.goto('/blog');
    const total = await page.locator('.card').count();
    expect(total).toBe(TOTAL);
    await expect(page.locator('[data-contador]')).toHaveText(`${TOTAL} posts`);
    await page.getByRole('button', { name: 'Bastidor' }).click();
    await expect(page.locator('.card:visible')).toHaveCount(await page.locator('.card[data-trilha="bastidor"]').count());
    await page.getByRole('button', { name: 'Todos' }).click();
    await expect(page.locator('.card:visible')).toHaveCount(total);
  });

  test('menu tem Blog', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('header a[href="/blog"]').first()).toBeAttached();
  });

  test('post tem bloco para salvar, compartilhar e BlogPosting', async ({ page }) => {
    await page.goto('/blog/redesenhei-meu-site-com-ia');
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.locator('[data-salvar] li').count()).toBeGreaterThanOrEqual(4);
    const url = 'https://www.samuelpadua.com.br/blog/redesenhei-meu-site-com-ia';
    const linkedin = await page.locator('a[data-compartilhar="linkedin"]').getAttribute('href');
    expect(linkedin).toContain(encodeURIComponent(url));
    await expect(page.locator('a[data-compartilhar="whatsapp"]')).toHaveAttribute('href', /wa\.me/);
    const grafo = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}')['@graph'];
    const ld = grafo.find((n: { '@type': string }) => n['@type'] === 'BlogPosting');
    expect(ld.author.name).toBe('Samuel Pádua');
    expect(grafo.some((n: { '@type': string }) => n['@type'] === 'BreadcrumbList')).toBe(true);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://www.samuelpadua.com.br/og/blog/redesenhei-meu-site-com-ia.png');
  });

  test('capa de compartilhamento existe', async ({ request }) => {
    expect((await request.get('/og/blog/redesenhei-meu-site-com-ia.png')).status()).toBe(200);
  });
});
