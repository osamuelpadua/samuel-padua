# Redesign samuelpadua.com.br — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir o novo site de Samuel Pádua (nicho saúde, dark imersivo) com home, portfólio filtrável e uma página de case por cliente no formato "ecossistema".

**Architecture:** Projeto Astro estático na pasta `site/` do repositório `samuel-padua` (branch `redesign`). Cada case é um arquivo Markdown com frontmatter validado por schema; um único template gera `/casos/<slug>`. CSS puro com custom properties (a cor do cliente entra como `--cor-cliente`); GSAP só como camada de movimento, nunca escondendo conteúdo.

**Tech Stack:** Node 24, Astro (latest, content layer com `glob` loader), `@astrojs/sitemap`, GSAP 3 + ScrollTrigger, Vitest (unidade), Playwright (`@playwright/test` para e2e e `playwright` para capturas), Magnific MCP (imagens), Vercel (preview).

**Spec:** `docs/superpowers/specs/2026-12-03-redesign-site-design.md` — leia antes de qualquer tarefa.

## Global Constraints

- Todo código do novo site fica em `site/`. **Não tocar** em `index.html`, `assets/`, `robots.txt`, `sitemap.xml`, `README.md` da raiz (o `index.html` tem uma modificação não commitada do Samuel que deve continuar fora de qualquer commit). Use sempre `git add` com caminhos explícitos, nunca `git add -A`/`.`.
- Commits sem coautoria ou menção ao Claude (regra global do usuário). Mensagens em português.
- Texto do site em português com acentuação correta.
- Zero carregamento externo em runtime: fontes em `site/public/fonts/`, nada de Google Fonts/CDN/analytics.
- Fundo `#0B0B0F`, texto `#F2F1EC`, acento de assinatura `#2CF5A0` (ajustável só no token).
- Movimento: com `prefers-reduced-motion: reduce`, todo conteúdo visível e parado. Conteúdo nunca começa escondido por CSS; só o JS de movimento (dentro de `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`) aplica estados iniciais. O dono do site usa movimento reduzido.
- WhatsApp: `5516982006729`. LinkedIn: `https://www.linkedin.com/in/osamuelpadua/`. Domínio: `https://samuelpadua.com.br`.
- Imagens geradas no Magnific: modelo `imagen-nano-banana-2-1`, teste em `1k` (50 créditos), final em `2k` (65 créditos), sem 4K, sem upscale, sem vídeo. Orçamento total ~2.200 créditos; **parar e avisar Samuel se passar de 3.000**. Conteúdo sempre real (logo/arte do cliente como referência); nada de rostos de pacientes/equipe inventados; nenhuma entrega inventada.
- Não fazer deploy de produção nem mexer em domínio. Preview na Vercel só depois de Samuel confirmar (Task 10).

## File Structure

```
site/
  package.json, astro.config.mjs, tsconfig.json, vitest.config.ts, playwright.config.ts
  public/
    fonts/archivo-wdth.woff2, inter-wght.woff2, ibm-plex-mono-400.woff2
    fonts/casos/<arquivos de fonte dos clientes>
    robots.txt, llms.txt, favicon.svg
  scripts/
    capturar-sites.mjs        # screenshots desktop/mobile dos sites dos clientes
    svg-para-png.mjs          # rasteriza logos SVG para usar como referência no Magnific
  src/
    data/site.ts              # constantes (contato, navegação) + whatsappLink()
    data/depoimentos.ts       # avaliações do Google do site atual
    lib/casos.ts              # funções puras: ordenar, proximo, tiposDeEntrega, ROTULO_ENTREGA
    lib/casos.test.ts
    lib/colecao.ts            # getCasos() — lê a coleção do Astro
    content.config.ts         # schema dos cases
    content/casos/<slug>.md
    assets/casos/<slug>/      # logo, capa, aplicações, capturas
    assets/samuel/            # foto recortada
    styles/tokens.css, base.css
    scripts/movimento.ts      # GSAP (reveal) com reduced-motion
    scripts/filtro.ts         # filtro do portfólio
    layouts/Base.astro
    components/
      Header.astro, Footer.astro, WhatsAppFlutuante.astro, Etiquetas.astro
      caso/Ficha.astro, caso/StyleGuide.astro, caso/DeviceFrame.astro,
      caso/Ecossistema.astro, caso/ProximoCaso.astro, CtaFinal.astro
      CasoCard.astro, Depoimentos.astro, Faq.astro, Servicos.astro
    pages/index.astro, portfolio.astro, casos/[slug].astro, 404.astro
  tests/e2e/caso.spec.ts, portfolio.spec.ts, home.spec.ts, qualidade.spec.ts
```

---

### Task 1: Base do projeto Astro, tokens e layout

**Files:**
- Create: `site/package.json` (via npm), `site/astro.config.mjs`, `site/tsconfig.json`, `site/vitest.config.ts`, `site/playwright.config.ts`, `site/.gitignore`
- Create: `site/src/data/site.ts`, `site/src/styles/tokens.css`, `site/src/styles/base.css`, `site/src/layouts/Base.astro`, `site/src/components/Header.astro`, `site/src/components/Footer.astro`, `site/src/components/WhatsAppFlutuante.astro`, `site/src/scripts/movimento.ts`, `site/src/pages/404.astro`
- Create: `site/public/fonts/*` (copiadas), `site/public/favicon.svg`
- Test: `site/tests/e2e/qualidade.spec.ts`

**Interfaces:**
- Produces: `Base.astro` props `{ title: string; description: string; corCliente?: string; ogImage?: string; jsonLd?: object }`; `SITE` e `whatsappLink(msg: string): string` em `src/data/site.ts`; atributo `data-revela` para entradas animadas; classes utilitárias `.container`, `.etiqueta`, `.btn`, `.btn--primario`.

- [ ] **Step 1: Criar projeto e dependências**

```bash
cd "/c/Users/Samuel/Documents/@apps/samuel-padua"
mkdir site && cd site
npm init -y
npm install astro@latest @astrojs/sitemap gsap
npm install -D typescript @astrojs/check vitest @playwright/test playwright
npx playwright install chromium
```

Em `site/package.json`, defina `"type": "module"` e os scripts:

```json
"scripts": {
  "dev": "astro dev",
  "build": "astro check && astro build",
  "preview": "astro preview --port 4321",
  "test": "vitest run",
  "e2e": "playwright test"
}
```

- [ ] **Step 2: Configuração**

`site/astro.config.mjs`:
```js
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://samuelpadua.com.br',
  integrations: [sitemap()],
});
```

`site/tsconfig.json`:
```json
{ "extends": "astro/tsconfigs/strict", "include": [".astro/types.d.ts", "**/*"], "exclude": ["dist"] }
```

`site/vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config';
export default defineConfig({ test: { include: ['src/**/*.test.ts'] } });
```

`site/playwright.config.ts`:
```ts
import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: 'tests/e2e',
  webServer: { command: 'npm run build && npm run preview', url: 'http://localhost:4321', reuseExistingServer: true, timeout: 180_000 },
  use: { baseURL: 'http://localhost:4321' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
```

`site/.gitignore`:
```
node_modules/
dist/
.astro/
test-results/
playwright-report/
```

- [ ] **Step 3: Fontes e favicon**

```bash
cd "/c/Users/Samuel/Documents/@apps/samuel-padua/site"
mkdir -p public/fonts/casos
F="/c/Users/Samuel/Documents/@apps/ID-visual-portfolio/assets/fonts"
cp "$F/archivo-wdth.woff2" "$F/inter-wght.woff2" "$F/ibm-plex-mono-400.woff2" public/fonts/
```

`site/public/favicon.svg` (monograma provisório "sp" no acento):
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0B0B0F"/><text x="32" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="30" fill="#2CF5A0">sp</text></svg>
```

- [ ] **Step 4: Dados do site**

`site/src/data/site.ts`:
```ts
export const SITE = {
  nome: 'Samuel Pádua',
  url: 'https://samuelpadua.com.br',
  whatsapp: '5516982006729',
  linkedin: 'https://www.linkedin.com/in/osamuelpadua/',
  descricao: 'Marca, site e Google para fisioterapeutas, médicos e clínicas.',
} as const;

export const NAV = [
  { href: '/portfolio', rotulo: 'Casos' },
  { href: '/#servicos', rotulo: 'Serviços' },
  { href: '/#processo', rotulo: 'Processo' },
  { href: '/#faq', rotulo: 'Dúvidas' },
] as const;

export function whatsappLink(msg: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
}
```

- [ ] **Step 5: Tokens e base CSS**

`site/src/styles/tokens.css`:
```css
@font-face { font-family: "Archivo"; src: url("/fonts/archivo-wdth.woff2") format("woff2"); font-weight: 100 900; font-stretch: 62% 125%; font-display: swap; }
@font-face { font-family: "Inter"; src: url("/fonts/inter-wght.woff2") format("woff2"); font-weight: 100 900; font-display: swap; }
@font-face { font-family: "IBM Plex Mono"; src: url("/fonts/ibm-plex-mono-400.woff2") format("woff2"); font-weight: 400; font-display: swap; }

:root {
  --fundo: #0B0B0F;
  --fundo-2: #131318;
  --fundo-3: #1C1C23;
  --texto: #F2F1EC;
  --texto-2: #A4A3AD;
  --linha: rgba(242, 241, 236, .12);
  --acento: #2CF5A0;
  --cor-cliente: var(--acento);

  --f-display: "Archivo", "Arial Narrow", system-ui, sans-serif;
  --f-texto: "Inter", system-ui, sans-serif;
  --f-mono: "IBM Plex Mono", ui-monospace, monospace;

  --t-mega: clamp(3rem, 9vw, 9.5rem);
  --t-h1: clamp(2.5rem, 6vw, 5.5rem);
  --t-h2: clamp(2rem, 4.2vw, 3.75rem);
  --t-h3: clamp(1.35rem, 2.2vw, 1.9rem);
  --t-corpo: clamp(1rem, 1.1vw, 1.125rem);
  --t-mini: .78rem;

  --pad: clamp(20px, 5vw, 80px);
  --max: 1360px;
  --raio: 18px;
  --ease: cubic-bezier(.16, 1, .3, 1);
}
```

`site/src/styles/base.css`:
```css
*, *::before, *::after { box-sizing: border-box; }
html { background: var(--fundo); color: var(--texto); font-family: var(--f-texto); font-size: 100%; -webkit-font-smoothing: antialiased; scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
body { margin: 0; font-size: var(--t-corpo); line-height: 1.6; }
img, svg, video { display: block; max-width: 100%; height: auto; }
a { color: inherit; }
h1, h2, h3 { font-family: var(--f-display); font-stretch: 112%; font-weight: 800; line-height: .98; letter-spacing: -.02em; margin: 0; text-wrap: balance; }
h1 { font-size: var(--t-h1); } h2 { font-size: var(--t-h2); } h3 { font-size: var(--t-h3); line-height: 1.1; }
p { margin: 0; text-wrap: pretty; }
.container { width: min(100% - 2 * var(--pad), var(--max)); margin-inline: auto; }
.secao { padding-block: clamp(72px, 12vw, 160px); }
.etiqueta { font-family: var(--f-mono); font-size: var(--t-mini); letter-spacing: .08em; text-transform: uppercase; color: var(--texto-2); }
.etiqueta--cor { color: var(--cor-cliente); }
.btn { display: inline-flex; align-items: center; gap: .6em; padding: 1em 1.6em; border-radius: 999px; font-weight: 600; text-decoration: none; border: 1px solid var(--linha); transition: background .3s var(--ease), color .3s var(--ease); }
.btn--primario { background: var(--acento); color: var(--fundo); border-color: transparent; }
.btn--primario:hover { background: var(--texto); }
.visualmente-oculto { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
:focus-visible { outline: 2px solid var(--acento); outline-offset: 3px; }
```

- [ ] **Step 6: Movimento (reduced-motion seguro)**

`site/src/scripts/movimento.ts`:
```ts
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.utils.toArray<HTMLElement>('[data-revela]').forEach((el) => {
    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
});
```

- [ ] **Step 7: Layout e componentes globais**

`site/src/components/Header.astro`:
```astro
---
import { NAV, whatsappLink } from '../data/site';
---
<header class="topo">
  <div class="container topo__linha">
    <a href="/" class="topo__marca">samuel<span>pádua</span></a>
    <nav aria-label="Principal">
      <ul>{NAV.map((i) => <li><a href={i.href}>{i.rotulo}</a></li>)}</ul>
    </nav>
    <a class="btn btn--primario topo__cta" href={whatsappLink('Olá, Samuel! Quero um diagnóstico da minha presença digital.')}>Diagnóstico</a>
  </div>
</header>
<style>
  .topo { position: sticky; top: 0; z-index: 50; background: color-mix(in srgb, var(--fundo) 80%, transparent); backdrop-filter: blur(12px); border-bottom: 1px solid var(--linha); }
  .topo__linha { display: flex; align-items: center; justify-content: space-between; gap: 24px; min-height: 72px; }
  .topo__marca { font-family: var(--f-display); font-weight: 800; font-size: 1.25rem; text-decoration: none; letter-spacing: -.02em; }
  .topo__marca span { color: var(--acento); }
  nav ul { display: flex; gap: 28px; list-style: none; margin: 0; padding: 0; }
  nav a { text-decoration: none; color: var(--texto-2); }
  nav a:hover { color: var(--texto); }
  .topo__cta { padding: .7em 1.2em; }
  @media (max-width: 760px) { nav { display: none; } }
</style>
```

`site/src/components/Footer.astro`:
```astro
---
import { SITE, NAV, whatsappLink } from '../data/site';
const ano = new Date().getFullYear();
---
<footer class="rodape">
  <div class="container rodape__grade">
    <p class="rodape__marca">samuel<span>pádua</span></p>
    <ul>{NAV.map((i) => <li><a href={i.href}>{i.rotulo}</a></li>)}</ul>
    <ul>
      <li><a href={whatsappLink('Olá, Samuel!')}>WhatsApp</a></li>
      <li><a href={SITE.linkedin}>LinkedIn</a></li>
    </ul>
    <p class="rodape__fora">Também atendo projetos fora da saúde → <a href="/casos/leavory">Leavory</a></p>
    <p class="etiqueta">© {ano} {SITE.nome}</p>
  </div>
</footer>
<style>
  .rodape { border-top: 1px solid var(--linha); padding-block: 64px 40px; }
  .rodape__grade { display: grid; gap: 32px; grid-template-columns: 2fr 1fr 1fr; }
  .rodape__marca { font-family: var(--f-display); font-weight: 800; font-size: 2rem; }
  .rodape__marca span { color: var(--acento); }
  ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
  a { text-decoration: none; color: var(--texto-2); } a:hover { color: var(--texto); }
  .rodape__fora { grid-column: 1 / -1; color: var(--texto-2); }
  .rodape__fora a { color: var(--texto); text-decoration: underline; }
  @media (max-width: 760px) { .rodape__grade { grid-template-columns: 1fr; } }
</style>
```

`site/src/components/WhatsAppFlutuante.astro`:
```astro
---
import { whatsappLink } from '../data/site';
---
<a class="wpp" href={whatsappLink('Olá, Samuel! Vim pelo site.')} aria-label="Conversar no WhatsApp">
  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z"/></svg>
</a>
<style>
  .wpp { position: fixed; right: 20px; bottom: 20px; z-index: 60; width: 58px; height: 58px; border-radius: 50%; display: grid; place-items: center; background: var(--acento); color: var(--fundo); box-shadow: 0 10px 30px rgba(0,0,0,.4); }
</style>
```

`site/src/layouts/Base.astro`:
```astro
---
import '../styles/tokens.css';
import '../styles/base.css';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
import WhatsAppFlutuante from '../components/WhatsAppFlutuante.astro';
import { SITE } from '../data/site';

interface Props { title: string; description: string; corCliente?: string; ogImage?: string; jsonLd?: object; }
const { title, description, corCliente, ogImage, jsonLd } = Astro.props;
const canonical = new URL(Astro.url.pathname, SITE.url).href;
const og = ogImage ? new URL(ogImage, SITE.url).href : undefined;
---
<!doctype html>
<html lang="pt-BR" style={corCliente ? `--cor-cliente:${corCliente}` : undefined}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="preload" href="/fonts/archivo-wdth.woff2" as="font" type="font/woff2" crossorigin />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    {og && <meta property="og:image" content={og} />}
    <meta name="theme-color" content="#0B0B0F" />
    {jsonLd && <script type="application/ld+json" set:html={JSON.stringify(jsonLd)} />}
  </head>
  <body>
    <a class="visualmente-oculto" href="#conteudo">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo"><slot /></main>
    <Footer />
    <WhatsAppFlutuante />
    <script>import '../scripts/movimento.ts';</script>
  </body>
</html>
```

`site/src/pages/404.astro`:
```astro
---
import Base from '../layouts/Base.astro';
---
<Base title="Página não encontrada — Samuel Pádua" description="Esta página não existe.">
  <section class="secao container">
    <p class="etiqueta">Erro 404</p>
    <h1>Essa página não existe.</h1>
    <p style="margin-top:24px"><a class="btn btn--primario" href="/">Voltar ao início</a></p>
  </section>
</Base>
```

Crie também um `site/src/pages/index.astro` provisório (substituído na Task 8):
```astro
---
import Base from '../layouts/Base.astro';
---
<Base title="Samuel Pádua — Presença digital para saúde" description="Marca, site e Google para fisioterapeutas, médicos e clínicas.">
  <section class="secao container"><h1 data-revela>Em construção.</h1></section>
</Base>
```

- [ ] **Step 8: Teste de qualidade (falha antes de existir o servidor/página)**

`site/tests/e2e/qualidade.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

const PAGINAS = ['/'];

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
```

- [ ] **Step 9: Rodar**

Run: `cd site && npm run e2e -- tests/e2e/qualidade.spec.ts`
Expected: PASS em desktop e mobile (8 testes). Se o build falhar, corrigir antes de seguir.

- [ ] **Step 10: Commit**

```bash
cd "/c/Users/Samuel/Documents/@apps/samuel-padua"
git add site/package.json site/package-lock.json site/astro.config.mjs site/tsconfig.json site/vitest.config.ts site/playwright.config.ts site/.gitignore site/public site/src site/tests
git commit -m "Base do novo site em Astro: tokens, layout e testes de qualidade"
```

---

### Task 2: Funções puras dos cases e schema da coleção

**Files:**
- Create: `site/src/lib/casos.ts`, `site/src/lib/casos.test.ts`, `site/src/lib/colecao.ts`, `site/src/content.config.ts`

**Interfaces:**
- Consumes: nada.
- Produces:
  - `type TipoEntrega = 'marca' | 'site' | 'landing' | 'links' | 'instagram' | 'google' | 'sistema'`
  - `ROTULO_ENTREGA: Record<TipoEntrega, string>`
  - `interface CasoBase { id: string; ordem: number; foraDaSaude: boolean; categoria: string; entregas: { tipo: TipoEntrega }[] }`
  - `ordenar<T extends CasoBase>(casos: T[]): T[]` (saúde primeiro, depois `ordem`)
  - `proximo<T extends CasoBase>(casos: T[], id: string): T` (circular; lança erro se id não existe)
  - `tiposDeEntrega(casos: CasoBase[]): TipoEntrega[]` (na ordem de `ROTULO_ENTREGA`, só os usados)
  - `ROTULO_CATEGORIA: Record<'fisioterapia' | 'clinica' | 'medicina' | 'fora-da-saude', string>`
  - `getCasos(): Promise<Caso[]>` em `colecao.ts`, onde `Caso = { id: string } & CollectionEntry<'casos'>['data']`, já ordenados.

- [ ] **Step 1: Escrever o teste que falha**

`site/src/lib/casos.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { ordenar, proximo, tiposDeEntrega, type CasoBase } from './casos';

const c = (id: string, ordem: number, foraDaSaude = false, tipos: string[] = ['site']): CasoBase =>
  ({ id, ordem, foraDaSaude, categoria: foraDaSaude ? 'fora-da-saude' : 'fisioterapia', entregas: tipos.map((tipo) => ({ tipo })) } as CasoBase);

describe('ordenar', () => {
  it('coloca saúde antes de fora-da-saúde e respeita ordem', () => {
    const r = ordenar([c('leavory', 1, true), c('b', 2), c('a', 1)]);
    expect(r.map((x) => x.id)).toEqual(['a', 'b', 'leavory']);
  });
  it('não altera o array original', () => {
    const orig = [c('b', 2), c('a', 1)];
    ordenar(orig);
    expect(orig.map((x) => x.id)).toEqual(['b', 'a']);
  });
});

describe('proximo', () => {
  const lista = [c('a', 1), c('b', 2), c('z', 1, true)];
  it('retorna o seguinte na ordem', () => expect(proximo(lista, 'a').id).toBe('b'));
  it('é circular no fim', () => expect(proximo(lista, 'z').id).toBe('a'));
  it('lança erro para id inexistente', () => expect(() => proximo(lista, 'x')).toThrow('Caso não encontrado: x'));
});

describe('tiposDeEntrega', () => {
  it('lista só os tipos usados, na ordem canônica, sem repetir', () => {
    const r = tiposDeEntrega([c('a', 1, false, ['google', 'marca']), c('b', 2, false, ['marca', 'site'])]);
    expect(r).toEqual(['marca', 'site', 'google']);
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `cd site && npm test`
Expected: FAIL — "Failed to resolve import './casos'".

- [ ] **Step 3: Implementar**

`site/src/lib/casos.ts`:
```ts
export type TipoEntrega = 'marca' | 'site' | 'landing' | 'links' | 'instagram' | 'google' | 'sistema';

export const ROTULO_ENTREGA: Record<TipoEntrega, string> = {
  marca: 'Marca',
  site: 'Site',
  landing: 'Landing page',
  links: 'Links',
  instagram: 'Instagram',
  google: 'Google',
  sistema: 'Sistema',
};

export const ROTULO_CATEGORIA = {
  fisioterapia: 'Fisioterapia',
  clinica: 'Clínica',
  medicina: 'Medicina',
  'fora-da-saude': 'Fora da saúde',
} as const;

export interface CasoBase {
  id: string;
  ordem: number;
  foraDaSaude: boolean;
  categoria: string;
  entregas: { tipo: TipoEntrega }[];
}

export function ordenar<T extends CasoBase>(casos: T[]): T[] {
  return [...casos].sort((a, b) => Number(a.foraDaSaude) - Number(b.foraDaSaude) || a.ordem - b.ordem);
}

export function proximo<T extends CasoBase>(casos: T[], id: string): T {
  const lista = ordenar(casos);
  const i = lista.findIndex((c) => c.id === id);
  if (i < 0) throw new Error(`Caso não encontrado: ${id}`);
  return lista[(i + 1) % lista.length];
}

export function tiposDeEntrega(casos: CasoBase[]): TipoEntrega[] {
  const usados = new Set(casos.flatMap((c) => c.entregas.map((e) => e.tipo)));
  return (Object.keys(ROTULO_ENTREGA) as TipoEntrega[]).filter((t) => usados.has(t));
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `cd site && npm test`
Expected: PASS (6 testes).

- [ ] **Step 5: Schema da coleção e leitor**

`site/src/content.config.ts`:
```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const hex = z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'cor em #RRGGBB');
const tipoEntrega = z.enum(['marca', 'site', 'landing', 'links', 'instagram', 'google', 'sistema']);

const casos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/casos' }),
  schema: ({ image }) =>
    z.object({
      cliente: z.string(),
      resumo: z.string().max(220),
      especialidade: z.string(),
      categoria: z.enum(['fisioterapia', 'clinica', 'medicina', 'fora-da-saude']),
      cidade: z.string(),
      ano: z.number().int().min(2020).max(2030),
      ordem: z.number().int(),
      destaque: z.boolean().default(false),
      foraDaSaude: z.boolean().default(false),
      tecnologia: z.string(),
      logo: image(),
      logoAlt: z.string(),
      capa: image(),
      capaAlt: z.string(),
      cores: z.object({ principal: hex, fundo: hex, texto: hex }),
      paleta: z.array(z.object({ nome: z.string(), hex })).min(2).max(8),
      tipografia: z.array(z.object({
        nome: z.string(),
        uso: z.string(),
        arquivo: z.string().optional(), // caminho em /public, ex.: /fonts/casos/archivo.woff2
      })).min(1).max(3),
      cenario: z.object({ titulo: z.string(), texto: z.string() }),
      desafios: z.array(z.string()).min(3).max(6),
      resultado: z.object({ titulo: z.string(), texto: z.string() }),
      aplicacoes: z.array(z.object({ imagem: image(), alt: z.string() })).default([]),
      site: z.object({ url: z.string().url(), desktop: image(), mobile: image() }).optional(),
      entregas: z.array(z.object({
        tipo: tipoEntrega,
        titulo: z.string(),
        imagem: image().optional(),
        alt: z.string().optional(),
        link: z.string().url().optional(),
      })).min(1),
      depoimento: z.object({ texto: z.string(), autor: z.string() }).optional(),
      publicado: z.boolean().default(true),
    }).refine((d) => d.entregas.every((e) => !e.imagem || e.alt), { message: 'toda entrega com imagem precisa de alt' }),
});

export const collections = { casos };
```

`site/src/lib/colecao.ts`:
```ts
import { getCollection, type CollectionEntry } from 'astro:content';
import { ordenar } from './casos';

export type Caso = { id: string } & CollectionEntry<'casos'>['data'];

export async function getCasos(): Promise<Caso[]> {
  const entradas = await getCollection('casos', (e) => e.data.publicado);
  return ordenar(entradas.map((e) => ({ id: e.id, ...e.data })));
}
```

Crie `site/src/content/casos/.gitkeep` (vazio) para a pasta existir.

- [ ] **Step 6: Build sem cases não pode quebrar**

Run: `cd site && npm run build`
Expected: build OK (aviso de coleção vazia é aceitável).

- [ ] **Step 7: Commit**

```bash
cd "/c/Users/Samuel/Documents/@apps/samuel-padua"
git add site/src/lib site/src/content.config.ts site/src/content/casos/.gitkeep
git commit -m "Schema dos cases e funções de ordenação e próximo caso"
```

---

### Task 3: Capturas reais dos sites dos clientes

**Files:**
- Create: `site/scripts/capturar-sites.mjs`
- Output: `site/src/assets/casos/<slug>/site-desktop.png`, `site-mobile.png`

**Interfaces:**
- Produces: para cada slug, os arquivos `site-desktop.png` (1440 px de largura, até 9000 px de altura) e `site-mobile.png` (390 px CSS × 2 DPR, até 8000 px CSS) usados no frontmatter `site.desktop` e `site.mobile`.

- [ ] **Step 1: Escrever o script**

`site/scripts/capturar-sites.mjs`:
```js
// Uso: node scripts/capturar-sites.mjs [slug ...]   (sem argumentos captura todos)
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const ALVOS = {
  'augusto-ribeiro': 'https://www.draugustoribeiro.com.br/',
  'fred-soares': 'https://fredericofisioterapia.com.br/',
  'tatiana-ferreira': 'https://fisiotatianaferreira.com.br/',
  'monique-meirelles': 'https://moniquemeirelles.com.br/',
  'geovane-santiago': 'https://www.clinicanogueirasantiago.com.br/',
  'leavory': 'https://leavory.com/',
};

const VISTAS = [
  { nome: 'desktop', viewport: { width: 1440, height: 900 }, dpr: 1, max: 9000 },
  { nome: 'mobile', viewport: { width: 390, height: 844 }, dpr: 2, max: 8000 },
];

async function rolarAteOFim(page) {
  await page.evaluate(async () => {
    const passo = 600;
    for (let y = 0; y < document.body.scrollHeight; y += passo) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
}

const slugs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(ALVOS);
const browser = await chromium.launch();
for (const slug of slugs) {
  const url = ALVOS[slug];
  if (!url) { console.error(`Sem URL para ${slug}`); process.exitCode = 1; continue; }
  const pasta = `src/assets/casos/${slug}`;
  await mkdir(pasta, { recursive: true });
  for (const v of VISTAS) {
    const ctx = await browser.newContext({ viewport: v.viewport, deviceScaleFactor: v.dpr });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 });
    await rolarAteOFim(page);
    // esconde botões flutuantes e banners de cookie que poluem o print
    await page.addStyleTag({ content: '[class*="whats" i],[id*="whats" i],[class*="cookie" i]{display:none!important}' });
    const altura = Math.min(await page.evaluate(() => document.body.scrollHeight), v.max);
    await page.screenshot({ path: `${pasta}/site-${v.nome}.png`, clip: { x: 0, y: 0, width: v.viewport.width, height: altura }, fullPage: true });
    console.log(`ok ${slug} ${v.nome} (${altura}px)`);
    await ctx.close();
  }
}
await browser.close();
```

- [ ] **Step 2: Rodar para o Augusto**

Run: `cd site && node scripts/capturar-sites.mjs augusto-ribeiro`
Expected: `ok augusto-ribeiro desktop (...)` e `ok augusto-ribeiro mobile (...)`.

- [ ] **Step 3: Conferir visualmente**

Abra os dois PNGs com a ferramenta Read. Critérios: sem seções em branco (animações não disparadas), sem botão de WhatsApp ou cookie por cima, sem página de erro. Se aparecerem seções vazias, aumente o `setTimeout` de 120 para 250 e repita.

- [ ] **Step 4: Rodar os demais e conferir cada um**

Run: `cd site && node scripts/capturar-sites.mjs fred-soares tatiana-ferreira monique-meirelles geovane-santiago leavory`
Expected: 10 linhas `ok`. Se algum domínio não responder, rode `npx serve` na pasta do projeto em `@apps/<pasta>` e capture de `http://localhost:3000` (ajuste `ALVOS` só localmente, sem commitar a troca). Biokorpus não tem site no ar: fica sem `site` no frontmatter.

- [ ] **Step 5: Commit**

```bash
cd "/c/Users/Samuel/Documents/@apps/samuel-padua"
git add site/scripts/capturar-sites.mjs site/src/assets/casos
git commit -m "Script de captura dos sites dos clientes e capturas iniciais"
```

---

### Task 4: Template do case + case Augusto Ribeiro (com imagens provisórias)

**Files:**
- Create: `site/src/components/Etiquetas.astro`, `site/src/components/caso/Ficha.astro`, `site/src/components/caso/StyleGuide.astro`, `site/src/components/caso/DeviceFrame.astro`, `site/src/components/caso/Ecossistema.astro`, `site/src/components/caso/ProximoCaso.astro`, `site/src/components/CtaFinal.astro`, `site/src/pages/casos/[slug].astro`
- Create: `site/src/content/casos/augusto-ribeiro.md`, `site/src/assets/casos/augusto-ribeiro/logo.svg`, `site/public/fonts/casos/archivo-augusto.woff2`
- Test: `site/tests/e2e/caso.spec.ts`; Modify: `site/tests/e2e/qualidade.spec.ts` (PAGINAS)

**Interfaces:**
- Consumes: `getCasos()`, `Caso`, `proximo()`, `ROTULO_ENTREGA`, `ROTULO_CATEGORIA` (Task 2); `Base.astro`, `whatsappLink()` (Task 1); capturas (Task 3).
- Produces: `Etiquetas.astro` props `{ tipos: TipoEntrega[] }`; `DeviceFrame.astro` props `{ desktop: ImageMetadata; mobile: ImageMetadata; url: string; cliente: string }`; `CtaFinal.astro` props `{ titulo?: string }`; rota `/casos/<id>`.

- [ ] **Step 1: Teste e2e que falha**

`site/tests/e2e/caso.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test.describe('case Augusto Ribeiro', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/casos/augusto-ribeiro'); });

  test('mostra nome, metadados e as seções na ordem', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Dr. Augusto Ribeiro');
    await expect(page.getByText('Campinas/SP')).toBeVisible();
    const ids = await page.$$eval('main section[id]', (s) => s.map((x) => x.id));
    expect(ids).toEqual(['ficha', 'capa', 'cenario', 'style-guide', 'desafios', 'ecossistema', 'resultado', 'cta', 'proximo']);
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
```

(Enquanto houver só um case, `proximo` retorna ele mesmo; por isso este último teste só passa a partir da Task 6. Marque-o com `test.fixme` agora e remova o `fixme` na Task 6, Step 5.)

Run: `cd site && npm run e2e -- tests/e2e/caso.spec.ts`
Expected: FAIL — 404 em `/casos/augusto-ribeiro`.

- [ ] **Step 2: Copiar logo e fonte do cliente**

```bash
cd "/c/Users/Samuel/Documents/@apps/samuel-padua/site"
A="/c/Users/Samuel/Documents/@apps/jose-augusto"
cp "$A/logo-claro.svg" src/assets/casos/augusto-ribeiro/logo.svg
cp "$A/fonts/archivo.woff2" public/fonts/casos/archivo-augusto.woff2
```

Abra `logo-claro.svg` com Read para confirmar que é a versão para fundo escuro. Se não for, use `logo.svg`.

- [ ] **Step 3: Conteúdo do case (rascunho para Samuel revisar)**

Levante a paleta real em `@apps/jose-augusto/style.css` (`grep -oE -- "--[a-zA-Z0-9-]+: ?#[0-9a-fA-F]{6}" style.css`) e use os valores encontrados (já conhecidos: `#24473D`, `#D6F27F`, `#5E7A0E`). `site/src/content/casos/augusto-ribeiro.md`:

```md
---
cliente: Dr. Augusto Ribeiro
resumo: Marca, site e página de links para um fisioterapeuta especialista em coluna e dor em Campinas, pensados para quem chega com dor e precisa confiar rápido.
especialidade: Fisioterapia · coluna e dor
categoria: fisioterapia
cidade: Campinas/SP
ano: 2026
ordem: 1
destaque: true
tecnologia: HTML estático · SEO local · llms.txt
logo: ../../assets/casos/augusto-ribeiro/logo.svg
logoAlt: Logo do Dr. Augusto Ribeiro
capa: ../../assets/casos/augusto-ribeiro/site-desktop.png   # provisória até a Task 5
capaAlt: Site do Dr. Augusto Ribeiro
cores: { principal: "#D6F27F", fundo: "#24473D", texto: "#F4F6EF" }
paleta:
  - { nome: Verde profundo, hex: "#24473D" }
  - { nome: Lima, hex: "#D6F27F" }
  - { nome: Oliva, hex: "#5E7A0E" }
tipografia:
  - { nome: Archivo, uso: Títulos e texto, arquivo: /fonts/casos/archivo-augusto.woff2 }
cenario:
  titulo: Referência em coluna em Campinas. Invisível para quem procura no Google.
  texto: Os pacientes chegavam por indicação e pelo Instagram, mas quem pesquisava "fisioterapeuta para hérnia de disco em Campinas" não encontrava o Dr. Augusto. Faltava uma marca que transmitisse especialidade e um site que explicasse o tratamento antes da primeira consulta.
desafios:
  - Traduzir a especialidade em coluna e dor numa marca própria, longe do clichê de coluna vertebral azul.
  - Explicar hérnia de disco, ciático, lombar e cervical em linguagem de paciente.
  - Levar ao WhatsApp em um toque, com a mensagem já pronta.
  - Aparecer nas buscas locais e ser lido por ferramentas de IA.
resultado:
  titulo: Uma presença que explica antes de o paciente perguntar.
  texto: Marca, site e página de links falam a mesma língua. O paciente entende o tratamento, vê o consultório e chega ao WhatsApp já sabendo o que esperar.
site:
  url: https://www.draugustoribeiro.com.br/
  desktop: ../../assets/casos/augusto-ribeiro/site-desktop.png
  mobile: ../../assets/casos/augusto-ribeiro/site-mobile.png
entregas:
  - { tipo: marca, titulo: Identidade visual }
  - { tipo: site, titulo: Site institucional, link: "https://www.draugustoribeiro.com.br/" }
  - { tipo: links, titulo: Página de links para o Instagram }
  - { tipo: google, titulo: SEO local e dados estruturados }
---
```

> Os textos acima são rascunhos. Não invente métricas. Samuel revisa todos os textos na Task 6, Step 6.

- [ ] **Step 4: Componentes**

`site/src/components/Etiquetas.astro`:
```astro
---
import { ROTULO_ENTREGA, type TipoEntrega } from '../lib/casos';
interface Props { tipos: TipoEntrega[] }
const { tipos } = Astro.props;
---
<ul class="etiquetas">{tipos.map((t) => <li class="etiqueta">{ROTULO_ENTREGA[t]}</li>)}</ul>
<style>
  .etiquetas { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 0; padding: 0; }
  li { border: 1px solid var(--linha); border-radius: 999px; padding: .35em .9em; }
</style>
```

`site/src/components/caso/Ficha.astro`:
```astro
---
import { Image } from 'astro:assets';
import Etiquetas from '../Etiquetas.astro';
import type { Caso } from '../../lib/colecao';
interface Props { caso: Caso; numero: number }
const { caso, numero } = Astro.props;
const meta = [
  ['Ano', String(caso.ano)],
  ['Especialidade', caso.especialidade],
  ['Cidade', caso.cidade],
  ['Tecnologia', caso.tecnologia],
];
---
<section id="ficha" class="secao container ficha">
  <p class="etiqueta etiqueta--cor">Caso {String(numero).padStart(2, '0')}</p>
  <div class="ficha__topo">
    <h1 data-revela>{caso.cliente}</h1>
    <Image src={caso.logo} alt={caso.logoAlt} class="ficha__logo" width={220} />
  </div>
  <p class="ficha__resumo" data-revela>{caso.resumo}</p>
  <dl class="ficha__meta">
    {meta.map(([k, v]) => <div><dt class="etiqueta">{k}</dt><dd>{v}</dd></div>)}
    <div><dt class="etiqueta">Entregas</dt><dd><Etiquetas tipos={caso.entregas.map((e) => e.tipo)} /></dd></div>
  </dl>
</section>
<style>
  .ficha__topo { display: flex; justify-content: space-between; align-items: end; gap: 32px; margin-top: 16px; }
  .ficha__logo { width: clamp(120px, 16vw, 220px); height: auto; }
  .ficha__resumo { max-width: 62ch; margin-top: 32px; color: var(--texto-2); font-size: 1.2rem; }
  .ficha__meta { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 24px; margin: 56px 0 0; padding-top: 24px; border-top: 1px solid var(--linha); }
  dd { margin: 6px 0 0; }
  @media (max-width: 760px) { .ficha__topo { flex-direction: column-reverse; align-items: start; } }
</style>
```

`site/src/components/caso/StyleGuide.astro`:
```astro
---
import type { Caso } from '../../lib/colecao';
interface Props { caso: Caso }
const { caso } = Astro.props;
const fontes = caso.tipografia.filter((t) => t.arquivo);
const css = fontes.map((t) => `@font-face{font-family:"SG ${t.nome}";src:url(${t.arquivo}) format("woff2");font-weight:100 900;font-display:swap}`).join('');
---
<section id="style-guide" class="secao container">
  {css && <style is:inline set:html={css}></style>}
  <p class="etiqueta">Style Guide</p>
  <h2 data-revela>Marca</h2>
  <ul class="paleta">
    {caso.paleta.map((c) => (
      <li data-hex={c.hex}>
        <span class="amostra" style={`background:${c.hex}`}></span>
        <span>{c.nome}</span><span class="etiqueta">{c.hex}</span>
      </li>
    ))}
  </ul>
  <div class="tipos">
    {caso.tipografia.map((t) => (
      <div class="tipo" style={t.arquivo ? `font-family:"SG ${t.nome}", var(--f-texto)` : undefined}>
        <p class="tipo__aa">Aa</p>
        <p class="tipo__nome">{t.nome}</p>
        <p class="etiqueta">{t.uso}</p>
        <p class="tipo__alfabeto">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz 0123456789</p>
      </div>
    ))}
  </div>
</section>
<style>
  .paleta { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; list-style: none; padding: 0; margin: 40px 0 0; }
  .paleta li { display: grid; gap: 6px; }
  .amostra { aspect-ratio: 4 / 3; border-radius: var(--raio); border: 1px solid var(--linha); }
  .tipos { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; margin-top: 48px; }
  .tipo { padding: 32px; border: 1px solid var(--linha); border-radius: var(--raio); background: var(--fundo-2); }
  .tipo__aa { font-size: clamp(4rem, 10vw, 8rem); line-height: 1; font-weight: 700; color: var(--cor-cliente); }
  .tipo__nome { font-size: 1.5rem; margin-top: 12px; }
  .tipo__alfabeto { margin-top: 16px; color: var(--texto-2); word-break: break-all; }
</style>
```

`site/src/components/caso/DeviceFrame.astro`:
```astro
---
import { Image } from 'astro:assets';
interface Props { desktop: ImageMetadata; mobile: ImageMetadata; url: string; cliente: string }
const { desktop, mobile, url, cliente } = Astro.props;
const dominio = new URL(url).hostname.replace(/^www\./, '');
---
<div class="molduras">
  <figure class="moldura moldura--desktop">
    <div class="moldura__barra" aria-hidden="true"><span></span><span></span><span></span><p>{dominio}</p></div>
    <div class="moldura__tela" tabindex="0" aria-label={`Site de ${cliente}, role para ver a página inteira`}>
      <Image src={desktop} alt={`Página inicial do site de ${cliente} no computador`} widths={[720, 1080, 1440]} sizes="(max-width: 900px) 100vw, 70vw" />
    </div>
  </figure>
  <figure class="moldura moldura--mobile">
    <div class="moldura__tela" tabindex="0" aria-label={`Site de ${cliente} no celular, role para ver`}>
      <Image src={mobile} alt={`Site de ${cliente} no celular`} widths={[390, 780]} sizes="300px" />
    </div>
  </figure>
  <a class="btn molduras__link" href={url} target="_blank" rel="noopener">Ver site ao vivo ↗</a>
</div>
<style>
  .molduras { position: relative; display: grid; grid-template-columns: 1fr auto; gap: 32px; align-items: end; }
  .moldura { margin: 0; border: 1px solid var(--linha); border-radius: 14px; overflow: hidden; background: var(--fundo-3); box-shadow: 0 40px 80px rgba(0,0,0,.45); }
  .moldura__barra { display: flex; align-items: center; gap: 6px; padding: 10px 14px; border-bottom: 1px solid var(--linha); }
  .moldura__barra span { width: 10px; height: 10px; border-radius: 50%; background: var(--linha); }
  .moldura__barra p { margin-left: 12px; font-family: var(--f-mono); font-size: var(--t-mini); color: var(--texto-2); }
  .moldura__tela { overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
  .moldura--desktop .moldura__tela { height: min(70vh, 640px); }
  .moldura--mobile { width: 280px; border-radius: 36px; padding: 10px; }
  .moldura--mobile .moldura__tela { height: 560px; border-radius: 28px; }
  .molduras__link { grid-column: 1 / -1; justify-self: start; }
  @media (max-width: 900px) { .molduras { grid-template-columns: 1fr; } .moldura--mobile { display: none; } }
</style>
```

`site/src/components/caso/Ecossistema.astro`:
```astro
---
import { Image } from 'astro:assets';
import { ROTULO_ENTREGA } from '../../lib/casos';
import type { Caso } from '../../lib/colecao';
interface Props { caso: Caso }
const { caso } = Astro.props;
const extras = caso.entregas.filter((e) => e.tipo !== 'marca' && e.tipo !== 'site');
---
<section id="ecossistema" class="secao container">
  <p class="etiqueta">O ecossistema</p>
  <h2 data-revela>Tudo falando a mesma língua.</h2>
  <ol class="eco">
    {caso.entregas.map((e) => (
      <li class="eco__item" data-revela>
        <p class="etiqueta etiqueta--cor">{ROTULO_ENTREGA[e.tipo]}</p>
        <p class="eco__titulo">{e.titulo}</p>
        {e.link && <a href={e.link} target="_blank" rel="noopener">Ver ↗</a>}
      </li>
    ))}
  </ol>
  {extras.some((e) => e.imagem) && (
    <div class="eco__imagens">
      {extras.filter((e) => e.imagem).map((e) => (
        <figure><Image src={e.imagem!} alt={e.alt!} widths={[600, 1000]} sizes="(max-width: 760px) 100vw, 50vw" /><figcaption class="etiqueta">{e.titulo}</figcaption></figure>
      ))}
    </div>
  )}
</section>
<style>
  .eco { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1px; list-style: none; padding: 0; margin: 40px 0 0; background: var(--linha); border: 1px solid var(--linha); border-radius: var(--raio); overflow: hidden; }
  .eco__item { background: var(--fundo); padding: 28px; display: grid; gap: 10px; align-content: start; min-height: 180px; }
  .eco__titulo { font-family: var(--f-display); font-size: 1.35rem; font-weight: 700; line-height: 1.15; }
  .eco__item a { color: var(--cor-cliente); text-decoration: none; }
  .eco__imagens { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; margin-top: 32px; }
  figure { margin: 0; display: grid; gap: 10px; }
  figure img { border-radius: var(--raio); }
</style>
```

`site/src/components/caso/ProximoCaso.astro`:
```astro
---
import type { Caso } from '../../lib/colecao';
interface Props { prox: Caso }
const { prox } = Astro.props;
---
<section id="proximo" class="proximo" style={`--cor-prox:${prox.cores.principal};--fundo-prox:${prox.cores.fundo}`}>
  <a href={`/casos/${prox.id}`} class="container proximo__link">
    <span class="etiqueta">Próximo caso</span>
    <span class="proximo__nome">{prox.cliente} →</span>
    <span class="etiqueta">{prox.especialidade} · {prox.cidade}</span>
  </a>
</section>
<style>
  .proximo { background: var(--fundo-prox); color: #fff; }
  .proximo__link { display: grid; gap: 16px; padding-block: clamp(80px, 14vw, 180px); text-decoration: none; }
  .proximo__link .etiqueta { color: color-mix(in srgb, #fff 70%, transparent); }
  .proximo__nome { font-family: var(--f-display); font-weight: 800; font-size: var(--t-mega); line-height: .95; letter-spacing: -.03em; color: var(--cor-prox); transition: letter-spacing .5s var(--ease); }
  .proximo__link:hover .proximo__nome { letter-spacing: -.01em; }
</style>
```

`site/src/components/CtaFinal.astro`:
```astro
---
import { whatsappLink } from '../data/site';
interface Props { titulo?: string; id?: string }
const { titulo = 'Sua clínica pode ser o próximo caso.', id = 'cta' } = Astro.props;
---
<section id={id} class="secao container cta">
  <p class="etiqueta">Vamos conversar</p>
  <h2 data-revela>{titulo}</h2>
  <p class="cta__texto">Não precisa ter tudo pronto. Começamos por um diagnóstico da sua presença: marca, site, Google e Instagram.</p>
  <a class="btn btn--primario" href={whatsappLink('Olá, Samuel! Quero um diagnóstico da minha presença digital.')}>Quero um diagnóstico da minha presença</a>
</section>
<style>
  .cta { display: grid; gap: 24px; justify-items: start; }
  .cta h2 { font-size: var(--t-h1); max-width: 14ch; }
  .cta__texto { color: var(--texto-2); max-width: 52ch; }
</style>
```

- [ ] **Step 5: Página do case**

`site/src/pages/casos/[slug].astro`:
```astro
---
import { Image } from 'astro:assets';
import Base from '../../layouts/Base.astro';
import Ficha from '../../components/caso/Ficha.astro';
import StyleGuide from '../../components/caso/StyleGuide.astro';
import DeviceFrame from '../../components/caso/DeviceFrame.astro';
import Ecossistema from '../../components/caso/Ecossistema.astro';
import ProximoCaso from '../../components/caso/ProximoCaso.astro';
import CtaFinal from '../../components/CtaFinal.astro';
import { getCasos, type Caso } from '../../lib/colecao';
import { proximo } from '../../lib/casos';
import { SITE } from '../../data/site';

export async function getStaticPaths() {
  const casos = await getCasos();
  return casos.map((caso, i) => ({ params: { slug: caso.id }, props: { caso, prox: proximo(casos, caso.id), numero: i + 1 } }));
}

interface Props { caso: Caso; prox: Caso; numero: number }
const { caso, prox, numero } = Astro.props;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: `${caso.cliente} — case`,
  description: caso.resumo,
  creator: { '@type': 'Person', name: SITE.nome, url: SITE.url },
  dateCreated: String(caso.ano),
  url: `${SITE.url}/casos/${caso.id}`,
};
---
<Base title={`${caso.cliente} — Case · Samuel Pádua`} description={caso.resumo} corCliente={caso.cores.principal} ogImage={caso.capa.src} jsonLd={jsonLd}>
  <Ficha caso={caso} numero={numero} />

  <section id="capa" class="capa">
    <Image src={caso.capa} alt={caso.capaAlt} widths={[800, 1400, 2000]} sizes="100vw" loading="eager" fetchpriority="high" />
  </section>

  <section id="cenario" class="secao container texto-tese">
    <p class="etiqueta">O cenário</p>
    <h2 data-revela>{caso.cenario.titulo}</h2>
    <p>{caso.cenario.texto}</p>
  </section>

  <StyleGuide caso={caso} />

  {caso.aplicacoes.length > 0 && (
    <div class="container aplicacoes">
      {caso.aplicacoes.map((a) => <Image src={a.imagem} alt={a.alt} widths={[700, 1200]} sizes="(max-width: 760px) 100vw, 50vw" data-revela />)}
    </div>
  )}

  <section id="desafios" class="secao container">
    <p class="etiqueta">Desafios</p>
    <h2 data-revela>O que precisava resolver</h2>
    <ol class="desafios">{caso.desafios.map((d) => <li data-revela>{d}</li>)}</ol>
    {caso.site && <DeviceFrame desktop={caso.site.desktop} mobile={caso.site.mobile} url={caso.site.url} cliente={caso.cliente} />}
  </section>

  <Ecossistema caso={caso} />

  <section id="resultado" class="secao container texto-tese">
    <p class="etiqueta">Resultados</p>
    <h2 data-revela>{caso.resultado.titulo}</h2>
    <p>{caso.resultado.texto}</p>
    {caso.depoimento && (
      <blockquote class="depo"><p>“{caso.depoimento.texto}”</p><footer class="etiqueta">{caso.depoimento.autor} · Avaliação no Google</footer></blockquote>
    )}
  </section>

  <CtaFinal />
  <ProximoCaso prox={prox} />
</Base>

<style>
  .capa img { width: 100%; max-height: 92vh; object-fit: cover; }
  .texto-tese { display: grid; gap: 24px; max-width: 980px; }
  .texto-tese > p:not(.etiqueta) { color: var(--texto-2); font-size: 1.2rem; max-width: 62ch; }
  .aplicacoes { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; }
  .aplicacoes img { border-radius: var(--raio); width: 100%; }
  .desafios { counter-reset: d; list-style: none; padding: 0; margin: 40px 0 64px; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px; }
  .desafios li { counter-increment: d; padding-top: 20px; border-top: 1px solid var(--linha); }
  .desafios li::before { content: counter(d, decimal-leading-zero); display: block; font-family: var(--f-mono); color: var(--cor-cliente); margin-bottom: 10px; }
  .depo { margin: 24px 0 0; padding: 32px; border-left: 3px solid var(--cor-cliente); background: var(--fundo-2); border-radius: 0 var(--raio) var(--raio) 0; display: grid; gap: 12px; font-size: 1.2rem; }
</style>
```

- [ ] **Step 6: Incluir a página no teste de qualidade**

Em `site/tests/e2e/qualidade.spec.ts`, troque `const PAGINAS = ['/'];` por `const PAGINAS = ['/', '/casos/augusto-ribeiro'];`.

- [ ] **Step 7: Rodar**

Run: `cd site && npm run e2e -- tests/e2e/caso.spec.ts tests/e2e/qualidade.spec.ts`
Expected: PASS (exceto o `fixme`, reportado como skipped).

- [ ] **Step 8: Conferência visual**

Com `npm run preview` rodando, tire screenshots de `/casos/augusto-ribeiro` em 1440 e 390 px com Playwright e abra com Read. Critérios: nada vazando da tela no mobile, molduras legíveis, cor do cliente presente em etiquetas e no bloco de depoimento. Ajuste o CSS até ficar bom.

- [ ] **Step 9: Commit**

```bash
cd "/c/Users/Samuel/Documents/@apps/samuel-padua"
git add site/src site/public/fonts/casos site/tests
git commit -m "Template do case e case do Dr. Augusto Ribeiro"
```

---

### Task 5: Imagens do Magnific para o Augusto + validação do formato com Samuel

**Files:**
- Create: `site/scripts/svg-para-png.mjs`
- Create: `site/src/assets/casos/augusto-ribeiro/capa.webp`, `aplicacao-1.webp`, `aplicacao-2.webp`
- Modify: `site/src/content/casos/augusto-ribeiro.md` (capa e aplicacoes)

**Interfaces:**
- Consumes: logo do cliente (Task 4).
- Produces: prompts aprovados (registrar em `site/scripts/prompts-magnific.md`) para reutilizar na Task 6.

- [ ] **Step 1: Rasterizar o logo (referência do Magnific precisa de PNG)**

`site/scripts/svg-para-png.mjs`:
```js
// Uso: node scripts/svg-para-png.mjs <entrada.svg> <saida.png> [largura=1600] [fundo=#ffffff]
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
const [, , entrada, saida, largura = '1600', fundo = '#ffffff'] = process.argv;
const svg = await readFile(entrada, 'utf8');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(largura), height: Number(largura) } });
await page.setContent(`<html><body style="margin:0;background:${fundo};display:grid;place-items:center;height:100vh">${svg.replace('<svg', '<svg style="width:80%;height:auto"')}</body></html>`);
await page.screenshot({ path: saida });
await browser.close();
console.log(`ok ${saida}`);
```

Run: `cd site && node scripts/svg-para-png.mjs "/c/Users/Samuel/Documents/@apps/jose-augusto/logo.svg" "$TEMP/augusto-logo.png"`
(fora do repositório; abrir com Read para conferir.)

- [ ] **Step 2: Preparar o Magnific**

Carregar via ToolSearch: `select:mcp__magnific__folders_list,mcp__magnific__folders_create,mcp__magnific__creations_upload_image,mcp__magnific__images_generate,mcp__magnific__creations_wait,mcp__magnific__creations_read,mcp__magnific__creations_get,mcp__magnific__creations_register_download,mcp__magnific__account_balance`.
- `account_balance` → anotar o saldo inicial.
- `folders_list` com nome "Portfólio site"; se não existir, `folders_create`.
- `creations_upload_image` com o PNG do logo (na pasta).

- [ ] **Step 3: Gerar testes em 1K**

`images_generate` com `model: "imagen-nano-banana-2-1"`, `resolution: "1k"`, referência ao logo enviado (tipo `product`), pasta "Portfólio site". Três prompts (troque as cores pelas do case):

1. Capa (16:9):
```
Editorial photograph of a modern physiotherapy practice reception in the evening, dark walls, the exact logo from the reference image mounted as a softly backlit sign on the wall, accent light in lime #D6F27F and deep green #24473D, treatment table blurred in the background, shallow depth of field, premium and calm, no people, no other text or letters anywhere.
```
2. Papelaria (4:3):
```
Top-down flat lay on dark stone: business card, appointment card and prescription pad printed with the exact logo from the reference image, brand colors deep green #24473D and lime #D6F27F, soft directional studio light, realistic paper texture, no people, no other text besides the logo.
```
3. Aplicação (4:3):
```
Close-up of a folded dark green #24473D physiotherapy polo shirt with the exact logo from the reference image embroidered on the chest in lime #D6F27F, on a wooden treatment-room shelf with a rolled resistance band, soft daylight, no people, no other text.
```

`creations_wait` e `creations_read` em cada um. **Critério de aceite:** logo idêntico ao da referência (forma e grafia), nenhum texto inventado, nenhuma pessoa, ambiente crível. Rejeitado → ajuste o prompt e gere de novo em 1K.

- [ ] **Step 4: Gerar finais em 2K e baixar**

Repita os prompts aprovados com `resolution: "2k"`. Baixe (`creations_get`/`creations_register_download` dão a URL), converta para webp com qualidade 82 e salve:
```bash
cd site/src/assets/casos/augusto-ribeiro
curl -sL "<url-capa>" -o capa.png && ffmpeg -y -loglevel error -i capa.png -c:v libwebp -quality 82 capa.webp && rm capa.png
# idem aplicacao-1.webp (papelaria) e aplicacao-2.webp (camisa)
```
Abra cada webp com Read. `account_balance` → registrar créditos gastos.

- [ ] **Step 5: Atualizar o frontmatter**

```yaml
capa: ../../assets/casos/augusto-ribeiro/capa.webp
capaAlt: Recepção de consultório com o logo do Dr. Augusto Ribeiro iluminado na parede
aplicacoes:
  - { imagem: ../../assets/casos/augusto-ribeiro/aplicacao-1.webp, alt: Cartão de visita, cartão de retorno e receituário com a marca do Dr. Augusto Ribeiro }
  - { imagem: ../../assets/casos/augusto-ribeiro/aplicacao-2.webp, alt: Camisa polo verde com o logo do Dr. Augusto Ribeiro bordado }
```
Remova o comentário `# provisória`.

- [ ] **Step 6: Registrar prompts aprovados**

Crie `site/scripts/prompts-magnific.md` com os 3 prompts finais (com `{COR_1}`, `{COR_2}`, `{ESPECIALIDADE}` no lugar das cores e da especialidade) e o custo real.

- [ ] **Step 7: Rodar testes e commit**

Run: `cd site && npm run e2e -- tests/e2e/caso.spec.ts tests/e2e/qualidade.spec.ts` → PASS.
```bash
cd "/c/Users/Samuel/Documents/@apps/samuel-padua"
git add site/scripts/svg-para-png.mjs site/scripts/prompts-magnific.md site/src/assets/casos/augusto-ribeiro site/src/content/casos/augusto-ribeiro.md
git commit -m "Imagens do case Augusto Ribeiro geradas no Magnific"
```

- [ ] **Step 8: CHECKPOINT com Samuel**

Mostrar a Samuel screenshots desktop e mobile do case completo, o custo em créditos e os textos. **Não seguir para a Task 6 sem aprovação do formato.** Ajustes pedidos entram aqui (template, prompts, tom).

---

### Task 6: Os outros seis cases

**Files:**
- Create: `site/src/content/casos/{fred-soares,tatiana-ferreira,monique-meirelles,geovane-santiago,biokorpus,leavory}.md`
- Create: `site/src/assets/casos/<slug>/{logo.svg,capa.webp,aplicacao-*.webp}`, fontes em `site/public/fonts/casos/`
- Modify: `site/tests/e2e/caso.spec.ts` (remover `fixme`), `site/tests/e2e/qualidade.spec.ts` (PAGINAS)

**Interfaces:**
- Consumes: template e schema (Tasks 2 e 4), capturas (Task 3), prompts aprovados (Task 5).

Fontes de material por case (ler antes de escrever; textos são rascunhos para revisão):

| Slug | ordem | categoria | Logo para fundo escuro | Paleta/fontes | Textos |
|---|---|---|---|---|---|
| `fred-soares` | 2 | fisioterapia | `ID-visual-portfolio/assets/dr-fred/logo-branco.svg` | `:root` de `ID-visual-portfolio/dr-fred.html` (noite #252540, sinal #C71E30…); fonte `archivo-wdth.woff2` | `ID-visual-portfolio/dr-fred.html`, `@apps/dr-fred/index.html` (João Pessoa/PB) |
| `tatiana-ferreira` | 3 | fisioterapia | `ID-visual-portfolio/assets/dra-tatiana/logo-branco.svg` | `:root` de `dra-tatiana.html`; Plus Jakarta Sans + IBM Plex Mono | `dra-tatiana.html`, `@apps/dra-tatiana` (Ibitinga/SP); depoimento: "Ele fez o meu site, minha logo, Google meu negócios!! Super indico!! Trabalho perfeito!! Eu amei!!! 😉" — Tatiana Jorgete Ferreira |
| `monique-meirelles` | 4 | fisioterapia | `ID-visual-portfolio/assets/monique-meirelles/logo-completo-branco.svg` | `:root` de `monique-meirelles.html` (marinho #1D476D, linho #F4EFE7…); Fraunces + Figtree | `monique-meirelles.html`, `@apps/monique-meirelles` (Paraty e Angra dos Reis/RJ); depoimento: "Samuel realizou um Ótimo trabalho, meu site ficou lindo." — Monique Meirelles |
| `geovane-santiago` | 5 | fisioterapia | `@apps/geovane-santiago-lp/logo-claro.svg` | `@apps/geovane-santiago/identidade-visual.md` — **paleta não aprovada pelo cliente**: usar a do site no ar e marcar no PR/relato | `identidade-visual.md`, `@apps/geovane-santiago-lp` (Ourinhos/SP); entrega extra `sistema`: agendamento online |
| `biokorpus` | 6 | clinica | `@apps/Biokorpus/Estudo/logotipo/biokorpus-logo-horizontal-cormorant-sobre-ardosia.svg` (conferir versão final em `Estudo/`) | `Biokorpus/Estudo/estudo-identidade.html` | `Escopo - Biokorpus.md`, `Reunião de apresentação - 2026-11-17.md` (Passos/MG; clínica desde 2016; marcas pessoais Karen e Paula). Sem `site` no frontmatter. Entregas: `marca`, `landing` |
| `leavory` | 1 | fora-da-saude, `foraDaSaude: true` | `@apps/leavory/site/ds/wordmark.svg` | `@apps/leavory/README.md` (vermelho, preto e branco; conferir hex em `site/`) | `README.md` (SaaS de segurança); cidade: "Remoto" |

Para cada case, nesta ordem (um commit por case):

- [ ] **Step 1: Copiar logo e fontes**, conferindo o logo com Read (versão legível sobre fundo escuro).
- [ ] **Step 2: Escrever o `.md`** seguindo exatamente o formato de `augusto-ribeiro.md` (todos os campos do schema). `destaque: true` para fred-soares, tatiana-ferreira e monique-meirelles (com o Augusto, são 4 na home). Sem métricas inventadas; depoimento só os listados acima.
- [ ] **Step 3: Imagens no Magnific** com `scripts/prompts-magnific.md`: 1 capa + 2 aplicações, teste em 1K, final em 2K, mesmo critério de aceite da Task 5. Para Leavory, troque o ambiente de consultório por um escritório de tecnologia escuro. Checar `account_balance` depois de cada case; **se o total gasto no projeto passar de 3.000 créditos, parar e avisar Samuel.**
- [ ] **Step 4: Adicionar o slug a `PAGINAS`** em `qualidade.spec.ts`, rodar `npm run e2e -- tests/e2e/qualidade.spec.ts` (PASS) e fazer commit:
```bash
git add site/src/content/casos/<slug>.md site/src/assets/casos/<slug> site/public/fonts/casos site/tests/e2e/qualidade.spec.ts
git commit -m "Case <Cliente>"
```

Depois dos seis:

- [ ] **Step 5: Remover o `test.fixme`** do teste "próximo caso" em `caso.spec.ts` (troque por `test`). Run: `npm run e2e -- tests/e2e/caso.spec.ts` → PASS. Commit: `git add site/tests/e2e/caso.spec.ts && git commit -m "Ativa teste de próximo caso"`.
- [ ] **Step 6: CHECKPOINT de textos** — gerar `docs/superpowers/revisao-textos-cases.md` (fora de `site/`) com, por case: cenário, desafios, resultado e resumo, para Samuel revisar de uma vez. Aplicar as correções dele nos `.md` e commitar.

---

### Task 7: Página de portfólio com filtro

**Files:**
- Create: `site/src/components/CasoCard.astro`, `site/src/scripts/filtro.ts`, `site/src/pages/portfolio.astro`
- Test: `site/tests/e2e/portfolio.spec.ts`; Modify: `qualidade.spec.ts` (PAGINAS += `/portfolio`)

**Interfaces:**
- Consumes: `getCasos()`, `tiposDeEntrega()`, `ROTULO_ENTREGA`, `ROTULO_CATEGORIA`, `Etiquetas.astro`.
- Produces: `CasoCard.astro` props `{ caso: Caso; grande?: boolean }` com `data-categoria` e `data-entregas` (tipos separados por espaço) no elemento raiz `.card`; usado também na home (Task 8).

- [ ] **Step 1: Teste que falha**

`site/tests/e2e/portfolio.spec.ts`:
```ts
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
```
Run: `npm run e2e -- tests/e2e/portfolio.spec.ts` → FAIL (404).

- [ ] **Step 2: Card**

`site/src/components/CasoCard.astro`:
```astro
---
import { Image } from 'astro:assets';
import Etiquetas from './Etiquetas.astro';
import type { Caso } from '../lib/colecao';
interface Props { caso: Caso; grande?: boolean }
const { caso, grande = false } = Astro.props;
const tipos = caso.entregas.map((e) => e.tipo);
---
<a href={`/casos/${caso.id}`} class:list={['card', { 'card--grande': grande }]} data-id={caso.id} data-categoria={caso.categoria} data-entregas={tipos.join(' ')} style={`--cc:${caso.cores.principal};--cf:${caso.cores.fundo}`} data-revela>
  <div class="card__img"><Image src={caso.capa} alt={caso.capaAlt} widths={[600, 1000, 1400]} sizes={grande ? '(max-width: 760px) 100vw, 66vw' : '(max-width: 760px) 100vw, 33vw'} /></div>
  <div class="card__info">
    <Image src={caso.logo} alt={caso.logoAlt} class="card__logo" width={140} />
    <p class="etiqueta">{caso.cidade} · {caso.ano}</p>
    <Etiquetas tipos={tipos} />
  </div>
</a>
<style>
  .card { display: grid; gap: 18px; text-decoration: none; padding: 14px; border-radius: calc(var(--raio) + 6px); border: 1px solid var(--linha); background: var(--fundo-2); transition: background .5s var(--ease), border-color .5s var(--ease); }
  .card[hidden] { display: none; }
  .card__img { overflow: hidden; border-radius: var(--raio); aspect-ratio: 4 / 3; }
  .card--grande .card__img { aspect-ratio: 16 / 10; }
  .card__img img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s var(--ease); }
  .card__info { display: grid; gap: 10px; padding: 4px 6px 8px; }
  .card__logo { height: 36px; width: auto; }
  .card:hover { background: var(--cf); border-color: var(--cc); }
  .card:hover :global(.etiqueta) { color: var(--cc); }
  @media (prefers-reduced-motion: no-preference) { .card:hover .card__img img { transform: scale(1.04); } }
</style>
```

- [ ] **Step 3: Script do filtro**

`site/src/scripts/filtro.ts`:
```ts
const raiz = document.querySelector<HTMLElement>('[data-filtros]');
if (raiz) {
  const botoes = [...raiz.querySelectorAll<HTMLButtonElement>('button[data-filtro]')];
  const cards = [...document.querySelectorAll<HTMLElement>('.card')];
  const divisor = document.querySelector<HTMLElement>('[data-divisor]');
  const contador = document.querySelector<HTMLElement>('[data-contador]');

  const aplicar = (filtro: string) => {
    let n = 0;
    for (const card of cards) {
      const [campo, valor] = filtro.split(':');
      const ok = filtro === 'todos'
        || (campo === 'entrega' && (card.dataset.entregas ?? '').split(' ').includes(valor))
        || (campo === 'categoria' && card.dataset.categoria === valor);
      card.hidden = !ok;
      if (ok) n++;
    }
    if (divisor) divisor.hidden = !cards.some((c) => !c.hidden && c.dataset.categoria === 'fora-da-saude');
    if (contador) contador.textContent = `${n} ${n === 1 ? 'caso' : 'casos'}`;
    botoes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtro === filtro)));
  };

  botoes.forEach((b) => b.addEventListener('click', () => aplicar(b.dataset.filtro!)));
  raiz.hidden = false;
}
```

- [ ] **Step 4: Página**

`site/src/pages/portfolio.astro`:
```astro
---
import Base from '../layouts/Base.astro';
import CasoCard from '../components/CasoCard.astro';
import CtaFinal from '../components/CtaFinal.astro';
import { getCasos } from '../lib/colecao';
import { tiposDeEntrega, ROTULO_ENTREGA, ROTULO_CATEGORIA } from '../lib/casos';

const casos = await getCasos();
const saude = casos.filter((c) => !c.foraDaSaude);
const fora = casos.filter((c) => c.foraDaSaude);
const categorias = [...new Set(saude.map((c) => c.categoria))] as (keyof typeof ROTULO_CATEGORIA)[];
const entregas = tiposDeEntrega(casos);
---
<Base title="Casos — Samuel Pádua" description="Marcas, sites e presença digital criados para fisioterapeutas, médicos e clínicas.">
  <section class="secao container topo-port">
    <p class="etiqueta">Portfólio</p>
    <h1 data-revela>Casos</h1>
    <p class="sub">Marcas, sites e presença no Google para profissionais de saúde. Cada caso mostra tudo o que foi entregue.</p>
    <p class="etiqueta" data-contador>{casos.length} casos</p>
    <div class="filtros" data-filtros hidden>
      <button type="button" data-filtro="todos" aria-pressed="true">Todos</button>
      {categorias.map((c) => <button type="button" data-filtro={`categoria:${c}`} aria-pressed="false">{ROTULO_CATEGORIA[c]}</button>)}
      {entregas.map((t) => <button type="button" data-filtro={`entrega:${t}`} aria-pressed="false">{ROTULO_ENTREGA[t]}</button>)}
    </div>
  </section>

  <section class="container grade">
    {saude.map((c, i) => <CasoCard caso={c} grande={i % 3 === 0} />)}
  </section>

  {fora.length > 0 && (
    <section class="container fora">
      <p class="etiqueta divisor" data-divisor="fora">Fora da saúde</p>
      <div class="grade">{fora.map((c) => <CasoCard caso={c} />)}</div>
    </section>
  )}

  <CtaFinal />
</Base>
<script>import '../scripts/filtro.ts';</script>
<style>
  .topo-port { display: grid; gap: 20px; }
  .topo-port h1 { font-size: var(--t-mega); }
  .sub { color: var(--texto-2); max-width: 56ch; font-size: 1.2rem; }
  .filtros { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .filtros button { font: inherit; color: var(--texto-2); background: none; border: 1px solid var(--linha); border-radius: 999px; padding: .55em 1.1em; cursor: pointer; }
  .filtros button[aria-pressed="true"] { background: var(--acento); color: var(--fundo); border-color: transparent; }
  .grade { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .grade :global(.card--grande) { grid-column: span 2; }
  .fora { margin-top: 96px; }
  .divisor { padding-bottom: 16px; margin-bottom: 24px; border-bottom: 1px solid var(--linha); }
  .divisor[hidden] { display: none; }
  @media (max-width: 900px) { .grade { grid-template-columns: 1fr; } .grade :global(.card--grande) { grid-column: auto; } }
</style>
```

- [ ] **Step 5: Rodar**

Adicione `'/portfolio'` a `PAGINAS`. Run: `npm run e2e -- tests/e2e/portfolio.spec.ts tests/e2e/qualidade.spec.ts` → PASS.

- [ ] **Step 6: Commit**

```bash
git add site/src/components/CasoCard.astro site/src/scripts/filtro.ts site/src/pages/portfolio.astro site/tests/e2e
git commit -m "Página de portfólio com filtro por categoria e entrega"
```

---

### Task 8: Home (incluindo foto do Samuel)

**Files:**
- Create: `site/src/data/depoimentos.ts`, `site/src/components/Servicos.astro`, `site/src/components/Depoimentos.astro`, `site/src/components/Faq.astro`, `site/src/assets/samuel/samuel.webp`, `site/src/assets/home/hero.webp`
- Modify: `site/src/pages/index.astro` (substitui o provisório)
- Test: `site/tests/e2e/home.spec.ts`

**Interfaces:**
- Consumes: `CasoCard`, `CtaFinal`, `getCasos()`, `whatsappLink()`.
- Produces: `DEPOIMENTOS: { texto: string; autor: string }[]`.

- [ ] **Step 1: Teste que falha**

`site/tests/e2e/home.spec.ts`:
```ts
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
```
Run → FAIL.

- [ ] **Step 2: Recortar e preparar a foto do Samuel**

Origem: `C:\Users\Samuel\Pictures\samu-perfil1.png` (1696×2170). Recorte 4:5 do peito para cima, com o rosto no terço superior esquerdo e os monitores à direita:
```bash
mkdir -p site/src/assets/samuel
ffmpeg -y -loglevel error -i "C:/Users/Samuel/Pictures/samu-perfil1.png" -vf "crop=1440:1800:256:600" -c:v libwebp -quality 85 site/src/assets/samuel/samuel.webp
```
Abra com Read. Critérios: rosto inteiro com folga acima do cabelo, ombros inteiros, pelo menos um monitor visível, sem cortar a testa. Ajuste `crop=L:A:X:Y` (mantendo L:A = 4:5) até ficar bom.

- [ ] **Step 3: Visual do hero (Magnific, 1 imagem final)**

Prompt (16:9, teste 1K, final 2K, sem referência):
```
Abstract dark macro photograph of translucent glass vertebra-like forms stacked in a gentle curve, deep black background, thin rim light in electric green #2CF5A0, subtle volumetric haze, cinematic, minimal, no text, no people.
```
Aceite: nada que pareça clichê médico (estetoscópio, cruz) e nenhum texto. Converter para `site/src/assets/home/hero.webp` (qualidade 80).

- [ ] **Step 4: Dados e componentes**

`site/src/data/depoimentos.ts` (copiados do site atual, sem editar o texto):
```ts
export const DEPOIMENTOS = [
  { autor: 'Paula Rezende', texto: 'Fiz meu site com o Samuel e ficou excelente! Ele é muito solicito, paciente e entendeu exatamente o que eu precisava! Indico muito o trabalho dele!' },
  { autor: 'Thay Dominick', texto: 'Um profissional muitooo atencioso e caprichoso. Todo o processo da criação do site foi tranquilo e entregue dentro do prazo! Estou muito satisfeita com a entrega. O site ficou melhor do que eu imaginava 💗' },
  { autor: 'Dr George Jacques', texto: 'Experiência fantástica! Samuel é um profissional que consegue captar exatamente o que o cliente precisa, além de prestar um suporte excelente mesmo após todo o processo finalizado. Estou muito satisfeito com o trabalho que foi realizado, recomendo muito!' },
  { autor: 'Tatiana Jorgete Ferreira', texto: 'Ele fez o meu site, minha logo, Google meu negócios!! Super indico!! Trabalho perfeito!! Eu amei!!! 😉' },
  { autor: 'Monique Meirelles', texto: 'Samuel realizou um Ótimo trabalho, meu site ficou lindo.' },
  { autor: 'Eder Marcos', texto: 'Parabéns pelo excelente trabalho! O site ficou muito bem estruturado, profissional e exatamente como eu imaginava.' },
  { autor: 'Erik Tafuri', texto: 'O Samuca é um dos caras mais profissionais e dedicados que ja trabalhei. Recomendo seu trabalho com tranquilidade! Parabéns!' },
  { autor: 'Usama Khuri', texto: 'Grande Samuka, sempre fazendo um ótimo trabalho aqui pra Commerceplus! Muito talentoso, honesto, comprometido e pontual. A parceria já faz mais de 2 anos. Sucesso Samuka!!' },
  { autor: 'Pedro Cerqueira', texto: 'Excelente profissional! Desenvolveu um ótimo trabalho para a minha empresa. Recomendo!' },
  { autor: 'Celiane Velasque', texto: 'Muito bom, recomendo!!' },
] as const;
```

`site/src/components/Servicos.astro`:
```astro
---
const SERVICOS = [
  { titulo: 'Sites e landing pages', texto: 'Site institucional ou página de um tratamento específico, escrito na língua do paciente e pensado para levar ao WhatsApp.' },
  { titulo: 'Identidade visual', texto: 'Logo, paleta, tipografia e manual de marca. Uma imagem que transmite especialidade antes da primeira consulta.' },
  { titulo: 'Sistemas e CRM', texto: 'Agendamento online, cadastro de pacientes e painéis simples para a rotina da clínica.' },
  { titulo: 'Kit de presença', texto: 'Templates de Instagram, página de links e materiais para pedir avaliações no Google, tudo com a sua marca.' },
  { titulo: 'SEO, Google e IA', texto: 'Perfil do Google Meu Negócio, SEO local e dados estruturados para ser encontrado no Google e citado por ferramentas de IA.' },
];
---
<section id="servicos" class="secao container">
  <p class="etiqueta">Serviços</p>
  <h2 data-revela>Tudo o que a sua presença precisa, com a mesma assinatura.</h2>
  <div class="lista">
    {SERVICOS.map((s, i) => (
      <details name="servicos" open={i === 0}>
        <summary><span class="etiqueta">{String(i + 1).padStart(2, '0')}</span><span class="tit">{s.titulo}</span><span class="mais" aria-hidden="true">+</span></summary>
        <p>{s.texto}</p>
      </details>
    ))}
  </div>
</section>
<style>
  .lista { margin-top: 48px; border-top: 1px solid var(--linha); }
  details { border-bottom: 1px solid var(--linha); }
  summary { display: grid; grid-template-columns: 56px 1fr auto; align-items: center; gap: 16px; padding: 28px 0; cursor: pointer; list-style: none; }
  summary::-webkit-details-marker { display: none; }
  .tit { font-family: var(--f-display); font-weight: 700; font-size: var(--t-h3); }
  .mais { font-size: 2rem; color: var(--acento); transition: transform .3s var(--ease); }
  details[open] .mais { transform: rotate(45deg); }
  details p { padding: 0 0 28px 72px; color: var(--texto-2); max-width: 70ch; }
</style>
```

`site/src/components/Depoimentos.astro`:
```astro
---
import { DEPOIMENTOS } from '../data/depoimentos';
---
<section id="depoimentos" class="secao container">
  <p class="etiqueta">Avaliações no Google</p>
  <h2 data-revela>O que dizem sobre o trabalho</h2>
  <ul class="depos">
    {DEPOIMENTOS.map((d) => (
      <li data-revela><blockquote><p>“{d.texto}”</p><footer class="etiqueta">{d.autor}</footer></blockquote></li>
    ))}
  </ul>
</section>
<style>
  .depos { columns: 3 300px; column-gap: 24px; list-style: none; padding: 0; margin: 48px 0 0; }
  li { break-inside: avoid; margin-bottom: 24px; }
  blockquote { margin: 0; padding: 28px; background: var(--fundo-2); border: 1px solid var(--linha); border-radius: var(--raio); display: grid; gap: 16px; }
</style>
```

`site/src/components/Faq.astro`:
```astro
---
const FAQ = [
  { p: 'Quanto tempo leva?', r: 'Um site leva em média de 15 a 20 dias úteis. Marca e site juntos, de 4 a 6 semanas. O prazo exato sai no diagnóstico.' },
  { p: 'Quanto custa?', r: 'Depende do que a sua presença precisa. Depois do diagnóstico você recebe uma proposta fechada, sem surpresas.' },
  { p: 'Hospedagem e domínio estão inclusos?', r: 'O primeiro ano de hospedagem e domínio vem incluso. Depois, o domínio custa cerca de R$ 40 por ano e a manutenção é opcional.' },
  { p: 'Preciso ter uma marca antes do site?', r: 'Não. Dá para criar a marca e o site juntos, ou usar a sua marca atual se ela já funcionar bem.' },
  { p: 'Vocês cuidam do Google Meu Negócio?', r: 'Sim. Configuro ou reviso o perfil, e entrego materiais para você pedir avaliações aos pacientes.' },
  { p: 'Atende só fisioterapeutas?', r: 'O foco é saúde: fisioterapeutas, médicos, clínicas e profissionais da área.' },
];
---
<section id="faq" class="secao container">
  <p class="etiqueta">Dúvidas</p>
  <h2 data-revela>Perguntas frequentes</h2>
  <div class="lista">
    {FAQ.map((f) => <details><summary>{f.p}<span aria-hidden="true">+</span></summary><p>{f.r}</p></details>)}
  </div>
</section>
<style>
  .lista { margin-top: 40px; border-top: 1px solid var(--linha); max-width: 900px; }
  details { border-bottom: 1px solid var(--linha); }
  summary { display: flex; justify-content: space-between; gap: 16px; padding: 24px 0; cursor: pointer; list-style: none; font-size: 1.2rem; font-weight: 600; }
  summary::-webkit-details-marker { display: none; }
  summary span { color: var(--acento); }
  details p { padding-bottom: 24px; color: var(--texto-2); max-width: 65ch; }
</style>
```

> Confirmar com Samuel os prazos e a frase de hospedagem do FAQ no checkpoint da Task 10 (vieram do escopo Biokorpus e podem variar).

- [ ] **Step 5: Página**

`site/src/pages/index.astro`:
```astro
---
import { Image } from 'astro:assets';
import Base from '../layouts/Base.astro';
import CasoCard from '../components/CasoCard.astro';
import Servicos from '../components/Servicos.astro';
import Depoimentos from '../components/Depoimentos.astro';
import Faq from '../components/Faq.astro';
import CtaFinal from '../components/CtaFinal.astro';
import { getCasos } from '../lib/colecao';
import { SITE, whatsappLink } from '../data/site';
import hero from '../assets/home/hero.webp';
import samuel from '../assets/samuel/samuel.webp';

const casos = await getCasos();
const destaques = casos.filter((c) => c.destaque).slice(0, 4);
const logos = casos.filter((c) => !c.foraDaSaude);
const SINTOMAS = [
  ['Instagram sem site', 'O paciente gosta do conteúdo, mas não acha onde entender o tratamento nem como agendar.'],
  ['Google sem avaliações', 'Quem pesquisa na sua cidade encontra outro profissional primeiro.'],
  ['Logo improvisado', 'A marca não passa a especialidade e a seriedade que o seu atendimento tem.'],
  ['Agenda dependente de indicação', 'Quando as indicações diminuem, a agenda esvazia junto.'],
];
const PASSOS = [
  ['Diagnóstico', 'Olho sua marca, seu site, seu Google e seu Instagram e mostro o que trava o paciente.'],
  ['Marca', 'Quando precisa, crio ou ajusto a identidade para comunicar a sua especialidade.'],
  ['Site e presença', 'Site, links, Google e materiais, todos com a mesma assinatura.'],
  ['Acompanhamento', 'Ajustes, suporte e manutenção depois da entrega.'],
];
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: `${SITE.nome} — Presença digital para saúde`,
  url: SITE.url,
  description: SITE.descricao,
  founder: { '@type': 'Person', name: 'Samuel Pádua Xavier', sameAs: [SITE.linkedin] },
  areaServed: 'BR',
};
const msg = 'Olá, Samuel! Quero um diagnóstico da minha presença digital.';
---
<Base title="Samuel Pádua — Marca, site e Google para fisioterapeutas e clínicas" description={SITE.descricao} jsonLd={jsonLd}>
  <section id="hero" class="hero">
    <Image src={hero} alt="" class="hero__fundo" widths={[900, 1600, 2400]} sizes="100vw" loading="eager" fetchpriority="high" />
    <div class="container hero__conteudo">
      <p class="etiqueta">Presença digital para saúde</p>
      <h1>Pacientes escolhem quem parece confiável antes de ligar.</h1>
      <p class="hero__sub">Marca, site e Google para fisioterapeutas e clínicas.</p>
      <a class="btn btn--primario" href={whatsappLink(msg)}>Quero um diagnóstico da minha presença</a>
    </div>
  </section>

  <section id="clientes" class="clientes" aria-label="Clientes">
    <div class="marquee">
      {[0, 1].map((copia) => (
        <ul aria-hidden={copia === 1 ? 'true' : undefined}>
          {logos.map((c) => <li><Image src={c.logo} alt={copia === 0 ? c.logoAlt : ''} height={40} /></li>)}
        </ul>
      ))}
    </div>
  </section>

  <section id="destaques" class="secao container">
    <div class="cab"><div><p class="etiqueta">Casos</p><h2 data-revela>Presenças completas, não só sites.</h2></div><a class="btn" href="/portfolio">Ver todos os casos</a></div>
    <div class="grade">{destaques.map((c, i) => <CasoCard caso={c} grande={i === 0 || i === 3} />)}</div>
  </section>

  <section id="sintomas" class="secao container">
    <p class="etiqueta">Diagnóstico</p>
    <h2 data-revela>Seu consultório está invisível?</h2>
    <ol class="sintomas">{SINTOMAS.map(([t, d]) => <li data-revela><h3>{t}</h3><p>{d}</p></li>)}</ol>
    <a class="btn btn--primario" href={whatsappLink(msg)}>Quero um diagnóstico da minha presença</a>
  </section>

  <Servicos />

  <section id="processo" class="secao container">
    <p class="etiqueta">Processo</p>
    <h2 data-revela>Do diagnóstico ao paciente no WhatsApp.</h2>
    <ol class="passos">{PASSOS.map(([t, d]) => <li data-revela><h3>{t}</h3><p>{d}</p></li>)}</ol>
  </section>

  <section id="quem-faz" class="secao container quem">
    <div class="quem__foto">
      <Image src={samuel} alt="Samuel Pádua no seu estúdio de trabalho" widths={[480, 800, 1200]} sizes="(max-width: 900px) 100vw, 45vw" />
    </div>
    <div class="quem__texto">
      <p class="etiqueta">Quem faz</p>
      <h2 data-revela>Samuel Pádua</h2>
      <p>Designer e desenvolvedor. Crio marcas, sites e sistemas para profissionais de saúde, do primeiro rabisco ao site no ar. Você fala direto comigo do começo ao fim.</p>
      <a class="btn" href={SITE.linkedin}>LinkedIn ↗</a>
    </div>
  </section>

  <Depoimentos />
  <Faq />
  <CtaFinal titulo="Pronto para ser encontrado por quem precisa de você?" />
</Base>

<style>
  .hero { position: relative; min-height: 100svh; display: grid; align-items: end; overflow: hidden; }
  .hero__fundo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .55; }
  .hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, var(--fundo) 8%, transparent 60%); }
  .hero__conteudo { position: relative; z-index: 1; display: grid; gap: 28px; justify-items: start; padding-block: 120px 96px; }
  .hero h1 { font-size: var(--t-mega); max-width: 13ch; }
  .hero__sub { font-size: clamp(1.2rem, 2vw, 1.6rem); color: var(--texto-2); }

  .clientes { border-block: 1px solid var(--linha); overflow: hidden; padding-block: 28px; }
  .marquee { display: flex; gap: 64px; width: max-content; }
  .marquee ul { display: flex; gap: 64px; align-items: center; list-style: none; margin: 0; padding: 0; }
  .marquee img { height: 40px; width: auto; opacity: .75; filter: grayscale(1) brightness(1.6); }
  @media (prefers-reduced-motion: no-preference) {
    .marquee { animation: rolar 40s linear infinite; }
    @keyframes rolar { to { transform: translateX(-50%); } }
  }
  @media (prefers-reduced-motion: reduce) {
    .marquee { width: auto; justify-content: center; flex-wrap: wrap; }
    .marquee ul[aria-hidden] { display: none; }
    .marquee ul { flex-wrap: wrap; justify-content: center; }
  }

  .cab { display: flex; justify-content: space-between; align-items: end; gap: 24px; margin-bottom: 48px; flex-wrap: wrap; }
  .grade { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .grade :global(.card--grande) { grid-column: span 2; }

  .sintomas, .passos { list-style: none; padding: 0; margin: 48px 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; counter-reset: n; }
  .sintomas li, .passos li { counter-increment: n; padding: 28px; border: 1px solid var(--linha); border-radius: var(--raio); background: var(--fundo-2); display: grid; gap: 12px; align-content: start; }
  .sintomas li::before, .passos li::before { content: counter(n, decimal-leading-zero); font-family: var(--f-mono); color: var(--acento); }
  .sintomas p, .passos p { color: var(--texto-2); }

  .quem { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 6vw, 96px); align-items: center; }
  .quem__foto { position: relative; border-radius: calc(var(--raio) * 1.5); overflow: hidden; isolation: isolate; }
  .quem__foto img { width: 100%; filter: saturate(.82) contrast(1.06) brightness(.86); }
  .quem__foto::after { content: ''; position: absolute; inset: 0; pointer-events: none;
    background:
      linear-gradient(to top, var(--fundo) 0%, transparent 38%),
      linear-gradient(to right, color-mix(in srgb, var(--fundo) 55%, transparent) 0%, transparent 35%),
      radial-gradient(60% 50% at 95% 60%, color-mix(in srgb, var(--acento) 18%, transparent), transparent 70%); }
  .quem__texto { display: grid; gap: 24px; justify-items: start; }
  .quem__texto p { color: var(--texto-2); font-size: 1.2rem; max-width: 46ch; }

  @media (max-width: 900px) {
    .grade { grid-template-columns: 1fr; } .grade :global(.card--grande) { grid-column: auto; }
    .quem { grid-template-columns: 1fr; }
  }
</style>
```

- [ ] **Step 6: Rodar testes e conferência visual da foto**

Run: `npm run e2e -- tests/e2e/home.spec.ts tests/e2e/qualidade.spec.ts` → PASS.
Screenshot de `#quem-faz` em 1440 e 390 px, abrir com Read. Critério: a parede clara não pode "estourar" contra o fundo escuro; a foto deve fundir no preto embaixo e à esquerda. Se a parede ainda brigar, aumente a opacidade dos degradês ou baixe `brightness` até .8. Se mesmo assim não ficar bom, aplique o plano B (Magnific `images_remove_background` + composição sobre `--fundo-2` com luz do acento) e avise Samuel do custo antes.

- [ ] **Step 7: Commit**

```bash
git add site/src/data/depoimentos.ts site/src/components/Servicos.astro site/src/components/Depoimentos.astro site/src/components/Faq.astro site/src/assets/samuel site/src/assets/home site/src/pages/index.astro site/tests/e2e/home.spec.ts
git commit -m "Home: hero, casos em destaque, serviços, processo, quem faz, depoimentos e FAQ"
```

---

### Task 9: SEO e arquivos de rastreio

**Files:**
- Create: `site/public/robots.txt`, `site/public/llms.txt`
- Modify: `site/tests/e2e/qualidade.spec.ts`

- [ ] **Step 1: Teste que falha** — acrescente ao fim de `qualidade.spec.ts`:
```ts
test('robots, llms e sitemap existem', async ({ request }) => {
  for (const p of ['/robots.txt', '/llms.txt', '/sitemap-index.xml']) {
    expect((await request.get(p)).status(), p).toBe(200);
  }
});

test('cada página tem description e og:title', async ({ page }) => {
  for (const p of PAGINAS) {
    await page.goto(p);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
  }
});
```
Run → FAIL em robots/llms.

- [ ] **Step 2: Arquivos**

`site/public/robots.txt`:
```
User-agent: *
Allow: /

Sitemap: https://samuelpadua.com.br/sitemap-index.xml
```

`site/public/llms.txt` (gerar a lista de cases a partir dos `.md`, um por linha):
```
# Samuel Pádua — presença digital para saúde

> Designer e desenvolvedor. Cria marcas, sites, sistemas e presença no Google para fisioterapeutas, médicos e clínicas no Brasil.

## Serviços
- Sites e landing pages
- Identidade visual
- Sistemas e CRM para clínicas
- Kit de presença (Instagram, página de links, avaliações no Google)
- SEO, Google Meu Negócio e SEO para IA

## Casos
- [Dr. Augusto Ribeiro](https://samuelpadua.com.br/casos/augusto-ribeiro): fisioterapia, Campinas/SP
- (uma linha por case publicado, mesmo formato)

## Contato
- WhatsApp: https://wa.me/5516982006729
- Portfólio: https://samuelpadua.com.br/portfolio
```

- [ ] **Step 3: Rodar e commit**

Run: `npm run e2e -- tests/e2e/qualidade.spec.ts` → PASS.
```bash
git add site/public/robots.txt site/public/llms.txt site/tests/e2e/qualidade.spec.ts
git commit -m "SEO: robots, llms.txt e checagem de metadados"
```

---

### Task 10: Verificação final e preview

- [ ] **Step 1: Suite completa**

Run: `cd site && npm test && npm run e2e`
Expected: tudo PASS em desktop e mobile.

- [ ] **Step 2: Lighthouse**

Com `npm run preview` rodando: `npx lighthouse http://localhost:4321/ --only-categories=performance,accessibility --quiet --chrome-flags="--headless" --output=json --output-path=$TEMP/lh-home.json` e o mesmo para `/casos/augusto-ribeiro`. Ler `categories.*.score`. Meta: ≥ 0.90 nos dois. Abaixo disso, corrigir (tamanho de imagem, contraste) e repetir.

- [ ] **Step 3: Screenshots para Samuel**

Tirar screenshots full-page de `/`, `/portfolio` e de 2 cases em 1440 e 390 px, com e sem `reducedMotion: 'reduce'`, salvar no scratchpad e mostrar a Samuel. Informar o total de créditos do Magnific gasto.

- [ ] **Step 4: Preview na Vercel (só com o ok do Samuel)**

Perguntar se pode criar/ligar o projeto na Vercel. Com o ok: `cd site && vercel link` (Root Directory `site`, framework Astro) e `vercel deploy` (preview, **nunca** `--prod`). Passar o link a Samuel. Domínio não muda.

- [ ] **Step 5: Pendências para Samuel**

Listar: paleta do Geovane, textos revisados, autorização dos clientes, valores do FAQ.
