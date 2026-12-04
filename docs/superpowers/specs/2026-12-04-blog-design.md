# Blog do samuelpadua.com.br: design

Aprovado em 04/12/2026.

## Objetivo

O blog serve para trazer clientes pela busca, no Google e nas IAs, e para gerar conteúdo que desperte curiosidade, ganhe cliques e seja salvo e compartilhado. Cada post será replicado depois no Instagram e no LinkedIn.

## Público e pauta

São 6 posts para donos de negócio (saúde, clínicas, escritórios e lojas) e 3 de bastidor (IA, Claude e Figma no processo).

Regras de conteúdo:
- não citar SaaS;
- não citar clientes fora do portfólio;
- escrever em primeira pessoa, na voz do Samuel;
- usar só dados verificáveis;
- não inventar datas.

| # | slug | Título provisório | Bloco para salvar |
|---|---|---|---|
| 1 | wordpress-site-lento | Seu site em WordPress carrega 700 KB de código que ninguém usa | Teste de 2 minutos: seu site está lento? |
| 2 | google-nao-le-seu-site | O Google não lê o seu site como você imagina | 10 itens de SEO para site de clínica |
| 3 | chatgpt-indica-profissionais | O ChatGPT já indica profissionais. Ele indicaria você? | 5 perguntas para testar se a IA conhece o seu negócio |
| 4 | logo-menor-parte-da-marca | O logo é a menor parte da sua marca | O que uma identidade visual completa precisa ter |
| 5 | paciente-fecha-site-5-segundos | Por que o paciente fecha o seu site em 5 segundos | Os 5 elementos do topo de um site que converte |
| 6 | site-invadido-seguranca | Seu site pode ser invadido amanhã, e a culpa não é sua | 8 sinais de que o seu site está vulnerável |
| 7 | redesenhei-meu-site-com-ia | Redesenhei e publiquei meu site com IA. O que ela fez e o que ficou comigo | Meu fluxo com IA em 6 etapas |
| 8 | figma-para-codigo-sem-retrabalho | Do Figma para o código sem retrabalho | Checklist de handoff do Figma para o código |
| 9 | ia-escreve-codigo-quem-garante | A IA escreve o código. Quem garante que ele funciona e é seguro? | 7 perguntas para quem vai construir o seu sistema |

Cada post tem:
- entre 900 e 1.400 palavras;
- de 4 a 6 imagens, todas reais: capturas, telas dos casos, Figma ou diagramas do próprio site;
- um convite final para o WhatsApp ou o portfólio.

## Estrutura

### Coleção `posts`

Os posts ficam em `site/src/content/posts/<slug>/index.md`, com as imagens na mesma pasta.

| Campo | Tipo | Observação |
|---|---|---|
| `titulo` | texto | |
| `linhaFina` | texto | até 200 caracteres |
| `descricao` | texto | meta description, de 70 a 160 caracteres |
| `trilha` | `negocio` ou `bastidor` | |
| `data` | data | |
| `palavraChave` | texto | |
| `destaqueCapa` | texto curto | o elemento gráfico da capa, por exemplo "700 KB" |
| `salvar` | `{ tipo, titulo, itens[{ titulo, texto }] }` | `tipo` é `checklist`, `teste` ou `framework`; de 4 a 10 itens |
| `relacionados` | lista de slugs | opcional |
| `publicado` | booleano | o padrão é `true` |

O tempo de leitura é calculado pela contagem de palavras, a 200 palavras por minuto.

### Páginas

**`/blog`**
- Cabeçalho do blog.
- Filtro em duas abas, "Para o seu negócio" e "Bastidor". Funciona como o filtro do portfólio: sem JavaScript, tudo aparece.
- Grade de cards `PostCard` com a capa tipográfica `CapaPost`.

**`/blog/<slug>`**
- Topo com trilha, título, linha fina, data, tempo de leitura e autor.
- Corpo em prosa.
- `BlocoSalvar`: cartões numerados com o título do bloco.
- `Compartilhar`: links para WhatsApp e LinkedIn e um botão de copiar o link. Sem script de terceiros.
- Caixa "Quem escreve", depois o CTA final do site e 2 relacionados (os de `relacionados` ou os mais recentes da mesma trilha).

**Menu:** o `NAV` ganha "Blog".

### Capas e imagem de compartilhamento

- `site/scripts/capas.mjs` usa o Playwright para renderizar um HTML no tema do site, com fundo escuro, título, `destaqueCapa` e a marca.
- Ele gera `site/public/og/blog/<slug>.png` em 1200×630, e os arquivos entram no repositório.
- No site, o card usa o componente `CapaPost` em HTML/CSS, não o PNG.
- O mesmo script vai gerar os carrosséis na próxima etapa.

### SEO por post

- `<title>`, description, canonical e Open Graph com `og:type` `article` e `og:image` da capa.
- JSON-LD `BlogPosting` com `author` Person (Samuel Pádua), `datePublished` e `image`.
- Sitemap automático.

## Fora desta etapa

- Kit de redes, a próxima etapa: carrossel em 1080×1350 em PNG e PDF, legenda do Instagram e texto do LinkedIn, gerados do campo `salvar` e do texto do post.
- SEO por palavra-chave, a etapa seguinte: pesquisa, llms.txt, ajustes nas páginas e Google.
- Também não entram RSS, comentários, busca e newsletter.

## Testes (e2e)

- `/blog` lista os 9 posts, e o filtro mostra só a trilha escolhida.
- Cada post tem o bloco de salvar com os itens, os links de compartilhar com a URL do post e o JSON-LD `BlogPosting` válido.
- As páginas do blog entram em `PAGINAS` de `qualidade.spec.ts`: nenhuma imagem sem alt, nada invisível com movimento reduzido e nenhuma requisição a outro domínio.
- O build termina com 0 erros e os e2e passam antes de cada commit.

## Ordem de entrega

1. Estrutura completa com o post 7, para aprovação do formato.
2. Os outros 8 posts.
3. Kit de redes.
4. SEO.
