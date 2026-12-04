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
    - { titulo: "Explorar a direção visual", texto: "Figma. Comparar várias ideias lado a lado numa tela infinita ainda é mais rápido do que em qualquer editor de código." }
    - { titulo: "Definir cores, fontes e componentes", texto: "Figma, como estilos e variáveis. É isso que vira o tema do site no código, sem ninguém copiar cor com conta-gotas." }
    - { titulo: "Testar fluxo e interação", texto: "Código. Um protótipo que roda no celular mostra rolagem, teclado, carregamento e texto real, coisas que um protótipo clicável esconde." }
    - { titulo: "Validar com o cliente", texto: "Um link do protótipo em código, aberto no celular dele. A conversa muda quando a pessoa toca na tela de verdade." }
    - { titulo: "Ajustar texto e espaçamento", texto: "Direto no código, que já é a versão final. Ajuste feito no Figma depois da aprovação vira retrabalho dobrado." }
    - { titulo: "Documentar para quem vem depois", texto: "Figma ligado ao código. Hoje a IA lê o arquivo do Figma e o projeto ao mesmo tempo, e os dois ficam coerentes." }
---

"O Figma está morrendo" virou frase comum entre designers em 2026. A pergunta faz sentido: hoje eu descrevo uma tela para a IA dentro do editor de código e, em poucos minutos, tenho um protótipo que roda no navegador e no celular. Durante anos, esse mesmo caminho passava por dias de layout no Figma.

Mudei bastante a forma como trabalho. Ainda abro o Figma, só que para outras coisas.

## O que os números dizem

O relatório AI in Design 2026, da Designer Fund e da Foundation Capital, ouviu 906 designers em mais de 60 países em março deste ano. Três números chamam atenção: 78% usam o Claude, 65% usam o Claude Code, que nem existia para o público na pesquisa anterior, e metade já colocou em produção código gerado por IA.

![Gráfico com os logos de cada ferramenta e dados do relatório AI in Design 2026: 78% dos designers usam Claude, 65% usam ChatGPT, 65% usam Claude Code e 50% já colocaram código gerado por IA em produção](./numeros.webp)

*Dados do [AI in Design Report 2026](https://stateofaidesign.com/chapters/tools). A maior parte de quem respondeu trabalha com produto digital em empresas de tecnologia.*

Vale o cuidado: a amostra pende para designers de produto em empresas de tecnologia, e quase nenhum trabalha em agência. Mesmo assim, o recado é claro. Designer escrevendo código com ajuda de IA deixou de ser exceção.

## O Figma não está parado

Ao mesmo tempo, o Figma vai bem. Em novembro, a empresa aumentou a previsão de receita do ano e citou a procura pelas ferramentas de IA, entre elas o Figma Agent. Só neste mês, o agente chegou ao Dev Mode, ao FigJam e ao Slides, segundo as [notas de lançamento](https://www.figma.com/release-notes/).

Outra mudança passou quase despercebida: o Figma abriu os arquivos para agentes de fora. É assim que eu trabalho hoje. Conecto o Figma ao Claude no VS Code, e a IA lê o arquivo, as cores, as fontes e os componentes direto da fonte, sem eu copiar nada à mão.

Uma empresa que aumenta a previsão de receita não está morrendo. O que está acabando é um jeito de usar o Figma.

## O que está morrendo

Durante muito tempo, o Figma funcionou como uma fábrica de telas. Antes de alguém escrever uma linha de código, o designer desenhava cada página, em cada tamanho de tela, em cada estado, e montava um protótipo clicável ligando tudo.

![Comparação de dois fluxos de trabalho, com o logo da ferramenta de cada etapa (Figma, VS Code, Claude, GitHub). Antes: briefing, wireframe, todas as telas no Figma, protótipo clicável, handoff, código e ajustes. Agora: briefing, direção e sistema no Figma, protótipo em código, validação no celular, ajustes no código e site no ar](./fluxo.webp)

*O fluxo que eu seguia por anos e o que sigo hoje. A etapa que encolheu foi a de desenhar todas as telas antes do código.*

Esse trabalho encolheu. Quando o protótipo em código fica pronto no mesmo tempo de uma tela estática, desenhar tudo duas vezes deixa de compensar. O redesign do meu próprio site foi assim: as páginas foram construídas e ajustadas direto no código, sem uma rodada de telas no Figma antes. Contei o processo no post sobre [como redesenhei meu site com IA](/blog/redesenhei-meu-site-com-ia).

## O que o protótipo em código mostra

O protótipo clicável do Figma mente um pouco, sem querer. Ele não mostra o teclado do celular cobrindo o formulário, a fonte que demora a carregar, o título que quebra em três linhas quando o texto real chega ou a página que pesa demais no 4G.

O protótipo em código mostra tudo isso no primeiro dia. E quando o cliente aprova, ele aprovou o site de verdade, e não uma imagem do site.

## O que continua no Figma

Explorar ideias. Quando ainda não sei para onde ir, nada substitui uma tela infinita com dez caminhos lado a lado.

![Tela no estilo do Figma com três direções visuais de um site lado a lado, um comentário do cliente sobre uma delas e, à direita, o painel de variáveis com as cores e as fontes do projeto](./figma-ui.webp)

*Três direções lado a lado e, à direita, as variáveis de cor e tipografia que a IA lê para montar o código.*

Organizar o sistema. Cores, fontes, espaçamentos e componentes salvos como estilos e variáveis viram o tema do site no código, e a IA lê isso direto do arquivo.

E pensar junto. FigJam e comentários ainda são o melhor lugar para uma conversa com o cliente sobre estrutura antes de existir qualquer tela.

## Então, o Figma está morrendo?

Não. O que perde espaço é o designer que só entrega telas para outra pessoa transformar em site. Quem desenha e também leva até o ar, com a IA fazendo a parte braçal, entrega mais rápido e erra menos na passagem.

Se você está planejando um site e quer ver um protótipo rodando no seu celular antes de aprovar qualquer coisa, [me chama no WhatsApp](https://wa.me/5516982006729).
