import { test, expect } from '@playwright/test';

test('/bio: página avulsa com os links principais', async ({ page }) => {
  await page.goto('/bio');
  // Sem o cabeçalho, o rodapé e o WhatsApp flutuante do site.
  await expect(page.locator('header.topo, footer.rodape, a.wpp')).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  const links = page.getByRole('navigation', { name: 'Links' }).getByRole('link');
  await expect(links.first()).toHaveAttribute('href', /^https:\/\/wa\.me\/5516982006729\?text=/);
  for (const href of ['/', '/portfolio', '/blog', 'https://github.com/osamuelpadua', 'https://www.linkedin.com/in/osamuelpadua/']) {
    await expect(page.locator(`nav a[href="${href}"]`)).toHaveCount(1);
  }
  await expect(page.locator('nav a[href*="behance"]')).toHaveCount(0);
  await expect(page.locator('.bio__post')).toHaveCount(3);
});

test('/bio: fora do sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  expect(sitemap).not.toMatch(/\/bio</);
});
