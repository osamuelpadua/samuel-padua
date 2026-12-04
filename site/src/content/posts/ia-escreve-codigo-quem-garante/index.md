---
titulo: "A IA escreve o código. Quem garante que ele funciona e é seguro?"
linhaFina: "Código gerado por IA parece pronto e às vezes está errado de um jeito que só aparece depois. Mostro como confiro o que ela escreve, com testes e revisões reais."
descricao: "Desenvolvimento com IA: como testes automáticos e revisão garantem que o código funciona e 7 perguntas para quem vai construir o seu sistema."
trilha: bastidor
data: 2026-12-04
ordem: 15
palavraChave: desenvolvimento com IA
destaqueCapa: "3 failed"
relacionados: [redesenhei-meu-site-com-ia, site-invadido-seguranca]
salvar:
  tipo: checklist
  titulo: "7 perguntas para quem vai construir o seu sistema"
  itens:
    - { titulo: "Você usa IA? Em quê?", texto: "Usar não é problema. O problema é não saber dizer em que parte ela entra e quem confere o que ela fez." }
    - { titulo: "Quem revisa o código?", texto: "Todo código, escrito por pessoa ou por IA, precisa ser lido por alguém antes de ir para o ar." }
    - { titulo: "Tem testes automáticos?", texto: "Peça para ver. Pergunte o que eles conferem e quando rodam." }
    - { titulo: "Onde ficam os dados?", texto: "Em que serviço, em que país, quem tem acesso e como isso atende à LGPD, ainda mais se forem dados de saúde." }
    - { titulo: "Como é o backup?", texto: "Com que frequência, onde fica guardado e quando foi a última vez que alguém testou a restauração." }
    - { titulo: "Eu tenho acesso ao código?", texto: "O código e o histórico de mudanças devem ficar num repositório em seu nome, ou com acesso garantido a você." }
    - { titulo: "E se você sumir?", texto: "Outra pessoa consegue continuar o projeto? Código organizado, documentado e testado é o que garante isso." }
---

Hoje dá para pedir a uma IA "faz uma página de agendamento" e receber, em segundos, um código que roda. A tela aparece, os botões funcionam, parece pronto.

O problema é o "parece". Código gerado por IA costuma estar certo no caso comum e errado num detalhe: o formulário que aceita um e-mail inválido, a página que some no celular de quem usa letra grande, o dado que fica visível para quem não deveria ver. Esses erros não aparecem na demonstração. Aparecem com o sistema no ar, na mão do cliente.

Uso IA todos os dias para escrever código. O que mudou no meu trabalho foi o que vem antes e depois de ela escrever.

## Primeiro o teste, depois o código

Antes de pedir uma funcionalidade nova, escrevo o teste que diz o que ela precisa fazer. Esse teste roda e falha, porque a funcionalidade ainda não existe. Só depois a IA escreve o código, e o trabalho termina quando o teste passa.

![Saída do terminal com 3 testes do blog falhando e 1 passando, seguida, depois da implementação, de 8 testes passando](./falhou.webp)

*A saída real dos testes deste blog. Escritos antes da página existir, eles falharam. Depois da implementação, passaram.*

Parece burocracia, mas o teste que falha primeiro prova que ele testa alguma coisa. Um teste escrito depois do código tende a confirmar o que o código já faz, inclusive o que ele faz errado.

## Regras que a máquina confere sozinha

Alguns testes valem para o site inteiro. No meu, cada página passa pelas mesmas verificações sempre que algo muda: se carrega, se tem um título principal só, se toda imagem tem descrição, se nada fica invisível para quem desligou as animações do computador e se a página não busca nada em servidores de terceiros.

![Trecho do código de testes do site, com as verificações de imagens sem descrição e de elementos invisíveis com movimento reduzido](./teste.webp)

*Duas das regras, no código real. Elas rodam em todas as páginas, no computador e no celular.*

Essas regras existem porque cada uma já falhou alguma vez. A do movimento reduzido nasceu de um bug que eu encontrei no meu próprio computador. Quando um problema vira teste, ele não volta sem alguém perceber.

## A revisão encontra o que o teste não cobre

Teste só confere o que alguém pensou em conferir. Por isso, além dos testes, cada etapa do trabalho passa por uma revisão: uma leitura atenta do que mudou, procurando o que pode dar errado.

![Lista de achados reais de revisão do redesign do site: acessibilidade, contraste, movimento, leitor de tela, teste incompleto e seletor amplo demais](./revisao.webp)

*Achados reais das revisões do meu site. Em todos esses casos, o site funcionava e os testes passavam.*

Repare no tipo de problema. O link para pular direto ao conteúdo não aparecia para quem navega pelo teclado. Um bloco usava texto branco fixo, que ficaria ilegível se o fundo fosse claro. Um efeito não respeitava quem prefere menos movimento na tela. Nada disso quebra uma demonstração, e todos esses problemas afetam alguém de verdade.

Alguns achados foram corrigidos na hora. Outros ficaram anotados com prioridade, para não se perderem. O que não pode acontecer é ninguém olhar.

## Segurança não é um teste a mais

Para sites de apresentação, a forma mais simples de segurança é ter pouca coisa exposta, e eu falo disso no [post sobre sites invadidos](/blog/site-invadido-seguranca). Em sistemas, com login, dados de clientes e pagamentos, a conversa é outra.

Aí entram perguntas que nenhuma IA responde sozinha: quem pode ver qual dado, o que acontece se uma senha vazar, onde ficam os backups, como os dados de saúde são tratados pela LGPD. A IA ajuda a escrever o código que implementa essas decisões. As decisões precisam ser de uma pessoa que entende o negócio e responde por ele.

## O que perguntar antes de contratar

Se você vai contratar alguém para construir um site ou um sistema, a pergunta "você usa IA?" diz pouco. Quase todo mundo usa, ou vai usar. A pergunta útil é como essa pessoa garante que o resultado funciona, e as sete perguntas abaixo ajudam a descobrir isso em uma conversa.

Elas servem para mim também. Se quiser fazê-las sobre o seu projeto, [me chama no WhatsApp](https://wa.me/5516982006729). Os bastidores de como trabalho estão no post sobre [como redesenhei e publiquei meu site com IA](/blog/redesenhei-meu-site-com-ia).
