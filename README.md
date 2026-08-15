# samuelpadua.com.br — versão estática

Home de [samuelpadua.com.br](https://samuelpadua.com.br) convertida de WordPress +
Elementor para HTML e CSS estáticos. Sem PHP, sem banco, sem plugins e **sem
nenhum carregamento externo**: tudo o que a página pede está neste repositório.

## Estrutura

```
index.html              página única
robots.txt
sitemap.xml
assets/
  css/style.css         folha única (tema, Elementor, widgets, avaliações)
  js/main.js            interatividade própria
  fonts/                Montserrat (variável) e Poppins do widget de avaliações
  img/                  imagens da página
  img/reviews/          avatares, estrelas e ícones das avaliações
```

## Publicar

Qualquer servidor de arquivos estáticos serve — basta apontar a raiz do domínio
para esta pasta. Não há build nem dependências.

Para conferir localmente:

```bash
python -m http.server 8000
# ou
npx serve .
```

## O que mudou em relação ao WordPress

**Saiu:** jQuery, Elementor, Elementor Pro, ElementsKit, Swiper, wp-emoji e o
loader do widget de avaliações — cerca de 700 KB de JavaScript. Saíram também o
Google Tag Manager e o Google Analytics, que são carregamento externo; para
recolocá-los, basta um `<script>` antes de `</body>`.

**Entrou** (`assets/js/main.js`, ~10 KB):

| Recurso | Como funciona agora |
|---|---|
| Carrossel de projetos | faixa contínua em `requestAnimationFrame`; os 12 slides estão duplicados no HTML, então o laço é invisível. Pausa quando o ponteiro entra e aceita arraste com mouse ou dedo |
| Comparador antes/depois | recorte por `clip-path` sobre uma variável CSS, com arraste e hover |
| Perguntas frequentes | `<details>` nativo, com um item aberto por vez e transição de altura |
| Depoimentos | bloco próprio, com as avaliações escritas no HTML: colunas conforme a largura, setas, teclado e autoplay que pausa no hover |
| Animações de entrada | `IntersectionObserver` no lugar dos waypoints do Elementor |

**Depoimentos:** antes vinham de um widget montado por um loader do
`cdn.trustindex.io` — que falha de forma intermitente, deixando a seção vazia
para parte dos visitantes. Agora as dez avaliações estão no HTML, com as fotos
locais, no visual do resto do site. O botão ao pé leva ao perfil no Google.

**Fontes:** o Elementor pedia ao Google Fonts as 18 variantes de Montserrat. A
página usa quatro pesos, e a fonte é variável — dois arquivos resolvem, e na
prática só um é baixado (o subset `latin`, 38 KB).

**CSS:** as 22 folhas do WordPress viraram uma só, sem as regras que nenhum
elemento da página usa: 708 KB → 192 KB.

## Como isto foi conferido

A página estática foi comparada com o site no ar seção a seção, capturando cada
bloco isoladamente em desktop (1440px) e celular (390px) — assim uma diferença
de altura em um bloco não contamina o diff de todos os outros. Geometria
(largura de slide, altura do comparador, altura de página) confere em 390, 768 e
1440px. Um teste automatizado percorre o acordeão item a item, arrasta o
comparador, navega nas avaliações e confirma zero requisições externas e zero
erros de console.

## Atualizar o conteúdo

Os textos e imagens ficam direto no `index.html`. As classes são as do
Elementor (`elementor-element-<id>`), então cada bloco continua rastreável ao
elemento original caso a comparação com o site antigo seja necessária.
