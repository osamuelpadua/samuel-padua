---
titulo: "Redesenhei e publiquei meu site com IA. O que ela fez e o que ficou comigo"
linhaFina: "Às 17h49 escrevi a primeira linha da especificação. Às 0h36 o site novo estava no ar. Conto o que deleguei à IA e as decisões que fiz questão de manter comigo."
descricao: "Como redesenhei e publiquei meu site em uma noite com Claude, Figma e testes automáticos: o que deleguei à IA e o que não deleguei."
trilha: bastidor
data: 2026-12-04
ordem: 7
palavraChave: designer que usa IA
destaqueCapa: "17h → 0h"
relacionados: [ia-escreve-codigo-quem-garante, figma-para-codigo-sem-retrabalho]
salvar:
  tipo: framework
  titulo: Meu fluxo com IA em 6 etapas
  itens:
    - { titulo: "Defino o problema", texto: "Antes de abrir qualquer ferramenta, escrevo o que precisa mudar e por quê. A IA não decide o que importa para o negócio." }
    - { titulo: "Escrevo a especificação", texto: "O que entra, o que fica de fora e como saber que está pronto. É o documento que a IA segue e que eu uso para conferir." }
    - { titulo: "Quebro em tarefas pequenas", texto: "Cada tarefa tem um resultado que dá para testar. Tarefa grande demais vira retrabalho." }
    - { titulo: "A IA executa, eu reviso", texto: "Código, recortes de tela, rascunhos de texto. Leio tudo antes de aceitar e devolvo o que não está bom." }
    - { titulo: "Testes antes de publicar", texto: "Nada vai para o ar sem passar nos testes automáticos: páginas, imagens com descrição, celular e movimento reduzido." }
    - { titulo: "Gosto e responsabilidade são meus", texto: "Cor, texto, imagem e o que mostrar ao cliente. A decisão final e a assinatura continuam comigo." }
---

No dia 3 de dezembro, às 17h49, salvei a primeira versão da especificação do meu site novo. Às 0h36 do dia seguinte, ele estava no ar no domínio principal. Entre um horário e outro, o repositório recebeu 58 commits.

Contado assim, parece que a IA fez o site sozinha enquanto eu assistia. Ela fez muita coisa, mas boa parte das decisões daquela noite foi minha, e algumas ela nem teria como tomar. Neste texto separo uma coisa da outra.

![Comparação lado a lado da home antiga do site, com foto do Samuel e fundo azul, e da home nova, com painel escuro e escultura 3D do símbolo do logo](./antes-depois.webp)

*A mesma tela, antes e depois. O antigo era feito em WordPress; o novo foi desenhado e construído do zero.*

## O ponto de partida

Meu site antigo era uma página única feita em WordPress com Elementor. Funcionava, mas carregava centenas de kilobytes de código que a página não usava e dependia de plugins para coisas simples. Também já não dizia o que eu faço: eu me apresentava como "web designer", e o meu trabalho hoje é de product designer, da marca ao sistema, incluindo o código que põe tudo no ar.

Eu queria um portfólio que contasse cada projeto como um caso, com o problema, as decisões e o resultado. Queria um site rápido, sem plugin nenhum, e textos escritos para quem me contrata, não para outros designers.

## O que a IA fez

Trabalhei com o Claude dentro do editor de código, com o Figma conectado a ele. Eu descrevia o que queria e revisava; ela executava. Na prática, ficou com ela:

- o código: a estrutura do site em Astro, os componentes, o filtro do portfólio e as páginas de cada caso;
- os testes automáticos, que conferem a cada mudança se a página carrega, se tem um título principal só, se toda imagem tem descrição, se nada some para quem usa o computador com animações desligadas e se a página não busca nada em servidores de terceiros;
- o trabalho braçal com imagem: capturar os sites dos clientes em notebook e celular, recortar as telas do Figma em blocos, converter formatos e ajustar tamanhos;
- os rascunhos de texto dos casos e das seções, que eu reescrevia ou cortava.

![Lista de commits do redesign, com horários entre 17h49 do dia 3 e 0h36 do dia 4 de dezembro](./commits.webp)

*Parte do histórico real do projeto. Cada linha é uma mudança salva, com o horário em que entrou.*

## O que ficou comigo

### Tirei casos do portfólio

Havia projetos bons que não representavam mais o tipo de trabalho que quero atrair. Manter ou tirar é uma decisão de posicionamento, e a IA não sabe o que eu quero para os próximos anos.

### Reprovei imagens geradas

Para alguns casos, a primeira versão das aplicações de marca (cartão, papelaria, camisa) foi gerada por IA. O logo saía enorme, de um jeito que nenhum designer aplicaria, e a papelaria tinha proporções estranhas. Troquei tudo pelas peças da apresentação original de cada marca, que eu tinha feito na época do projeto.

### Mandei padronizar o efeito dos cards

Ao passar o mouse, cada card do portfólio ganhava as cores do cliente. Em uma das lojas, azul com rosa, o texto ficou difícil de ler. O código fazia exatamente o que tinha sido pedido, e o resultado era feio. Pedi para todos os cards usarem o tema do site e deixei a cor do cliente só dentro de cada caso.

### Mudei como eu me apresento

"Web designer" virou "product designer", e "programo" virou "desenvolvimento" nos textos. Parecem trocas pequenas, mas mudam quem se reconhece na página.

### Escolhi as telas

Para incluir três lojas virtuais que desenhei, a IA leu os arquivos do Figma, separou as telas em blocos e me mostrou as opções. Quais entravam e em que ordem, quem decidiu fui eu.

![Telas das lojas Stronger e Gutex vindas do Figma, separadas em faixas para aprovação](./aprovacao.webp)

*Cada faixa cinza separa um bloco candidato. Das quatro lojas no Figma, entraram três.*

## Um bug que só eu poderia ter encontrado

No meu Windows, as animações do sistema estão desligadas, e o navegador entende isso como "esta pessoa prefere movimento reduzido". Quando tirei o site antigo do WordPress, alguns meses antes, o carrossel do portfólio aparecia parado para mim e os depoimentos pulavam de um para o outro em vez de deslizar. Nos testes, tudo funcionava, porque os testes rodavam com as animações ligadas.

A IA não tinha como perceber isso sozinha. Eu vi, descrevi o sintoma e, no site novo, a correção virou regra: um teste abre cada página com movimento reduzido e falha se algum elemento ficar invisível.

![Saída do terminal com os testes automáticos do site, terminando em 136 testes aprovados](./testes.webp)

*Os testes rodam antes de cada publicação. Se um falha, o site não sobe.*

## O que isso muda para quem contrata

O prazo encurta. Montar a página de cada caso ou recortar dezenas de telas levava dias e agora leva minutos, e esse tempo volta para entender o negócio, testar alternativas e acertar o texto.

A qualidade passa a ser conferida. "Ficou bom" depende de quem olha. "Toda imagem tem descrição, a página não chama servidor de terceiros e funciona no celular" dá para checar, e o site checa a cada mudança.

E as decisões continuam com uma pessoa. A IA não sabe para quem é o seu site, não se incomoda com uma cor e não responde pelo resultado. Eu respondo.

Se você está pensando em um site novo e quer saber como esse processo funcionaria no seu caso, [me chama no WhatsApp](https://wa.me/5516982006729). Para ver o resultado, [o portfólio está aqui](/portfolio).
