---
titulo: "Vibe coding: fazer um app em uma tarde é fácil. Difícil é ele aguentar o primeiro cliente"
linhaFina: "Descrever um app para a IA e ver ele funcionando em minutos virou moda. Uma pesquisa com 22 profissionais de produto mostra onde esse caminho trava e o que conferir antes do ar."
descricao: "Vibe coding na prática: o que uma pesquisa com 22 profissionais de produto encontrou e o que conferir antes de colocar um app feito com IA nas mãos de clientes."
trilha: bastidor
data: 2026-12-05
ordem: 19
palavraChave: vibe coding
destaqueCapa: "1 tarde"
relacionados: [ia-escreve-codigo-quem-garante, senha-no-codigo-github]
salvar:
  tipo: checklist
  titulo: "Do protótipo ao app no ar: o que conferir"
  itens:
    - { titulo: "Você sabe explicar como ele funciona?", texto: "Não precisa ler cada linha. Precisa saber onde ficam os dados, quem pode ver o quê e o que acontece quando algo falha." }
    - { titulo: "Funcionou fora do seu computador?", texto: "É comum o que roda no seu computador quebrar quando vai para o servidor. Teste no endereço real." }
    - { titulo: "Tem senha ou chave no código?", texto: "A IA às vezes coloca a chave do banco de dados direto no código. Ela precisa ficar fora dele, em configuração protegida." }
    - { titulo: "Testou o caso errado?", texto: "E-mail inválido, campo vazio, dois cliques seguidos no botão de pagar. O protótipo só foi testado no caminho feliz." }
    - { titulo: "Tem teste automático?", texto: "Cada mudança nova pode quebrar algo antigo. Sem teste, você só descobre quando um cliente reclama." }
    - { titulo: "Existe histórico das mudanças?", texto: "Com controle de versão, um erro de hoje se desfaz em minutos. Sem ele, você volta a pedir para a IA consertar e torce." }
    - { titulo: "Alguém além de você revisou?", texto: "Quem fez o pedido para a IA tende a confiar no resultado. Outra pessoa olha com menos boa vontade, e acha mais coisa." }
---

"Vibe coding" é o nome que pegou para um jeito novo de criar software: você descreve o que quer para uma IA, ela escreve o código, você olha o resultado e pede ajustes, sem necessariamente ler o que foi escrito. Em uma tarde, sai um aplicativo que abre, tem botões e parece funcionar.

Entre designers, o assunto virou debate. Há textos dizendo que o vibe coding é um beco sem saída e outros dizendo que nenhum designer pode ficar de fora. Eu fico no meio, porque uso IA para escrever código todos os dias e vejo as duas coisas acontecerem.

## O que a pesquisa encontrou

Um grupo de pesquisadores de universidades e empresas da Europa e dos Estados Unidos entrevistou 22 profissionais de produto sobre como usam o vibe coding. O estudo está [publicado no arXiv](https://arxiv.org/abs/2509.10652v2) e descreve um ciclo de quatro etapas: ideia, geração pela IA, correção de erros e revisão.

Os benefícios apareceram rápido: testar ideias mais depressa, mais espaço para criatividade e gente que não programa conseguindo participar da construção. Os problemas também: código pouco confiável, dificuldade de ligar o aplicativo a outros sistemas e dependência excessiva da IA.

Na primeira versão do estudo, os autores fazem uma observação que me parece a mais importante: a confiança no que a IA entrega pode enfraquecer o senso crítico, e quem mais aproveita a ferramenta é quem já sabe programar. Ou seja, a IA acelera quem sabe conferir e engana quem não sabe.

## Onde o protótipo trava

Na [Smashing Magazine](https://smashingmagazine.com/2025/09/intent-prototyping-pure-vibe-coding-enterprise-ux/), o designer Yegor Gilyov mostra um exemplo concreto. Ele pediu à IA um aplicativo para acompanhar testes de produto, e a página de ideias saiu desligada dos testes, como se fossem dois sistemas diferentes. Tudo funcionava na tela. O modelo por trás estava errado.

É o tipo de erro que não aparece na demonstração. Aparece quando o primeiro cliente de verdade tenta fazer algo que ninguém testou, ou quando você precisa mudar uma regra três meses depois e ninguém sabe onde ela está no código.

## Como eu trabalho

Para a fase de ideia, o vibe coding funciona bem: dá para testar um fluxo ou mostrar uma interação e descobrir rápido se a ideia faz sentido. Nessa fase, o código pode ser jogado fora.

Quando algo vai para o ar, com dados de pessoas reais, o processo muda. Escrevo os testes antes, reviso o que a IA entregou, mantenho o histórico de cada mudança e confiro onde ficam as senhas. Contei esse processo em [quem garante que o código da IA funciona](/blog/ia-escreve-codigo-quem-garante), e o cuidado com as chaves está no post sobre [senha no código](/blog/senha-no-codigo-github).

Se você fez um aplicativo com IA e está pensando em colocar clientes nele, passe pelo checklist abaixo antes. E se quiser uma segunda opinião sobre o que já está pronto, [me chama no WhatsApp](https://wa.me/5516982006729).
