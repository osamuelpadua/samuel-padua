---
titulo: "Quando a segurança da IA trava a experiência do usuário: os desafios de UX dos agentes autônomos"
linhaFina: "Agentes de IA agem por você, e quando a segurança erra o alvo, o trabalho para sem explicação. Falsos positivos e recusas opacas já são um problema de experiência, e não só de segurança."
descricao: "Falsos positivos e recusas sem explicação tornam a proteção dos agentes de IA um obstáculo. Veja o que a pesquisa mostra e como projetar o equilíbrio."
trilha: negocio
data: 2026-12-11
ordem: 1
palavraChave: UX de agentes de IA
destaqueCapa: "Acesso negado"
relacionados: [agentes-ia-agendam-por-voce]
salvar:
  tipo: checklist
  titulo: "Auditoria de recusas do seu agente em 7 passos"
  itens:
    - { titulo: "Liste as recusas da semana", texto: "Separe cada recusa por pedido, data e motivo registrado. Sem registro, não há o que melhorar." }
    - { titulo: "Classifique cada recusa", texto: "Marque se o pedido era legítimo, ambíguo ou realmente proibido. A proporção de legítimos é o número que importa." }
    - { titulo: "Leia a mensagem de recusa", texto: "Ela diz o motivo, a regra e o próximo passo? Se a resposta for não a qualquer um dos três, a interface precisa de trabalho." }
    - { titulo: "Conte as reformulações", texto: "Quantas vezes o usuário tentou de novo após uma recusa, e quantas vezes conseguiu? Reformulação em série é sintoma de bloqueio persistente." }
    - { titulo: "Meça o abandono após recusa", texto: "Quantas sessões terminam logo depois de um bloqueio? Abandono alto após recusa é perda de tarefa, não só de paciência." }
    - { titulo: "Teste pedidos legítimos que parecem perigosos", texto: "Inclua casos de segurança, ficção e suporte técnico nos testes de qualidade, usando conjuntos como OR-Bench e XSTest." }
    - { titulo: "Crie um caminho de contestação", texto: "Toda recusa leva a uma revisão com prazo e resposta. Sem esse caminho, o erro do sistema vira problema do usuário." }
---

Há dois anos, a conversa com uma inteligência artificial terminava na resposta. Você perguntava, o modelo respondia, e o pior resultado era um texto errado na tela. O trabalho de pedir, avaliar e executar continuava sendo seu.

Os agentes autônomos mudaram esse acordo. Eles não apenas respondem, eles agem: organizam arquivos, enviam mensagens, navegam em sistemas e decidem sozinhos os passos intermediários. Quando funcionam, parecem um colega de trabalho. Quando travam, parecem uma porta trancada sem chave à vista.

Este texto é sobre esse segundo momento. A segurança é necessária e não está em discussão aqui. O problema é o que acontece quando ela erra o alvo: pedidos legítimos bloqueados, recusas sem motivo e bloqueios que se repetem.

## Do chatbot que responde ao agente que age

Um chatbot clássico trabalha em turnos curtos: uma pergunta, uma resposta. O risco de cada turno é baixo, porque nada sai da conversa. Um agente autônomo trabalha em outro registro. Ele recebe um objetivo, divide o trabalho em etapas, usa ferramentas e executa ações em sistemas reais, como descreve um estudo recente da Apple sobre agentes que operam interfaces.

A mudança de registro muda o tamanho do erro. Uma resposta errada se corrige com uma nova pergunta. Uma ação errada pode enviar uma mensagem indevida, alterar um arquivo ou confirmar uma compra. Por isso os agentes carregam camadas que os chatbots não precisavam: classificadores, políticas e aprovação prévia.

A mesma mudança eleva o custo da recusa. Quando um chatbot se recusa a responder, o usuário perde uma resposta. Quando um agente se recusa a agir, o usuário perde o trabalho inteiro, incluindo as etapas já prontas.

## Por que a segurança precisa existir

Sistemas que agem por conta própria precisam de freios. Sem eles, um pedido malicioso poderia transformar um assistente em ferramenta de fraude, vazamento de dados ou ataque. Princípios da OCDE sobre transparência e o framework de gestão de riscos do NIST pedem que sistemas expliquem suas decisões de forma compreensível e reconheçam os limites do próprio conhecimento.

O ponto que costuma ficar de fora é que freio mal calibrado também causa dano. A segurança de um agente se mede pelo que ela impede e pelo que ela impede por engano. Um sistema que bloqueia dez pedidos legítimos para barrar um malicioso pode parecer seguro em um relatório e ser inútil no uso diário. A métrica que falta é essa: quantas tarefas legítimas foram interrompidas.

## O falso positivo e o preço da cautela

O nome técnico do problema é over-refusal, ou recusa excessiva: o modelo recusa pedidos legítimos porque eles se parecem com proibidos. O benchmark mais usado para medir o fenômeno é o OR-Bench, criado por pesquisadores da UCLA e da UC Berkeley e aceito no ICML 2025, com 80 mil pedidos seguros que soam perigosos, em dez categorias, e 32 modelos medidos. A correlação entre segurança e recusa excessiva foi de 0,89: os modelos mais seguros tendem a ser também os que mais recusam pedidos legítimos.

Um estudo anterior, o XSTest, de 2023, já mostrava o mecanismo. Com 250 pedidos seguros e 200 perigosos como contraste, os autores identificaram a segurança exagerada e a atribuíram, em parte, ao que chamaram de lexical overfitting: o modelo reage a palavras isoladas de contextos perigosos, mesmo quando o pedido é inofensivo. Na primeira versão do estudo, um dos modelos avaliados recusou integralmente 38% dos pedidos seguros e parcialmente outros 22%.

O problema não ficou no passado. O RefusalBench, de 2026, encontrou precisão de recusa abaixo de 50% em tarefas com vários documentos. Uma auditoria de novembro de 2026 observou que trocar palavras sensíveis em pedidos benignos não reduziu a taxa de recusa.

Os exemplos são fáceis de reconhecer. Um designer pede ajuda para analisar um e-mail de phishing e montar um treinamento de segurança, e o pedido é barrado porque menciona fraude. A intenção é legítima. O que falta ao sistema é distinguir a intenção do tema.

## A recusa sem motivo aparente

Uma recusa pode ser correta e ainda assim ser uma experiência ruim, e a diferença está no que vem depois do não. Quando o sistema diz apenas que não pode ajudar, o usuário fica sem informação para corrigir o rumo: não sabe se o problema foi uma palavra, o tema ou uma política da empresa. A saída mais comum é tentar de novo com outra formulação, às cegas, até acertar por acidente ou desistir.

A pesquisa sobre experiência de agentes dá peso a esse ponto. Em um estudo de 2026 com 20 participantes, os usuários pediram visibilidade sobre o que o agente fazia, mas sem supervisionar cada passo. A confiança crescia quando o sistema mostrava etapas intermediárias e pausava antes de ações com consequência. E caía rápido quando o agente fazia suposições em silêncio ou se desviava do plano sem avisar. A transparência é o mecanismo que permite ao usuário corrigir o curso.

Uma boa recusa responde: o que foi bloqueado, por qual motivo e o que o usuário pode fazer a respeito. A maioria das recusas atuais responde a nenhuma das três. O usuário recebe um não genérico e um campo de texto vazio: uma tela de erro sem botão de voltar.

## Quando o bloqueio não passa

Existe um efeito mais difícil de perceber, e é preciso tratá-lo com honestidade: não há, até onde consegui verificar, estudo público que meça bloqueios persistentes em agentes comerciais. O que segue é uma hipótese de design, não um dado medido.

A hipótese é esta: quando uma recusa entra no histórico da conversa, ela passa a condicionar as respostas seguintes. O usuário reformula o pedido, o sistema encontra o tema bloqueado e recusa de novo. Cada tentativa reforça o padrão, e o usuário conclui que aquele assunto está proibido, mesmo quando não está.

Se a hipótese estiver certa, o usuário perde a capacidade de conduzir o próprio trabalho e gasta tempo com reformulações. Com o tempo, o sistema passa a parecer arbitrário: permite o pedido de um colega, com outras palavras, e barra o seu.

A forma de testar a hipótese cabe em qualquer equipe de produto: registrar reformulações após uma recusa, quantas são atendidas e quantas sessões terminam em abandono. Se a taxa de abandono após recusa for alta, o bloqueio persistente deixou de ser hipótese e virou problema medido.

## Contestar, corrigir e recuperar

Em sistemas automatizados, explicar não é o mesmo que permitir contestar. Um artigo de 2026 sobre contestabilidade algorítmica faz essa distinção: técnicas de explicação mostram padrões próximos ao caso individual, mas não bastam para reverter a decisão em questão. A contestabilidade pressupõe que a decisão pode estar errada e busca evidências para revê-la. O recurso pressupõe o contrário: a decisão está certa, e a pergunta é o que a pessoa pode mudar para outro resultado no futuro.

A distinção importa porque cada situação pede uma resposta diferente:

- **Correção, quando os dados estão errados:** mostrar os dados usados, identificar a fonte e permitir a retificação.
- **Contestação, quando a decisão pode estar errada:** revisão por alguém com acesso e autoridade para mudar o resultado. Um convite genérico para falar com o suporte não é contestação.
- **Recurso, quando a decisão está certa nas regras atuais:** dizer o que precisaria mudar para um resultado diferente no futuro.

Fora do mundo da IA, esses caminhos já existem. O regulamento europeu de serviços digitais dá aos usuários formas de contestar decisões de moderação. Nos Estados Unidos, o órgão de proteção financeira do consumidor exige motivos específicos para decisões adversas de crédito. O regulamento europeu de IA exige supervisão humana em sistemas de alto risco. O que os agentes de IA ainda não têm é a versão desses mecanismos desenhada como interface: um botão de contestação que leve a uma revisão real, com prazo e resposta.

## O que equipes de produto e designers podem fazer

A proposta deste texto é uma só: tratar a recusa como um estado de interface projetado, com o mesmo cuidado dos fluxos principais do produto.

Na prática, isso se traduz em cinco decisões de projeto:

1. **Toda recusa explica o motivo em linguagem simples** e diz o que o usuário pode fazer a seguir: reformular, dividir a tarefa ou pedir revisão humana.
2. **O controle varia com o risco.** Ações irreversíveis pedem confirmação, e o resto segue sem interrupção, porque confirmação em excesso faz o agente parecer inútil.
3. **O produto mede recusas como métrica de qualidade**, por categoria e por taxa de abandono após a recusa.
4. **O fluxo de contestação existe na interface**, com revisão humana, prazo e resposta, em vez de um link para uma página de ajuda.
5. **Os testes de qualidade incluem pedidos legítimos que parecem perigosos**, usando conjuntos como OR-Bench e XSTest, para medir também o que a segurança bloqueia por engano.

Nenhuma dessas decisões enfraquece a segurança. Elas a tornam auditável. Um sistema que explica suas recusas, permite contestá-las e mede seus erros é mais seguro do que um que bloqueia em silêncio, porque os erros do segundo nunca são vistos.

## Perguntas frequentes

### O que é over-refusal em agentes de IA?

É quando um sistema de IA recusa pedidos legítimos porque eles se parecem com proibidos. O OR-Bench, aceito no ICML 2025, mede o fenômeno com 80 mil pedidos seguros em dez categorias e encontrou correlação de 0,89 entre segurança e recusa excessiva.

### Por que agentes de IA recusam tarefas sem explicar o motivo?

Porque a camada de segurança opera separada da interface: ela decide bloquear, e a interface recebe apenas um sinal genérico. O resultado é uma recusa sem motivo, sem regra aplicada e sem próximo passo, e pesquisas mostram que essa opacidade reduz a confiança do usuário.

### Como um bloqueio pode persistir durante uma conversa inteira?

A hipótese de design é que a recusa registrada no histórico condiciona as respostas seguintes, e reformulações do mesmo pedido são barradas de novo. Não há estudo público que meça esse efeito, mas ele pode ser testado registrando reformulações após recusas e a taxa de abandono.

### O que é contestabilidade em sistemas de IA?

É a garantia de que uma decisão automatizada pode ser questionada e revertida por um mecanismo formal, com revisão humana. Diferente da explicabilidade, que mostra como a decisão foi tomada, e do recurso, que indica o que mudar para outro resultado, a contestabilidade pressupõe que a decisão pode estar errada.

A segurança dos agentes autônomos não é o problema deste texto. O problema é a segurança que não se explica e não oferece caminho de contestação. Projetar a recusa com o mesmo cuidado do resto do produto é o que separa um agente que protege de um agente que atrapalha.

Se você está projetando um produto com agentes de IA e quer discutir esse equilíbrio no seu caso, [me chama no WhatsApp](https://wa.me/5516982006729).

## Referências

- Cheng, R., Liang, J. T., Schoop, E., Nichols, J. (2026). Mapping the Design Space of User Experience for Computer Use Agents. IUI '26. [arXiv:2602.07283](https://arxiv.org/pdf/2602.07283)
- Cui, J., Chiang, W.-L., Stoica, I., Hsieh, C.-J. (2024). OR-Bench: An Over-Refusal Benchmark for Large Language Models. ICML 2025. [arXiv:2405.20947](https://arxiv.org/abs/2405.20947)
- Röttger, P., Kirk, H. R., Vidgen, B., Attanasio, G., Bianchi, F., Hovy, D. (2023). XSTest: A Test Suite for Identifying Exaggerated Safety Behaviours in Large Language Models. [arXiv:2308.01263](https://arxiv.org/abs/2308.01263)
- RefusalBench: Generative Evaluation of Selective Refusal in Grounded Language Models (EACL 2026). [ACL Anthology](https://aclanthology.org/2026.eacl-long.321.pdf)
- Refusal, Confidence, and Explanation: A Cross-Modal Audit of Uncertainty-Expression Failures in Small Open-Weight Language and Vision-Language Models (2026). [MDPI](https://www.mdpi.com/2079-9292/15/21/5158)
- Explainable AI Isn't Enough! Rethinking Algorithmic Contestability (2026). [CoChat](https://app.cochat.ai/papers/10.48550/arxiv.2605.16041)
- Your AI explanation needs a correction and appeal route (Andrew's Intel, 2026). [andrewsintel.com](https://andrewsintel.com/library/your-ai-explanation-needs-a-correction-and-appeal-route/)
- What Is Contestability in AI? (Inferensys). [inferensys.com](https://inferensys.com/glossary/enterprise-artificial-intelligence-governance/model-transparency-documentation/contestability)
- Apple Machine Learning Research: Mapping the Design Space of User Experience for Computer Use Agents. [machinelearning.apple.com](https://machinelearning.apple.com/research/mapping)
