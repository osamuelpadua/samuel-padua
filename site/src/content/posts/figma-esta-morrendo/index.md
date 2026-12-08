---
titulo: "O Figma está morrendo? Por que a resposta depende do projeto"
linhaFina: "Metade dos designers já colocou no ar código feito com IA, e o Figma nunca vendeu tanto. Começar pelo Figma ou ir direto para o código virou uma decisão de projeto. Veja como decidir."
descricao: "O Figma está morrendo? Com a IA, dá para prototipar direto no código. Quando começar pelo Figma, quando ir para o código e onde documentar o projeto."
trilha: bastidor
data: 2026-12-04
ordem: 1
palavraChave: Figma e IA
destaqueCapa: "Figma já era?"
relacionados: [ia-vai-roubar-emprego-designer, claude-ou-chatgpt]
salvar:
  tipo: framework
  titulo: "Figma ou código primeiro: 6 perguntas para decidir"
  itens:
    - { titulo: "Quem vai programar?", texto: "Outra equipe: comece pelo Figma, com tudo especificado. Quem desenha também programa: ir direto para o código costuma ser mais rápido." }
    - { titulo: "Quantas pessoas aprovam?", texto: "Muitas, em áreas diferentes: o Figma organiza comentários e versões. Uma ou duas: um link do protótipo em código resolve." }
    - { titulo: "Existe design system compartilhado?", texto: "Se vários produtos usam os mesmos componentes, o Figma costuma ser a referência visual de todos eles." }
    - { titulo: "O que precisa ser testado?", texto: "Interação, celular, texto real e velocidade aparecem melhor em código. Composição e marca aparecem melhor no Figma." }
    - { titulo: "Quem vai ler a documentação?", texto: "Designers e outras equipes: Figma. Quem mantém o site no dia a dia: o próprio código, com variáveis e componentes documentados." }
    - { titulo: "Qual é a fonte única?", texto: "Escolha um lugar como referência e trate o outro como derivado. Duas fontes mantidas à mão acabam discordando." }
---

"O Figma está morrendo" virou frase comum entre designers em 2026. A pergunta faz sentido: hoje dá para descrever uma tela para a IA dentro do editor de código e, em poucos minutos, ter um protótipo que roda no navegador e no celular. Durante anos, esse mesmo caminho passava por dias de layout no Figma.

Só que a pergunta parte de uma ideia de que existe um caminho certo para todo projeto. Com a IA, passou a existir uma escolha: começar pelo Figma ou ir direto para o código. E essa escolha depende do projeto.

## O que os números dizem

O relatório AI in Design 2026, da Designer Fund e da Foundation Capital, ouviu 906 designers em mais de 60 países em março deste ano. Três números chamam atenção: 78% usam o Claude, 65% usam o Claude Code, que nem existia para o público na pesquisa anterior, e metade já colocou em produção código gerado por IA.

![Gráfico com os logos de cada ferramenta e dados do relatório AI in Design 2026: 78% dos designers usam Claude, 65% usam ChatGPT, 65% usam Claude Code e 50% já colocaram código gerado por IA em produção](./numeros.webp)

*Dados do [AI in Design Report 2026](https://stateofaidesign.com/chapters/tools). A maior parte de quem respondeu trabalha com produto digital em empresas de tecnologia.*

Vale o cuidado: a amostra pende para designers de produto em empresas de tecnologia, e quase nenhum trabalha em agência. Mesmo assim, designer escrevendo código com ajuda de IA deixou de ser exceção.

## O Figma não está parado

Ao mesmo tempo, o Figma vai bem. Em novembro, a empresa aumentou a previsão de receita do ano e citou a procura pelas ferramentas de IA, entre elas o Figma Agent. Só neste mês, o agente chegou ao Dev Mode, ao FigJam e ao Slides, segundo as [notas de lançamento](https://www.figma.com/release-notes/).

Outra mudança passou quase despercebida: o Figma abriu os arquivos para agentes de fora. Um agente como o Claude, rodando no VS Code, consegue ler as cores, as fontes e os componentes direto do arquivo, sem ninguém copiar nada à mão.

## Dois caminhos para o mesmo site

Por muito tempo, existiu um caminho só. O designer desenhava cada página no Figma, em cada tamanho de tela e em cada estado, montava um protótipo clicável e entregava tudo para alguém programar. Depois vinham os ajustes, feitos nos dois lados.

Esse caminho continua existindo. A diferença é que agora há outro: definir a direção visual e ir direto para o código, com a IA fazendo a parte braçal. O protótipo já é o site, e os ajustes acontecem num lugar só.

![Comparação de dois caminhos para o mesmo site, com o logo da ferramenta de cada etapa. Figma primeiro: briefing, wireframe, todas as telas no Figma, protótipo clicável, handoff para o código e ajustes nas duas pontas. Código primeiro: briefing, conceito no Figma, protótipo em código, validação no celular, ajustes no próprio código e site no ar](./fluxo.webp)

*Os dois caminhos fazem sentido. O que mudou é que o segundo ficou viável para muito mais projetos.*

Nenhum dos dois é o certo para tudo. O que define o caminho são algumas perguntas sobre o projeto.

## Quando começar pelo Figma

Começar pelo Figma faz sentido quando o desenho precisa ser lido e aprovado por muita gente antes de virar código.

O caso mais comum é quando outra equipe vai programar. Nesse cenário, o arquivo do Figma é a especificação: tamanhos, estados, espaçamentos, comportamento em cada tela. Quanto mais detalhado, menos dúvida na passagem.

Também faz sentido quando várias pessoas aprovam, de áreas diferentes. Comentários, versões e a tela infinita do Figma organizam essa conversa melhor do que um link de protótipo.

Empresas com mais de um produto costumam manter o design system no Figma, porque ele é a referência visual de todos os times ao mesmo tempo.

E há trabalhos que não terminam num site. Identidade visual, apresentações e peças para redes sociais continuam sendo desenhados numa ferramenta visual.

## Quando ir direto para o código

Ir direto para o código faz sentido quando quem desenha também programa, ou trabalha lado a lado com quem programa. Nesse caso, desenhar tudo no Figma e depois refazer em código é fazer o mesmo trabalho duas vezes. O redesign do meu próprio site foi assim: as páginas foram construídas e ajustadas direto no código.

Faz sentido também quando o que precisa ser testado só aparece no navegador. O protótipo clicável não mostra o teclado do celular cobrindo o formulário, a fonte que demora a carregar, o título que quebra em três linhas quando o texto real chega ou a página que pesa demais no 4G. O protótipo em código mostra tudo isso no primeiro dia, e quando o cliente aprova, aprova o site de verdade.

E vale para projetos em que o conteúdo muda muito. Ajustar texto e espaçamento direto na versão final evita manter duas versões alinhadas.

## E a documentação?

A mesma lógica vale para documentar o projeto: cores, fontes, espaçamentos, componentes e as regras de uso de cada um.

Se quem vai consultar são designers, ou várias equipes ao mesmo tempo, a documentação costuma ficar no Figma, junto dos componentes desenhados. Se o projeto vive no código e é mantido por uma equipe pequena, ela pode ficar no próprio código, como um arquivo de variáveis que vira o tema do site e componentes descritos ali mesmo.

O ponto que mais importa é escolher uma fonte única. Quando a cor do botão está definida no Figma e também no código, e as duas são atualizadas à mão, cedo ou tarde elas discordam. Um lugar é a referência, e o outro deriva dele. Com os agentes lendo o Figma direto do arquivo, ficou mais fácil manter os dois em sintonia.

## Em qualquer caminho, uma proposta com motivos

A ferramenta muda de projeto para projeto. O que não muda é que cada decisão de design precisa de um porquê.

![Tela no estilo do Figma com uma única proposta de site e três anotações ligadas aos elementos: título direto, um só azul de destaque e foto real, cada uma com o motivo da escolha; à direita, notas de pesquisa sobre público, concorrentes e decisão](./figma-ui.webp)

*Uma proposta, com o motivo de cada escolha anotado ao lado.*

Uma proposta bem feita parte da pesquisa: quem é o público, o que ele procura, o que os concorrentes repetem. O tamanho do título, a cor de destaque e a foto vêm daí. Quando o cliente discorda de algo, a conversa passa a ser sobre esses motivos, seja a proposta apresentada no Figma ou num protótipo em código.

## Então, o Figma está morrendo?

Não. O que perde espaço é o processo fixo, que desenha todas as telas antes do código em todo projeto, sem perguntar se precisa. Saber quando usar o Figma, quando ir direto para o código e onde guardar a documentação passou a fazer parte do trabalho de design.

Se você está planejando um site e quer entender qual caminho faz sentido para o seu projeto, [me chama no WhatsApp](https://wa.me/5516982006729).
