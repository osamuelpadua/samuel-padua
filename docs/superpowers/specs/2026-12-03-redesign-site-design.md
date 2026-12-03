# Redesign de samuelpadua.com.br — design

Data: 03/12/2026 · Branch: `redesign` · Status: aguardando revisão

## 1. Objetivo

Refazer o site do zero, posicionando Samuel Pádua como especialista em presença
digital para **fisioterapeutas, médicos e clínicas**, com um portfólio em que
cada case mostra o *ecossistema* entregue ao cliente (marca, site, Instagram,
Google, sistema). Referência de estrutura: insany.com.br (home e página de case
`/projetos/jusbrasil-solucoes`).

Fora do escopo desta fase: blog, painel/CMS, vídeos gerados, versão em inglês.

## 2. Posicionamento e serviços

- Público: profissionais e clínicas de saúde. O texto inteiro fala com eles.
- Cinco frentes de serviço:
  1. Sites e landing pages
  2. Identidade visual
  3. Sistemas / CRM (agendamento, pacientes, painéis)
  4. Kit de presença (templates de Instagram, materiais de avaliação do Google, página de links)
  5. SEO, Google Meu Negócio e SEO para IA (llms.txt, dados estruturados)
- Projetos fora da saúde aparecem só numa faixa discreta ("Fora da saúde").

## 3. Direção visual

- **Dark imersivo.** Fundo quase preto (`#0B0B0F`), texto off-white, um acento
  fixo de assinatura (verde-cirúrgico elétrico — tom exato definido no primeiro
  protótipo).
- **A cor muda por case.** Dentro de cada case, a cor da marca do cliente entra
  como `--cor-cliente` (acentos, capa, hover do card). O dark é a "sala"; cada
  cliente acende a sua luz.
- Tipografia display grande, headlines em forma de tese, um parágrafo curto por
  seção; as imagens fazem o trabalho pesado.
- **Movimento é camada extra.** Com `prefers-reduced-motion: reduce`, todo
  conteúdo aparece no lugar, visível e parado. Nunca esconder conteúdo atrás de
  uma animação (o dono do site usa movimento reduzido).

## 4. Páginas

### 4.1 Home (`/`)

1. **Hero** — headline (rascunho: *"Pacientes escolhem quem parece confiável antes
   de ligar."*), subtítulo *"Marca, site e Google para fisioterapeutas e
   clínicas."*, CTA **"Quero um diagnóstico da minha presença"** → WhatsApp.
   Fundo: visual gerado + recortes dos cases.
2. **Faixa de clientes** — logos em marquee.
3. **Cases em destaque** — 3 a 4 cards grandes; no hover assumem a cor do
   cliente e mostram as entregas como etiquetas (MARCA · SITE · GOOGLE).
   Link "Ver todos os casos".
4. **"Seu consultório está invisível?"** — 4 sintomas: Instagram sem site,
   Google sem avaliações, logo improvisado, agenda dependente de indicação.
5. **Serviços** — as 5 frentes em accordion.
6. **Processo** — 4 passos: diagnóstico → marca → site e presença → acompanhamento.
7. **Quem faz** — foto de Samuel (`C:\Users\Samuel\Pictures\samu-perfil1.png`),
   recortada em 4:5 do peito para cima com o setup de monitores à direita,
   tratada em CSS (escurecer/dessaturar leve, degradê fundindo no fundo, leve
   luz do acento) + 2–3 linhas sobre ele. Plano B se a parede clara não
   funcionar: remover o fundo no Magnific e compor sobre o escuro.
8. **Depoimentos** — avaliações do Google do site atual, estáticas no HTML.
9. **FAQ** — prazo, valor "a partir de", hospedagem e domínio, se precisa ter
   marca antes, manutenção.
10. **CTA final + rodapé** — com a linha "Também atendo projetos fora da saúde → Leavory".

Botão flutuante de WhatsApp em todas as páginas.

### 4.2 Portfólio (`/portfolio`)

- Título "Casos", subtítulo curto, contador ("7 casos").
- Filtro por categoria em pílulas: especialidade (Fisioterapia, Clínica…) e
  entrega (Marca, Site, Sistema, Google, Kit). Funciona sem JS (todos visíveis);
  com JS, filtra no lugar.
- Grade assimétrica de cards grandes: imagem, logo do cliente, cidade, ano,
  etiquetas de entrega; hover na cor do cliente.
- Divisor "Fora da saúde" com a Leavory no fim.

### 4.3 Case (`/casos/[slug]`)

Estrutura inspirada no case Jusbrasil da Insany, mais o bloco de ecossistema e
a navegação para o próximo case:

1. **H1** com o nome do cliente + logo.
2. **Introdução** (2 linhas) + metadados: Ano · Especialidade · Cidade · Entregas · Tecnologia.
3. **Capa** em largura total (gerada no Magnific).
4. **O cenário** — headline-tese + 1 parágrafo.
5. **Style Guide** — logo, paleta com hex e tipografia com amostra, montados em
   HTML a partir do manual do cliente; seguidos das aplicações de marca geradas.
6. **"O que precisava resolver"** — 4 a 6 bullets + o site do cliente em
   molduras de desktop e celular (em código, com captura real, rolável).
7. **Ecossistema** — faixa com as demais entregas (links, Instagram, Google,
   sistema), cada uma com sua imagem. Só aparece o que existir.
8. **Resultados** — headline-tese + parágrafo + depoimento do Google do cliente
   quando houver. Números só se forem reais e verificáveis.
9. **CTA** — *"Sua clínica pode ser o próximo caso."* → WhatsApp.
10. **Próximo caso →** — bloco em tela cheia com a cor do próximo cliente.

Meta: ~300–400 palavras e 8–10 imagens por case.

## 5. Cases do lançamento

| Slug | Cliente | Especialidade · cidade | Entregas a mostrar | Fonte do material |
|---|---|---|---|---|
| `fred-soares` | Fred Soares | Fisioterapia (coluna) · João Pessoa/PB | Marca, site, links | `ID-visual-portfolio/dr-fred.html`, `@apps/dr-fred`, fredericofisioterapia.com.br |
| `tatiana-ferreira` | Dra. Tatiana Ferreira | Fisioterapia (coluna e dor) · Ibitinga/SP | Marca, site, links | `ID-visual-portfolio/dra-tatiana.html`, `@apps/dra-tatiana`, fisiotatianaferreira.com.br |
| `monique-meirelles` | Monique Meirelles | Fisioterapia · Paraty e Angra dos Reis/RJ | Marca, site | `ID-visual-portfolio/monique-meirelles.html`, `@apps/monique-meirelles`, moniquemeirelles.com.br |
| `augusto-ribeiro` | Dr. Augusto Ribeiro | Fisioterapia (coluna e dor) · Campinas/SP | Marca, site, links | `@apps/jose-augusto`, draugustoribeiro.com.br |
| `geovane-santiago` | Dr. Geovane Santiago | Fisioterapia (coluna) · Ourinhos/SP | Marca, site, agendamento | `@apps/geovane-santiago` (ID), `@apps/geovane-santiago-lp`, clinicanogueirasantiago.com.br |
| `biokorpus` | Biokorpus | Clínica de fisioterapia · Passos/MG | Marca (clínica + marcas pessoais), landing pages | `@apps/Biokorpus` |
| `leavory` | Leavory | SaaS de segurança (fora da saúde) | Marca, site | `@apps/leavory` |

Pendências de conteúdo (não bloqueiam a construção do site):

- **Geovane:** a paleta ainda não foi aprovada pelo cliente; o case usa a
  paleta final quando aprovada.
- **Biokorpus:** vai ao ar com o nome Biokorpus (decisão de 03/12/2026). Se a
  marca mudar, basta editar o arquivo do case.
- Textos de cenário, desafios e resultados de cada case: Samuel revisa os
  rascunhos antes de publicar.
- Confirmar que cada cliente aceita aparecer no portfólio.

## 6. Imagens (Magnific, versão econômica)

Créditos do plano Premium são anuais; o orçamento desta fase é **~2.200
créditos** (< 1% do ano).

- **Gerar no Magnific só o que o código não faz:** capa do case (marca aplicada
  em ambiente: fachada, recepção, jaleco) e 1–2 aplicações de marca (papelaria)
  por case, mais 2 visuais para o hero da home. ~23 imagens finais.
- **Modelo:** Google Nano Banana 2.1, com o logo/arte real do cliente como
  referência. Teste de enquadramento em 1K (50 créditos), final em **2K (65
  créditos)**. Sem 4K, sem upscale, sem vídeo.
- **Em código, sem crédito:** molduras de desktop/celular com capturas reais,
  style guide, etiquetas e diagramas.
- **Regras de conteúdo:** o Magnific gera o cenário; o conteúdo é sempre o
  trabalho real. Nenhuma entrega inventada, nenhum rosto de paciente ou "equipe"
  que pareça real; se um mockup pedir pessoa, usar banco licenciado ou mãos e
  silhuetas genéricas.
- **Checagem:** cada imagem é revisada antes do uso (logo distorcido ou texto
  inventado → descarta). Resultados vão para a pasta "Portfólio site" no
  Magnific e são exportados para `src/assets/casos/<slug>/`.
- Avisar Samuel se o gasto passar de 3.000 créditos.

## 7. Arquitetura técnica

- **Astro**, saída 100% estática, no próprio repositório `samuel-padua`
  (branch `redesign`), na pasta **`site/`** — os arquivos do site atual na raiz
  ficam intactos até a troca. Na Vercel, Root Directory = `site`.
- Estrutura (dentro de `site/`):

```
src/
  pages/index.astro
  pages/portfolio.astro
  pages/casos/[slug].astro
  content/casos/<slug>.md      # dados e textos de cada case
  content.config.ts            # schema dos cases (zod)
  components/                  # Hero, CaseCard, DeviceFrame, StyleGuide, Ecossistema, Faq…
  assets/casos/<slug>/         # imagens (o Astro gera webp/avif responsivos)
  styles/                      # CSS puro com variáveis
public/fonts/, robots.txt, llms.txt
```

- **Schema do case** (frontmatter): `titulo`, `cliente`, `especialidade`,
  `cidade`, `ano`, `ordem`, `destaque` (home), `foraDaSaude`, `cores`
  (`principal`, `fundo`, `texto`), `tipografia`, `entregas[]` (tipo, título,
  imagens, link), `site` (url + capturas), `depoimento`, `proximo` (derivado da
  ordem). Seções de texto no corpo do `.md`.
- **CSS puro** com custom properties; `--cor-cliente` vem do frontmatter.
- **JS mínimo:** GSAP + ScrollTrigger só para entradas e marquee, com
  reduced-motion respeitado; filtro do portfólio em JS próprio.
- **Sem carregamento externo:** fontes locais, depoimentos no HTML, nada de
  Google Fonts/CDNs. Analytics fica fora até Samuel pedir.
- **SEO:** title/description/Open Graph por página, `sitemap.xml`, `llms.txt`,
  JSON-LD (Person/ProfessionalService na home, CreativeWork por case).
- **Deploy:** preview na Vercel por push na branch; o domínio só muda com
  aprovação de Samuel.

## 8. Verificação

- `astro build` sem erros nem avisos de imagem faltando.
- Playwright: screenshot de home, portfólio e de cada case em 1440px e 390px;
  checa links internos quebrados, imagens sem `alt` e conteúdo invisível com
  `prefers-reduced-motion: reduce`.
- Lighthouse em home e um case: Performance e Acessibilidade ≥ 90.

## 9. Ordem sugerida de construção

1. Base Astro, tokens visuais e layout (header, footer, WhatsApp).
2. Schema e template do case com **um** case completo (Augusto Ribeiro) e as
   imagens dele — para validar o formato antes de replicar.
3. Os outros 6 cases.
4. Portfólio com filtro.
5. Home.
6. SEO, verificação e preview.
