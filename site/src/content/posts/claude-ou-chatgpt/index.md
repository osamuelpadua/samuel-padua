---
titulo: "Claude passou o ChatGPT entre os designers. O que isso diz sobre o trabalho"
linhaFina: "Em 2026, mais designers usam o Claude do que o ChatGPT. O motivo tem menos a ver com qual IA é mais inteligente e mais com onde ela trabalha: dentro do projeto ou numa janela de conversa."
descricao: "Claude ou ChatGPT para design e desenvolvimento? Por que o Claude passou o ChatGPT entre designers em 2026 e como escolher a IA certa."
trilha: bastidor
data: 2026-12-04
ordem: 4
palavraChave: Claude ou ChatGPT
destaqueCapa: "Claude × GPT"
relacionados: [figma-esta-morrendo, do-print-ao-site-no-ar]
salvar:
  tipo: framework
  titulo: "6 perguntas para escolher uma IA de trabalho"
  itens:
    - { titulo: "Onde ela trabalha?", texto: "Numa janela de conversa ou dentro dos seus arquivos. A segunda poupa o copiar e colar, e é aí que está o ganho de tempo." }
    - { titulo: "O que ela consegue ler?", texto: "Só o que você cola ou o projeto inteiro, o arquivo do Figma e o histórico de mudanças." }
    - { titulo: "Como você confere o resultado?", texto: "Testes automáticos, revisão, comparação de antes e depois. Sem conferência, a velocidade vira retrabalho." }
    - { titulo: "Que dados você vai mostrar a ela?", texto: "Dado de cliente e de paciente tem regra. Veja o que o plano usa para treinar e o que você pode colar ali." }
    - { titulo: "Ela conversa com suas ferramentas?", texto: "Figma, VS Code, GitHub, Google Drive. Quanto menos você carrega informação de um lugar para outro, melhor." }
    - { titulo: "Quanto custa no uso real?", texto: "Planos têm limite de uso. Teste uma semana de trabalho de verdade antes de decidir." }
---

Até 2025, quando um designer dizia que usava IA, quase sempre era o ChatGPT. Em 2026, isso mudou.

O relatório AI in Design 2026, que ouviu 906 designers em março, encontrou 78% usando o Claude e 65% usando o ChatGPT. Na pesquisa anterior, a ordem era a inversa. E 65% disseram usar o Claude Code, ferramenta que no ano passado nem tinha chegado ao público.

![Gráfico com os logos de cada ferramenta e dados do relatório AI in Design 2026: Claude com 78%, ChatGPT com 65% e Claude Code com 65% de uso entre designers](./numeros.webp)

*Dados do [AI in Design Report 2026](https://stateofaidesign.com/chapters/tools). Uma pessoa pode usar mais de uma ferramenta.*

Uso o Claude como ferramenta principal de trabalho, e acho que o motivo da virada está no último número.

## Do chat para dentro do projeto

O jeito mais comum de usar IA ainda é a janela de conversa. Você descreve o que quer, cola um trecho de código ou de texto, recebe uma resposta, copia de volta para o seu arquivo e repete. Funciona, mas boa parte do tempo vai no vai e vem.

O Claude Code trabalha de outro jeito. Ele roda dentro do editor de código, no meu caso o VS Code, e enxerga o projeto inteiro. Quando peço uma mudança, ele lê os arquivos que importam, altera o que precisa, roda os testes e me mostra o que mudou. Eu reviso e decido se fica.

![O mesmo pedido feito de dois jeitos. À esquerda, numa janela de chat do ChatGPT: a pessoa cola o CSS, recebe um trecho de resposta e ainda precisa copiar, colar no arquivo certo, testar e voltar à conversa. À direita, no VS Code com o Claude Code: a IA lê o arquivo, altera o estilo do celular, captura o antes e depois, roda os testes e deixa a mudança pronta para revisão](./chat-agente.webp)

*A diferença está em quem carrega a informação de um lado para o outro.*

Para quem desenha e também constrói, isso muda tudo. A IA consegue abrir o arquivo do Figma, entender as cores e os componentes e aplicar no código do site, sem eu servir de ponte.

## E o ChatGPT?

O ChatGPT continua sendo a IA mais conhecida do mundo e segue forte em muita coisa, como gerar e editar imagens, pesquisar e responder perguntas gerais. A OpenAI também tem a sua ferramenta de código, o Codex, que trabalha no mesmo modelo de agente.

E o VS Code, o editor mais usado por desenvolvedores, passou em 2026 a rodar agentes do Claude e do Codex ao lado do Copilot, o assistente do próprio GitHub. A disputa entre as empresas é real, e quem trabalha ganha com ela: dá para trocar de ferramenta sem trocar de editor.

## A pergunta que importa

"Qual é a melhor IA?" muda de resposta a cada lançamento. As perguntas que ajudam a decidir mudam pouco: onde ela trabalha, o que ela consegue ler, como você confere o que ela fez e que dados você vai mostrar a ela.

Esse último ponto merece atenção de quem atende clientes. Colar numa IA a lista de pacientes, um contrato ou a senha do servidor tem consequências, e eu falo disso no post sobre [senhas e chaves esquecidas no código](/blog/senha-no-codigo-github).

As seis perguntas abaixo são as que eu faço antes de colocar uma ferramenta nova no meu dia a dia. E se quiser ver como esse jeito de trabalhar funciona num projeto real, contei um bastidor de 20 minutos no post [do print ao site no ar](/blog/do-print-ao-site-no-ar).
