---
titulo: "Mandei um print do celular. Em 20 minutos o site estava corrigido e no ar"
linhaFina: "Um bastidor real: o print do iPhone, o pedido para a IA no VS Code, a comparação de antes e depois, os testes, o GitHub e a publicação. Mostro onde a IA acelera e onde eu continuo decidindo."
descricao: "Produtividade com IA no dia a dia: do print no celular ao site corrigido em 20 minutos, com Claude Code, VS Code, GitHub e testes automáticos."
trilha: bastidor
data: 2026-12-04
ordem: 6
palavraChave: produtividade com IA
destaqueCapa: "20 min"
relacionados: [claude-ou-chatgpt, ia-escreve-codigo-quem-garante]
salvar:
  tipo: framework
  titulo: "Como pedir um ajuste para a IA e receber certo"
  itens:
    - { titulo: "Mostre onde está o problema", texto: "Um print ou o endereço exato da página. A IA acerta mais quando vê o que você está vendo." }
    - { titulo: "Diga o que incomoda", texto: "'Está difícil de ler' explica melhor do que 'muda a cor'. Se tiver uma ideia de solução, diga também, como sugestão." }
    - { titulo: "Limite o alcance", texto: "'Só no celular', 'só nesta página'. Sem limite, um ajuste pequeno vira mudança no site inteiro." }
    - { titulo: "Peça o antes e depois", texto: "Captura das duas versões, lado a lado. Você aprova olhando, sem ler código." }
    - { titulo: "Testes antes de publicar", texto: "Os testes automáticos rodam a cada mudança e conferem o que um ajuste pode ter quebrado em outra página." }
    - { titulo: "Uma mudança por vez", texto: "Um ajuste, um registro no histórico. Se algo der errado, dá para voltar só aquilo." }
---

Era madrugada e eu estava olhando o meu site no iPhone. No topo da página inicial, o texto em branco passava por cima da arte em azul e ficava difícil de ler. Tirei um print à 1h40 e mandei para a IA com que trabalho, o Claude, que roda dentro do VS Code e tem acesso ao código do site.

A mensagem foi mais ou menos esta: "no mobile, essa parte do topo está difícil de ler, tem um problema de contraste. Escurece atrás do texto ou empurra a imagem para a direita, só na versão de celular".

À 1h58, a correção estava registrada no GitHub. Pouco depois, a hospedagem já tinha publicado.

## O que aconteceu nesses 20 minutos

A IA encontrou o arquivo da página inicial e o trecho de estilo que valia só para telas pequenas. Fez três mudanças: empurrou a arte para a direita, escureceu a imagem e colocou um degradê preto atrás do texto. Tudo dentro da regra de celular, como eu tinha pedido.

![Tela do VS Code com o arquivo da página inicial aberto e a mudança destacada: as linhas antigas do estilo de celular em vermelho e as novas em verde, com o deslocamento da arte, o brilho reduzido e o degradê. À direita, o painel do Claude Code com o meu pedido, o print do iPhone e os passos que a IA seguiu](./vscode.webp)

*O pedido escrito do jeito que eu falaria com uma pessoa, e a mudança que ele virou no código.*

Depois, abriu a página nova num celular simulado, tirou uma captura e montou o antes e depois lado a lado.

![Comparação lado a lado do topo da página inicial de samuelpadua.com.br no celular: à esquerda, a versão antiga com a arte azul atrás do título; à direita, a versão corrigida, com a arte deslocada e um fundo mais escuro atrás do texto](./antes-depois.webp)

*À esquerda, como estava. À direita, a correção. O computador não mudou.*

Com a comparação aprovada, rodaram os testes automáticos do site: 220 verificações, em computador e celular, em todas as páginas. Só depois disso o código foi para o GitHub, e a hospedagem publicou sozinha.

![Linha do tempo do ajuste, com o logo de cada ferramenta: 1h40, print no iPhone; pedido para a IA; ajuste no estilo do celular; captura de antes e depois; 220 testes aprovados; 1h58, registro no GitHub; publicação automática](./linha-do-tempo.webp)

*O caminho completo, do print ao site publicado. A parte que levaria mais tempo, achar o trecho certo e testar, foi a que a IA fez.*

## O que eu fiz e o que a IA fez

Eu vi o problema, no meu celular, com o meu olho. A IA não teria percebido sozinha, porque para ela o texto estava lá e o código estava certo.

Eu também defini o limite: só no celular. E aprovei o resultado olhando a imagem, e não lendo código.

A IA fez a parte braçal: achar o arquivo, escrever o estilo, gerar as capturas, rodar os testes e publicar. Antes, só isso já seria uma hora de trabalho, sem contar o tempo de abrir o computador e lembrar onde ficava cada coisa.

## Uma noite inteira assim

Esse ajuste foi um entre vários da mesma noite. Pelo iPhone, eu tinha percebido que não havia como abrir o menu no celular e que alguns cards do blog saíam cortados. Os dois viraram correções com teste. Uns e-mails de alerta da hospedagem, que chegavam a cada publicação, foram investigados e resolvidos: havia um projeto duplicado tentando publicar o mesmo site.

O relatório Octoverse 2026, do GitHub, mostra que esse jeito de trabalhar se espalhou: segundo a cobertura do relatório, agentes de IA já começam mais de 40% das propostas de mudança de código na plataforma. O mesmo levantamento aponta onde está o novo gargalo: tem muito mais código sendo escrito do que gente revisando.

É por isso que os testes e a revisão vêm antes da velocidade. Escrevi sobre isso no post [a IA escreve o código, quem garante que ele funciona?](/blog/ia-escreve-codigo-quem-garante).

## O que isso muda para quem contrata

Um ajuste que antes entrava numa fila e levava dias agora pode sair no mesmo dia, às vezes na mesma conversa. Isso vale para correção, para texto novo e para página nova.

O jeito de pedir faz diferença, e a lista abaixo é a que eu uso, seja falando com a IA, seja recebendo pedido de cliente. Se quiser trabalhar assim no seu site, [me chama no WhatsApp](https://wa.me/5516982006729).
