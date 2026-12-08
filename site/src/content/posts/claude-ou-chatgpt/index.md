---
titulo: "Claude passou o ChatGPT entre os designers. O que isso diz sobre o trabalho"
linhaFina: "Em 2026, mais designers usam o Claude do que o ChatGPT. O motivo tem menos a ver com qual IA é mais inteligente e mais com onde ela trabalha: dentro do projeto ou numa janela de conversa."
descricao: "Claude ou ChatGPT para design e desenvolvimento? Por que o Claude passou o ChatGPT entre designers em 2026, o que muda nos seus dados e como escolher."
trilha: bastidor
data: 2026-12-04
ordem: 4
palavraChave: Claude ou ChatGPT
destaqueCapa: "Claude × GPT"
relacionados: [figma-esta-morrendo, lgpd-site-consultorio]
salvar:
  tipo: framework
  titulo: "7 perguntas para escolher uma IA de trabalho"
  itens:
    - { titulo: "Onde ela trabalha?", texto: "Numa janela de conversa ou dentro dos seus arquivos. A segunda poupa o copiar e colar, e é aí que está o ganho de tempo." }
    - { titulo: "O que ela consegue ler?", texto: "Só o que você cola ou o projeto inteiro, o arquivo do Figma e o histórico de mudanças." }
    - { titulo: "Como você confere o resultado?", texto: "Testes automáticos, revisão, comparação de antes e depois. Sem conferência, a velocidade vira retrabalho." }
    - { titulo: "O seu plano treina com as suas conversas?", texto: "Nos planos pessoais do Claude e do ChatGPT, o padrão é treinar. Desligue nas configurações de privacidade ou use um plano empresarial." }
    - { titulo: "Que dados você vai mostrar a ela?", texto: "Dado de paciente é dado sensível pela LGPD. Nome, diagnóstico e contato não entram em conversa com IA, em plano nenhum, sem necessidade real." }
    - { titulo: "Ela conversa com suas ferramentas?", texto: "Figma, VS Code, GitHub, Google Drive. Quanto menos você carrega informação de um lugar para outro, melhor." }
    - { titulo: "Quanto custa no uso real?", texto: "Planos têm limite de uso. Teste uma semana de trabalho de verdade antes de decidir." }
---

Até 2025, quando um designer dizia que usava IA, quase sempre era o ChatGPT. Em 2026, isso mudou.

O relatório AI in Design 2026, que ouviu 906 designers em março, encontrou 78% usando o Claude e 65% usando o ChatGPT. Na pesquisa anterior, a ordem era a inversa. E 65% disseram usar o Claude Code, ferramenta que no ano anterior nem tinha chegado ao público.

![Gráfico com os logos de cada ferramenta e dados do relatório AI in Design 2026: Claude com 78%, ChatGPT com 65% e Claude Code com 65% de uso entre designers](./numeros.webp)

*Dados do [AI in Design Report 2026](https://stateofaidesign.com/chapters/tools). Uma pessoa pode usar mais de uma ferramenta.*

Fora do design, o quadro é outro. O ChatGPT continua sendo, de longe, a IA mais usada do mundo: a OpenAI informou [900 milhões de usuários por semana](https://www.eweek.com/news/chatgpt-hits-900m-weekly-users/) em fevereiro de 2026. A virada aconteceu num grupo específico, o de quem usa IA para produzir trabalho técnico, e o último número do relatório ajuda a explicar por quê.

## Do chat para dentro do projeto

O jeito mais comum de usar IA ainda é a janela de conversa. Você descreve o que quer, cola um trecho de código ou de texto, recebe uma resposta, copia de volta para o seu arquivo e repete. Funciona, mas boa parte do tempo vai no vai e vem.

O Claude Code trabalha de outro jeito. Ele roda dentro do editor de código, como o VS Code, e enxerga o projeto inteiro. Quando a pessoa pede uma mudança, ele lê os arquivos que importam, altera o que precisa, roda os testes e mostra o que mudou. A pessoa revisa e decide se fica.

![O mesmo pedido feito de dois jeitos. À esquerda, numa janela de chat do ChatGPT: a pessoa cola o CSS, recebe um trecho de resposta e ainda precisa copiar, colar no arquivo certo, testar e voltar à conversa. À direita, no VS Code com o Claude Code: a IA lê o arquivo, altera o estilo do celular, captura o antes e depois, roda os testes e deixa a mudança pronta para revisão](./chat-agente.webp)

*A diferença está em quem carrega a informação de um lado para o outro.*

Esse modelo de trabalho tem nome: agente. Em vez de responder, a IA executa uma sequência de passos com as ferramentas que recebeu. Para quem desenha e também constrói, isso muda a rotina, porque a IA consegue abrir o arquivo do Figma, entender as cores e os componentes e aplicar no código do site, sem uma pessoa servindo de ponte.

## As empresas foram pelo mesmo caminho

O movimento aparece também no dinheiro. O [relatório de IA corporativa da Menlo Ventures](https://menlovc.com/wp-content/uploads/2026/11/menlo_ventures_enterprise_ai_report-2026-110326.pdf), de novembro de 2026, estima que a Anthropic, empresa do Claude, fica com 55% do que as empresas americanas gastam com modelos de linguagem pela API, contra 31% da OpenAI.

Vale um cuidado com esse número: a Menlo Ventures é investidora da Anthropic. Ainda assim, o relatório liga o crescimento do gasto ao mesmo fenômeno que aparece entre os designers, o uso de agentes no lugar de janelas de conversa.

## E o ChatGPT?

O ChatGPT segue forte em muita coisa, como gerar e editar imagens, pesquisar e responder perguntas gerais. A OpenAI também tem a sua ferramenta de código, o Codex, que trabalha no mesmo modelo de agente.

E o VS Code, o editor mais usado por desenvolvedores, passou em 2026 a rodar agentes do Claude e do Codex ao lado do Copilot, o assistente do próprio GitHub. A disputa entre as empresas é real, e quem trabalha ganha com ela: dá para trocar de ferramenta sem trocar de editor.

## O que acontece com o que você cola

Para quem atende clientes ou pacientes, a escolha da ferramenta também é uma escolha sobre dados.

Em agosto de 2025, a Anthropic [mudou os termos dos planos pessoais do Claude](https://www.anthropic.com/news/updates-to-our-consumer-terms) (Free, Pro e Max). As conversas e sessões de código passaram a ser usadas para treinar os modelos, a menos que o usuário desligue a opção nas configurações de privacidade. Quem deixa ligado tem os dados guardados por até cinco anos. Quem desliga volta à retenção de 30 dias. Os planos empresariais e o uso pela API ficaram fora dessa mudança.

O ChatGPT funciona de forma parecida nos planos pessoais: o padrão é usar as conversas para melhorar os modelos, e a opção fica em Configurações, Controles de dados. Os planos para empresas não treinam com os dados por padrão.

Desligar o treino resolve uma parte. A outra é decidir o que nunca entra numa conversa com IA. Pela LGPD, dado de saúde é dado sensível, e colar uma lista de pacientes, um prontuário ou um contrato com dados pessoais numa ferramenta externa é tratamento de dados como qualquer outro. O post sobre [a LGPD no site do consultório](/blog/lgpd-site-consultorio) explica o que isso exige, e o sobre [senhas e chaves esquecidas no código](/blog/senha-no-codigo-github) mostra o que acontece quando credenciais vão parar no lugar errado.

## A pergunta que importa

"Qual é a melhor IA?" muda de resposta a cada lançamento. As perguntas que ajudam a decidir mudam pouco: onde ela trabalha, o que ela consegue ler, como você confere o que ela fez e que dados você vai mostrar a ela.

As sete perguntas abaixo servem para avaliar qualquer ferramenta nova antes de colocá-la no dia a dia. E se quiser ver esse jeito de trabalhar num caso concreto, o post [do print ao site no ar](/blog/do-print-ao-site-no-ar) mostra uma correção feita em 20 minutos.
