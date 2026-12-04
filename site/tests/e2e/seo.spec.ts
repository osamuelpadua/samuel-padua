import { test, expect } from '@playwright/test';

// SEO: cada página tem canonical no domínio final (www, sem barra), imagem de compartilhamento e dados
// estruturados válidos; o site publica llms.txt, feed e robots para buscadores e ferramentas de IA.
const BASE = 'https://www.samuelpadua.com.br';
const PAGINAS: [string, string, string[]][] = [
  ['/', `${BASE}/`, ['WebSite', 'Person', 'ProfessionalService', 'FAQPage']],
  ['/portfolio', `${BASE}/portfolio`, ['CollectionPage', 'BreadcrumbList']],
  ['/blog', `${BASE}/blog`, ['Blog', 'BreadcrumbList']],
  ['/blog/claude-ou-chatgpt', `${BASE}/blog/claude-ou-chatgpt`, ['BlogPosting', 'BreadcrumbList']],
  ['/casos/gutex', `${BASE}/casos/gutex`, ['CreativeWork', 'BreadcrumbList']],
];

test.describe('SEO', () => {
  test.skip(({ isMobile }) => isMobile, 'o HTML é o mesmo no celular');

  for (const [caminho, canonical, tipos] of PAGINAS) {
    test(`${caminho}: canonical, compartilhamento e dados estruturados`, async ({ page, request }) => {
      await page.goto(caminho);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical);
      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(desc?.length).toBeGreaterThan(50);
      const og = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(og).toMatch(/^https:\/\/www\.samuelpadua\.com\.br\//);
      expect((await request.get(og!.replace(BASE, ''))).status()).toBe(200);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
      const grafo = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}')['@graph'];
      const presentes = grafo.map((n: { '@type': string }) => n['@type']);
      for (const t of tipos) expect(presentes).toContain(t);
    });
  }

  test('FAQ dos dados estruturados é o mesmo da página', async ({ page }) => {
    await page.goto('/');
    const grafo = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}')['@graph'];
    const faq = grafo.find((n: { '@type': string }) => n['@type'] === 'FAQPage');
    const perguntas = await page.locator('.faq summary').allTextContents();
    expect(faq.mainEntity.map((q: { name: string }) => q.name)).toEqual(perguntas.map((p) => p.trim()));
  });

  test('404 não é indexada', async ({ page }) => {
    await page.goto('/nao-existe');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  });

  test('llms.txt, feed, robots e sitemap', async ({ request }) => {
    const llms = await (await request.get('/llms.txt')).text();
    expect(llms).toMatch(/^# Samuel Pádua/);
    expect(llms).toContain(`${BASE}/blog/claude-ou-chatgpt`);
    expect(llms).toContain(`${BASE}/casos/gutex`);
    const completo = await (await request.get('/llms-full.txt')).text();
    expect(completo.length).toBeGreaterThan(llms.length * 3);
    expect(completo).not.toContain('.webp)');
    const rss = await (await request.get('/blog/rss.xml')).text();
    expect(rss).toContain('<rss');
    expect(rss).toContain(`<link>${BASE}/blog/claude-ou-chatgpt</link>`);
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain(`Sitemap: ${BASE}/sitemap-index.xml`);
    expect(robots).toContain('GPTBot');
    const sitemap = await (await request.get('/sitemap-0.xml')).text();
    expect(sitemap).toContain(`<loc>${BASE}/portfolio</loc>`);
    expect(sitemap).not.toContain('/capas/');
    expect(sitemap).not.toMatch(/<loc>https:\/\/samuelpadua/);
  });
});
