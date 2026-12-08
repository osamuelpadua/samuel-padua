---
titulo: "O Figma está morrendo? O que mudou quando passei a prototipar direto no código"
linhaFina: "Metade dos designers já colocou no ar código feito com IA, e o próprio Figma virou uma plataforma de agentes. Conto o que ainda faço no Figma e o que passei a fazer no código."
descricao: "O Figma está morrendo? Como a IA e o Claude Code mudaram a prototipação, o que o Figma ainda faz melhor e quando usar cada um."
trilha: bastidor
data: 2026-12-04
ordem: 1
palavraChave: Figma e IA
destaqueCapa: "Figma já era?"
relacionados: [ia-vai-roubar-emprego-designer, claude-ou-chatgpt]
salvar:
  tipo: framework
  titulo: "Figma ou código: onde fazer cada etapa"
  itens:
    - { titulo: "Anotar ideias e referências", texto: "Figma. Uma tela infinita ainda é o jeito mais rápido de juntar referências e rabiscos antes de qualquer decisão." }
    - { titulo: "Mostrar um conceito visual rápido", texto: "Figma, quando vale mostrar uma direção antes de existir código. Duas ou três opções lado a lado, sem detalhar cada tela." }
    - { titulo: "Definir cores, fontes e componentes", texto: "Código. Ficam num arquivo de variáveis do próprio projeto, que vira o tema do site." }
    - { titulo: "Testar fluxo e interação", texto: "Código. Um protótipo que roda no celular mostra rolagem, teclado, carregamento e texto real, coisas que um protótipo clicável esconde." }
    - { titulo: "Validar com o cliente", texto: "Um link do protótipo em código, aberto no celular dele. A conversa muda quando a pessoa toca na tela de verdade." }
    - { titulo: "Ajustar texto e espaçamento e documentar", texto: "Direto no código, que já é a versão final. A documentação fica no projeto, junto do que ela descreve." }
---

"O Figma está morrendo" virou frase comum entre designers em 2026. A pergunta faz sentido: hoje eu descrevo uma tela para a IA dentro do editor de código e, em poucos minutos, tenho um protótipo que roda no navegador e no celular. Durante anos, esse mesmo caminho passava por dias de layout no Figma.

Mudei bastante a forma como trabalho. Hoje abro o Figma pouco, quase só para anotar ideias e mostrar um conceito visual rápido.

## O que os números dizem

O relatório AI in Design 2026, da Designer Fund e da Foundation Capital, ouviu 906 designers em mais de 60 países em março deste ano. Três números chamam atenção: 78% usam o Claude, 65% usam o Claude Code, que nem existia para o público na pesquisa anterior, e metade já colocou em produção código gerado por IA.

![Gráfico com os logos de cada ferramenta e dados do relatório AI in Design 2026: 78% dos designers usam Claude, 65% usam ChatGPT, 65% usam Claude Code e 50% já colocaram código gerado por IA em produção](./numeros.webp)

*Dados do [AI in Design Report 2026](https://stateofaidesign.com/chapters/tools). A maior parte de quem respondeu trabalha com produto digital em empresas de tecnologia.*

Vale o cuidado: a amostra pende para designers de produto em empresas de tecnologia, e quase nenhum trabalha em agência. Mesmo assim, o recado é claro. Designer escrevendo código com ajuda de IA deixou de ser exceção.

## O Figma não está parado

Ao mesmo tempo, o Figma vai bem. Em novembro, a empresa aumentou a previsão de receita do ano e citou a procura pelas ferramentas de IA, entre elas o Figma Agent. Só neste mês, o agente chegou ao Dev Mode, ao FigJam e ao Slides, segundo as [notas de lançamento](https://www.figma.com/release-notes/).

Outra mudança passou quase despercebida: o Figma abriu os arquivos para agentes de fora. Um agente como o Claude, rodando no VS Code, consegue ler as cores, as fontes e os componentes direto do arquivo, sem ninguém copiar nada à mão.

Uma empresa que aumenta a previsão de receita não está morrendo. O que está acabando é um jeito de usar o Figma.

## O que está morrendo

Durante muito tempo, o Figma funcionou como uma fábrica de telas. Antes de alguém escrever uma linha de código, o designer desenhava cada página, em cada tamanho de tela, em cada estado, e montava um protótipo clicável ligando tudo.

![Comparação de dois fluxos de trabalho, com o logo da ferramenta de cada etapa (Figma, VS Code, Claude, GitHub). Antes: briefing, wireframe, todas as telas no Figma, protótipo clicável, handoff, código e ajustes. Agora: briefing, conceito rápido no Figma, protótipo em código, validação no celular, ajustes no código e site no ar](./fluxo.webp)

*O fluxo que eu seguia por anos e o que sigo hoje. A etapa que encolheu foi a de desenhar todas as telas antes do código.*

Esse trabalho encolheu. Quando o protótipo em código fica pronto no mesmo tempo de uma tela estática, desenhar tudo duas vezes deixa de compensar. O redesign do meu próprio site foi assim: as páginas foram construídas e ajustadas direto no código, sem uma rodada de telas no Figma antes.

## O que o protótipo em código mostra

O protótipo clicável do Figma mente um pouco, sem querer. Ele não mostra o teclado do celular cobrindo o formulário, a fonte que demora a carregar, o título que quebra em três linhas quando o texto real chega ou a página que pesa demais no 4G.

O protótipo em código mostra tudo isso no primeiro dia. E quando o cliente aprova, ele aprovou o site de verdade, e não uma imagem do site.

## O que ficou no Figma

Pouca coisa. Uso o Figma como um caderno: para anotar ideias, juntar referências e mostrar um conceito visual rápido, quando ainda não vale a pena escrever código.

![Tela no estilo do Figma com três direções visuais de um site lado a lado, um comentário do cliente sobre uma delas e, à direita, um painel de anotações com referências e o próximo passo: levar a direção escolhida para o código](./figma-ui.webp)

*Três direções lado a lado e algumas anotações. Escolhida a direção, o resto segue no código.*

Cores, fontes, espaçamentos e componentes ficam num arquivo de variáveis dentro do próprio projeto. É esse arquivo que vira o tema do site, e a documentação fica junto dele, no mesmo lugar do código que ela descreve.

## Então, o Figma está morrendo?

Não. No meu trabalho, ele virou um caderno de ideias. O que perde espaço é o designer que só entrega telas para outra pessoa transformar em site. Quem desenha e também leva até o ar, com a IA fazendo a parte braçal, entrega mais rápido e erra menos na passagem.

Se você está planejando um site e quer ver um protótipo rodando no seu celular antes de aprovar qualquer coisa, [me chama no WhatsApp](https://wa.me/5516982006729).
