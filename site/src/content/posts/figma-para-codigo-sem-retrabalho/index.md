---
titulo: "Do Figma para o código sem retrabalho"
linhaFina: "Boa parte do retrabalho entre design e desenvolvimento nasce de um arquivo que só faz sentido para quem desenhou. Mostro como levei três lojas do Figma para o site."
descricao: "Do Figma para o código sem retrabalho: como preparo layouts para desenvolvimento, uso a IA para ler o Figma e o checklist de handoff que sigo."
trilha: bastidor
data: 2026-12-04
ordem: 8
palavraChave: Figma para código
destaqueCapa: "Figma → </>"
relacionados: [redesenhei-meu-site-com-ia, ia-escreve-codigo-quem-garante]
salvar:
  tipo: checklist
  titulo: "Checklist de handoff do Figma para o código"
  itens:
    - { titulo: "Telas com nome", texto: "Cada frame com o nome da página e do estado. 'Frame 127' não diz nada para quem vai desenvolver." }
    - { titulo: "Cores e textos como estilos", texto: "Cores, fontes e tamanhos salvos como estilos ou variáveis. É o que vira o tema no código." }
    - { titulo: "Auto layout", texto: "Espaçamentos que se comportam como no navegador: crescem, quebram linha e se alinham sozinhos." }
    - { titulo: "Componentes com estados", texto: "Botão normal, ao passar o mouse, desativado e carregando. Campo vazio, preenchido e com erro." }
    - { titulo: "Computador e celular", texto: "As duas versões das telas principais, ou ao menos a regra de como o layout se adapta." }
    - { titulo: "Conteúdo real", texto: "Textos e fotos de verdade, ou o mais perto disso. Lorem ipsum esconde título que quebra em três linhas." }
    - { titulo: "Imagens exportáveis", texto: "Fotos e ícones na resolução original, prontos para exportar, sem recortes travados dentro de grupos." }
    - { titulo: "O que não aparece na tela", texto: "Anote os estados de lista vazia, de erro e de carregamento. É onde o desenvolvimento mais improvisa." }
---

Durante três anos, fui designer de UX/UI na Commerce Plus, desenhando lojas virtuais, landing pages e produtos digitais. Uma parte importante do trabalho acontecia depois do layout aprovado: a passagem do Figma para o desenvolvimento.

Essa passagem é onde mais se perde tempo em um projeto digital. O desenvolvedor abre o arquivo, encontra quinze tons de cinza que deveriam ser três, espaçamentos que mudam de uma tela para outra e um botão que só existe na versão de computador. Ele pergunta, espera, ou decide sozinho. As três opções custam caro.

Quando fui colocar no portfólio três lojas que desenhei lá, a Stronger, a Gutex e a Garotada Store, passei por esse processo de novo, agora usando IA para ler o Figma.

## A IA lendo o arquivo

Conectei o Figma ao Claude, a ferramenta de IA que uso no editor de código. Com isso, ela consegue abrir um arquivo do Figma, listar as telas, exportar imagens e ler as propriedades de cada elemento: cores, fontes, tamanhos e espaçamentos.

O primeiro uso foi o mais simples: tirar do arquivo as cores e as fontes de cada loja, com o código exato.

![Style guide da loja Stronger com as cores amarelo, grafite, preto, cinza e branco e as fontes Cairo e Rajdhani, extraídos do arquivo do Figma](./tokens.webp)

*As cores e as fontes da Stronger, lidas direto do arquivo, como estavam no layout.*

Parece um detalhe. Mas é justamente o tipo de informação que, copiada à mão com conta-gotas, sai um pouco diferente, e esse "um pouco" se espalha pelo site inteiro.

## Da tela inteira aos blocos

Um layout de loja virtual no Figma é uma tela comprida: cabeçalho, banner, categorias, vitrines de produto, banners secundários, newsletter e rodapé. Para o portfólio, eu precisava contar o projeto em quatro blocos.

A IA exportou as telas, separou as faixas e montou uma folha com as opções de recorte. Eu escolhi quais entravam.

![Tela da Garotada Store no Figma com as faixas de recorte, ao lado dos quatro blocos que entraram na página do caso](./do-figma-ao-caso.webp)

*À esquerda, a tela no Figma. À direita, os quatro blocos que contam o projeto no site.*

Aqui apareceu um problema que todo designer conhece: conteúdo de exemplo. Os layouts tinham o mesmo produto repetido em todos os cards, textos em lorem ipsum e, no rodapé, os contatos da plataforma no lugar dos da loja. Tudo isso era normal durante o projeto, mas não podia ir para o portfólio. A solução foi recortar os blocos antes do rodapé e escolher faixas em que o conteúdo de exemplo não aparecesse.

## Quando o layout não tem celular

Duas das três lojas só tinham a versão de computador no arquivo do Figma.

Para o caso no portfólio, eu precisava mostrar as duas. Em vez de inventar uma tela nova, montei a versão de celular com as peças do próprio arquivo: as fotos originais, os banners exportados, os cards de produto e as fontes da marca.

![Página inicial da Gutex no computador, vinda do Figma, ao lado da versão de celular montada com as peças do mesmo arquivo](./mobile.webp)

*A versão de computador veio do Figma. A de celular foi montada com as mesmas peças, mantendo o layout fiel à marca.*

Esse caso mostra o item que mais faz falta num handoff: as duas versões da tela, ou ao menos a regra de como o layout se adapta. Sem ela, quem desenvolve decide sozinho.

## O que faz um arquivo virar código fácil

Depois de anos entregando layout para desenvolvedores, e agora desenvolvendo também, a minha lista é curta e prática.

Cores e textos precisam existir como estilos ou variáveis, porque é isso que vira o tema no código. Os espaçamentos precisam seguir uma escala, como 8, 16, 24 e 32, e não 13, 17 e 22. O auto layout precisa estar aplicado, para a tela se comportar no Figma como vai se comportar no navegador. Os componentes precisam ter estados: o botão normal, com o mouse em cima, desativado e carregando.

E o conteúdo precisa ser o mais real possível. Lorem ipsum esconde o título que quebra em três linhas, o nome de produto que não cabe no card e o preço com centavos que empurra o botão para baixo.

Hoje, como também desenvolvo, eu sou a pessoa que recebe o arquivo. Então organizo o Figma como gostaria de recebê-lo, e a passagem para o código fica quase sem perguntas. O checklist abaixo é o que eu confiro antes de considerar um layout pronto para desenvolvimento.

Os três casos completos estão no [portfólio](/portfolio): [Stronger](/casos/stronger), [Gutex](/casos/gutex) e [Garotada Store](/casos/garotada-store).
