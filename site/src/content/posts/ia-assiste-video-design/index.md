---
titulo: "A IA aprendeu a assistir. E isso muda como a gente revisa um fluxo"
linhaFina: "O GPT-6.3 Astra entende vídeo e áudio direto, e o agente do Figma aceita vídeo como referência. Para quem desenha produto, a IA chega mais perto do comportamento da interface no tempo."
descricao: "O GPT-6.3 Astra entende vídeo e áudio e o agente do Figma aceita vídeos. O que isso muda na revisão de protótipos e testes de usabilidade."
trilha: bastidor
data: 2026-12-16
ordem: 1
palavraChave: IA que entende vídeo no design
destaqueCapa: "IA que assiste"
relacionados: [figma-esta-morrendo, claude-ou-chatgpt]
salvar:
  tipo: checklist
  titulo: "5 passos para testar a IA na revisão de um fluxo em vídeo"
  itens:
    - { titulo: "Grave um fluxo curto", texto: "Um a dois minutos navegando no protótipo, de ponta a ponta, sem dados reais na tela." }
    - { titulo: "Peça a leitura de cada etapa", texto: "Peça ao modelo que descreva o que acontece em cada etapa e aponte onde falta feedback ou onde o estado da tela fica confuso." }
    - { titulo: "Compare com a sua leitura", texto: "Anote o que ele viu que você não tinha visto e o que ele inventou." }
    - { titulo: "Confira o consentimento", texto: "Antes de enviar uma sessão de teste, veja se os participantes aceitaram esse uso e se a política de dados da empresa permite." }
    - { titulo: "Leve para a crítica do time", texto: "Use a leitura da IA como uma segunda opinião rápida, não como a decisão sobre o que é um problema real." }
---

Durante muito tempo a conversa com a IA sobre design foi feita de prints. A gente tirava uma captura de tela, colava no chat e pedia uma opinião. Funciona para layout, hierarquia e texto. Mas uma interface não é uma imagem parada. Ela carrega, responde, demora, muda de estado. E quase tudo o que dá errado na experiência acontece justamente nesse intervalo entre um print e outro.

Na semana passada isso começou a mudar de um jeito mais concreto.

## O que foi lançado

No dia 11 de dezembro a OpenAI lançou o GPT-6.3 Astra no ChatGPT e no Codex, para os planos Plus, Pro, Business, Edu e Enterprise. A novidade que mais interessa aqui é a forma como o modelo lida com áudio e vídeo.

Segundo a OpenAI, o áudio é processado diretamente, sem passar por uma transcrição. Com isso o modelo percebe mudanças no tom de quem fala e sons de fundo que um texto transcrito perderia. No vídeo, os quadros são codificados em conjunto, o que gasta menos tokens e deixa a análise mais rápida e mais barata. O modelo também consegue voltar a poucos segundos de um vídeo longo com mais quadros por segundo, ou ouvir de novo um trecho curto de conversa.

Na API, o preço continua o mesmo da versão anterior: US$ 8 por milhão de tokens de entrada e US$ 40 por milhão de tokens de saída, com janela de contexto de 1,05 milhão de tokens.

O Figma foi na mesma direção. Nas notas de versão mais recentes, o agente do Figma Design passou a aceitar vídeos MP4 de até 50 MB como referência visual no chat. Ainda sem áudio, e o agente ainda não enxerga vídeos colocados no canvas.

São dois movimentos diferentes, de empresas diferentes, apontando para o mesmo lugar: vídeo virou entrada de trabalho, não só saída.

## Por que isso importa para quem desenha produto

O trabalho de um product designer é desenhar comportamento. A tela é só o retrato de um momento. O que define se uma experiência é boa está no que acontece entre os momentos: quanto tempo um carregamento leva, se o botão dá sinal de que foi tocado, se a transição explica para onde a pessoa foi, se o erro aparece na hora certa.

Nada disso cabe num print. Até agora, para discutir esses pontos com uma IA, a gente precisava descrever em palavras o que acontecia na tela. Com vídeo como entrada, dá para mostrar.

## Onde isso entra no processo

**Revisão de protótipo.** Grave o fluxo navegando no protótipo e peça uma leitura do caminho inteiro: onde o estado da tela não acompanha a ação, onde falta um feedback, onde duas telas seguidas tratam o mesmo elemento de jeitos diferentes. É uma segunda leitura rápida antes da crítica com o time, não um substituto dela.

**Síntese de testes de usabilidade.** Numa sessão de teste, o que a pessoa diz importa tanto quanto a pausa antes de clicar ou o tom de dúvida na voz. Um modelo que ouve o áudio direto, e não só a transcrição, pode ajudar a marcar esses momentos para você revisar depois. A decisão sobre o que é um problema real continua sendo sua.

**Referência de motion.** Em vez de descrever uma animação em três parágrafos, dá para anexar um vídeo curto de referência ao agente do Figma e partir dele. Isso encurta a conversa entre a ideia e o primeiro rascunho.

**Comparação de versões.** Duas gravações do mesmo fluxo, antes e depois de uma mudança, viram material para conversar sobre o que de fato melhorou, com o tempo e a sequência à vista.

## O que não muda

A IA aponta, mas não decide. Um modelo pode marcar uma hesitação no vídeo e errar a causa. Pode achar que uma transição está lenta quando ela foi pensada assim. Toda leitura automática precisa de alguém que conheça o contexto do produto e das pessoas que usam.

Também vale cuidado com o material. Gravação de teste de usabilidade tem rosto, voz e às vezes dados pessoais. Antes de enviar qualquer sessão para uma ferramenta de IA, confira se os participantes consentiram com esse uso e se a política de dados da sua empresa permite.

## Para testar esta semana

1. Grave um fluxo curto do seu protótipo, de um a dois minutos, sem dados reais.
2. Peça ao modelo que descreva o que acontece em cada etapa e aponte onde falta feedback ou onde o estado da tela fica confuso.
3. Compare a leitura com a sua própria e anote o que ele viu que você não tinha visto, e o que ele inventou.

O exercício diz muito sobre até onde dá para confiar nessa leitura no seu contexto.

O print continua útil. Mas, pela primeira vez, a IA consegue acompanhar a parte do design que sempre ficou fora dele: o tempo.

Se você quer trocar ideia sobre como usar a IA na revisão de fluxos do seu produto, [me chama no WhatsApp](https://wa.me/5516982006729).

## Perguntas frequentes

### O que o GPT-6.3 Astra faz com vídeo e áudio?

Segundo a OpenAI, o modelo processa o áudio diretamente, sem transcrição, e codifica os quadros de vídeo em conjunto, o que gasta menos tokens. Ele também pode voltar a poucos segundos de um vídeo longo com mais quadros por segundo ou ouvir de novo um trecho curto.

### O agente do Figma já entende vídeo?

Em parte. Pelas notas de versão do Figma, dá para anexar vídeos MP4 de até 50 MB no chat do agente como referência visual. O áudio ainda não é suportado, e o agente ainda não enxerga vídeos colocados no canvas.

### Dá para usar gravações de testes de usabilidade com IA?

Dá, com cuidado. Essas gravações costumam ter rosto, voz e dados pessoais. Antes de enviar, confira se os participantes consentiram com esse uso e se a política de dados da sua empresa permite.

### A IA substitui a crítica de design com o time?

Não. Ela serve como uma segunda leitura rápida, que aponta possíveis problemas. Pode errar a causa de uma hesitação ou estranhar uma transição que foi pensada assim, então a decisão continua com quem conhece o produto e as pessoas que usam.

## Referências

- OpenAI (2026). Introducing GPT-6.3 Astra. [openai.com](https://openai.com/index/introducing-gpt-6-3-astra/)
- OpenAI (2026). Documentação do modelo GPT-6.3 Astra, com janela de contexto e preços. [developers.openai.com](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- Figma (2026). Notas de versão: Attach videos to the Figma agent. [figma.com](https://www.figma.com/release-notes/)
- Hello Growth (2026). AI news, December 2026, com a data de lançamento do GPT-6.3 Astra. [hellogrowth.ai](https://hellogrowth.ai/en/blog/ai-news-december-2026)
