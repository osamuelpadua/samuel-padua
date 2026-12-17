---
titulo: "A IA pegou o mouse. E agora alguém precisa desenhar a hora de devolver"
linhaFina: "O Skydive, da OpenAI, opera o Mac enquanto você assiste. Para quem desenha produto, a novidade está em como a tela passa a ser dividida entre a pessoa e o agente."
descricao: "O Skydive da OpenAI opera o computador por voz ou texto. O que isso muda para quem desenha telas que agora também são usadas por agentes."
trilha: bastidor
data: 2026-12-17
ordem: 1
palavraChave: agente de IA que usa o computador
destaqueCapa: "IA no mouse"
relacionados: [seguranca-ia-ux-agentes-autonomos, ia-assiste-video-design]
salvar:
  tipo: checklist
  titulo: "5 perguntas para revisar um fluxo que agora também é usado por agentes"
  itens:
    - { titulo: "Rótulos que dizem o que fazem", texto: "Cada ação importante tem um nome claro na tela, sem depender de um ícone solto." }
    - { titulo: "Estado sempre à vista", texto: "O que está acontecendo na tela aparece o tempo todo, e não só depois de uma animação ou de passar o mouse." }
    - { titulo: "Nada surge sem aviso", texto: "Modais e mudanças de tela aparecem como consequência de uma ação, não do nada no meio do fluxo." }
    - { titulo: "Interrupção a um gesto", texto: "Se o produto tem agente, a pessoa consegue parar ou retomar o controle sem abrir menu." }
    - { titulo: "Confirmação na medida", texto: "A pausa para revisar fica guardada para o que não volta atrás, como enviar ou apagar, e não aparece em todo clique." }
---

No dia 14 de dezembro a OpenAI apresentou o Skydive, um modo novo do app do ChatGPT para Mac que vê a tela e opera o computador enquanto você assiste. Ele clica, digita e navega entre apps. Você pode falar ou escrever o que quer, mudar de ideia no meio e, se não gostar do caminho, é só mexer o mouse para pegar o controle de volta.

A promessa principal é velocidade. Até aqui, os agentes que usam o computador trabalhavam tirando uma foto da tela, pensando, clicando e tirando outra foto. O Skydive acompanha a tela como vídeo ao vivo. Segundo a OpenAI, isso deixa o agente mais de 10 vezes mais rápido que o recurso de uso de computador que o ChatGPT já tinha. No teste OSWorld 2.1, a precisão ficou parecida com a do recurso antigo, mas cada tarefa caiu de cerca de 11 minutos para cerca de 2.

Para quem desenha produto, a notícia mais interessante não está no número. Está no jeito como a OpenAI resolveu a convivência entre a pessoa e o agente na mesma tela. É um problema que vai chegar aos nossos produtos também.

## O que foi lançado

Os pontos principais, pela página oficial da OpenAI:

- **Como começa:** por um ícone no app do ChatGPT, pelo Dock ou por atalho de teclado.
- **Voz e texto:** dá para alternar entre os dois na mesma sessão, e o Skydive pode começar o primeiro passo enquanto você ainda está explicando o resto.
- **Camada por cima da tela:** ele consegue mostrar o caminho por cima dos apps. O exemplo da OpenAI é ensinar máscara de camada num editor de fotos, circulando onde clicar.
- **Quem manda:** a entrada da pessoa sempre tem prioridade. Mexer o mouse tira o controle do agente. Também dá para parar pelo botão na tela ou apertando Esc duas vezes.
- **Pausa antes do que é sério:** antes de enviar uma mensagem ou apagar arquivos de vez, ele espera alguns segundos.
- **Quem pode usar:** começou no macOS para assinantes Pro fora do Espaço Econômico Europeu, Reino Unido e Suíça, e para assinantes Business Premium no mundo todo. A OpenAI diz que a versão para Windows vem em breve, ainda sem data.

Tem um limite importante. O Skydive gasta muito processamento: no plano Pro mais barato, a cota da semana inteira rende cerca de 5 horas de uso, segundo a própria OpenAI. Ou seja, por enquanto é ferramenta de quem paga caro, não de todo mundo.

## Sua interface agora tem dois usuários

Durante anos a gente desenhou telas pensando em uma pessoa com mouse e teclado. Com agentes como o Skydive, o mesmo botão passa a ser apertado por um modelo que lê a tela como vídeo. Ele não usa uma API escondida. Ele usa a interface que você desenhou.

Isso muda o que conta como interface bem feita. Um botão sem rótulo claro, um estado que só aparece no hover, um modal que surge do nada no meio de um fluxo: tudo isso já atrapalhava pessoas e agora atrapalha agentes também. A própria OpenAI avisa que o Skydive precisa esperar apps e sites responderem, e que alguns apps limitam a velocidade com que podem ser operados. Em outras palavras, a qualidade da sua interface passa a influenciar o desempenho de quem a usa por delegação.

Na prática, algumas perguntas entram na revisão de um fluxo:

- Cada ação importante tem um rótulo que diz o que faz, sem depender de ícone solto?
- O estado da tela é visível o tempo todo, ou só aparece depois de uma animação ou de passar o mouse?
- As confirmações acontecem nos momentos certos, ou o fluxo interrompe à toa?

São perguntas de acessibilidade e clareza que já eram boas. Agora elas também valem para o usuário que não é gente.

## Controle compartilhado vira padrão de produto

O detalhe que mais vale estudar no Skydive é a regra de que a pessoa sempre ganha. Basta mexer o mouse e o agente solta. Isso parece simples, mas resolve a pergunta mais difícil de qualquer produto com agente: em que momento quem está no comando é a pessoa?

A OpenAI montou três camadas para isso. A primeira é ver: o agente trabalha na sua frente, e a empresa diz que vai dar para deixar o cursor dele mais lento para acompanhar melhor. A segunda é interromper sem cerimônia: mouse, Esc duas vezes ou botão de parar. A terceira é a pausa antes do que não volta atrás, como enviar ou apagar.

Quem desenha produto com IA dentro, seja um assistente que preenche formulário ou um agente que responde clientes, pode copiar essa lógica. Mostrar o que o agente está fazendo enquanto faz. Deixar a interrupção a um gesto de distância, sem menu. E guardar a confirmação para os momentos em que o erro custa caro, para que ela não vire um clique automático.

## O tutorial sai do vídeo e vai para dentro do software

O exemplo escolhido pela OpenAI diz muito: ensinar máscara de camada num editor de fotos, marcando na própria tela onde clicar. É o tipo de coisa que hoje se aprende em vídeo no YouTube, pausando a cada passo.

Se esse modelo pegar, o onboarding de ferramentas complexas muda de lugar. Em vez de um tour com balões que a equipe de produto desenha uma vez, o agente explica em cima do caso real da pessoa, no momento em que ela travou. Para designers de produto isso abre duas frentes. Uma é deixar a própria ferramenta fácil de ser explicada por um agente, com nomes consistentes e caminhos previsíveis. A outra é usar isso a nosso favor para aprender software novo mais rápido.

## O que eu faria agora

Não precisa assinar o plano mais caro para tirar proveito disso. Dá para pegar um fluxo do seu produto e fazer um teste simples: se alguém só pudesse ver a tela e descrever o que está acontecendo em voz alta, a tela daria conta? Onde ela esconde informação, onde ela muda sem avisar, onde ela pede confirmação demais ou de menos?

E, se o seu produto tem algum agente, vale olhar com calma a resposta da OpenAI para a pergunta de quem manda. Segundo a empresa, o Skydive sempre vai dar prioridade ao que a pessoa faz sobre o que o agente faz. É uma boa regra para qualquer interface que agora vai ser dividida entre gente e máquina.

Se você quer conversar sobre como preparar as telas do seu produto para esse novo tipo de usuário, [me chama no WhatsApp](https://wa.me/5516982006729).

## Perguntas frequentes

### O que é o Skydive da OpenAI?

É um modo do app do ChatGPT para Mac, lançado em 14 de dezembro de 2026, que vê a tela e opera o computador a partir de comandos de voz ou texto. Ele clica, digita e navega entre apps enquanto você acompanha.

### Quem pode usar o Skydive?

Segundo a OpenAI, assinantes Pro fora do Espaço Econômico Europeu, Reino Unido e Suíça, e assinantes Business Premium no mundo todo, por enquanto só no macOS. A versão para Windows ainda não tem data.

### Como a pessoa retoma o controle do agente?

Basta mexer o mouse, porque a entrada da pessoa sempre tem prioridade. Também dá para parar pelo botão na tela ou apertando Esc duas vezes.

### O que muda para quem desenha interfaces?

As telas passam a ser usadas também por agentes que leem a interface como vídeo. Rótulos claros, estados visíveis e confirmações nos momentos certos ajudam as pessoas e também quem usa o produto por delegação.

## Referências

- OpenAI (2026). Meet Skydive. [openai.com](https://openai.com/index/meet-skydive/)
- Al Jazeera (2026). OpenAI launches AI tool allowing users to control their computer by voice. [aljazeera.com](https://www.aljazeera.com/economy/2026/12/15/openai-launches-ai-interface-for-controlling-computer-by-voice)
- The Deep View (2026). OpenAI's Skydive shifts how we interact with AI. [thedeepview.com](https://www.thedeepview.com/articles/openai-s-skydive-shifts-how-we-interact-with-ai)
