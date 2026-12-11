---
titulo: "O Google quer que você trabalhe ao lado de agentes de IA. Os minis são o primeiro passo"
linhaFina: "Os minis do Gemini ganham conta no Workspace e trabalham junto com o time. Mostro o que o Google anunciou, o que os números dizem sobre agentes e o que muda para quem desenha produto."
descricao: "O que são os minis do Google, agentes de IA com email e Drive próprios no Workspace, o que os dados de mercado mostram e o que muda no design de produto."
trilha: bastidor
data: 2026-12-11
ordem: 2
palavraChave: minis do Google Workspace
destaqueCapa: "Gemini minis"
relacionados: [seguranca-ia-ux-agentes-autonomos, agentes-ia-agendam-por-voce]
salvar:
  tipo: checklist
  titulo: "6 perguntas para desenhar a chegada de um agente ao time"
  itens:
    - { titulo: "Como ele é apresentado?", texto: "Defina o que o agente precisa conhecer no primeiro dia: pastas, conversas e espaços. Isso é uma jornada de onboarding." }
    - { titulo: "A pessoa vê o que ele já sabe?", texto: "Quem configurou precisa enxergar, em um lugar só, tudo o que o agente pode ler e usar." }
    - { titulo: "Dá para tirar um acesso?", texto: "Um acesso dado por engano tem que sair com a mesma facilidade com que entrou." }
    - { titulo: "O pedido de aprovação se explica?", texto: "Diga o que o agente vai fazer, para quem e o que muda depois. Pedido vago é aprovado no automático." }
    - { titulo: "A autoria está clara?", texto: "Em cada edição ou mensagem, quem vê precisa saber se foi uma pessoa ou um agente, sem poluir a tela." }
    - { titulo: "Funciona com outro modelo?", texto: "Se o modelo por trás pode mudar, teste mensagens de erro e estados de carregamento com mais de uma configuração." }
---

Imagine abrir a lista de pessoas da sua empresa e encontrar, no meio dos colegas, um endereço que termina em agents.suaempresa.com. Ele tem agenda, pasta no Drive, participa das conversas do Chat e propõe edições nos seus documentos com o próprio nome. Não é uma pessoa. É um mini.

No dia 9 de dezembro, Sundar Pichai anunciou a expansão global do Gemini agent para empresas, na web e no celular. A novidade que mais chamou minha atenção foram os minis: agentes especializados em uma função, um papel ou um projeto, criados sem escrever código, que o Google trata como colegas de trabalho e não como uma ferramenta a mais.

Li os dois anúncios do Google e cruzei com as pesquisas de mercado mais recentes sobre agentes. A conclusão que tirei é que a adoção está andando bem mais rápido que a confiança, e o espaço entre as duas é, em boa parte, um problema de design.

## O que são os minis do Google

O Google separa os minis em dois tipos. Os pessoais funcionam com a identidade de quem criou, têm memória persistente e só acessam as ferramentas e arquivos que a pessoa liberar. Segundo o blog do Workspace, eles não mandam nenhuma comunicação externa sem aprovação explícita.

Os minis de time vão mais longe. Cada um ganha a própria conta verificada no Workspace, com um endereço no formato `nome@agents.suaempresa.com`, espaço no Drive, agenda e um computador na nuvem. Um mini novo começa sem acesso a nenhum dado privado. Para trabalhar, ele precisa ser apresentado ao time: alguém compartilha pastas, encaminha conversas de email ou convida o agente para um espaço do Chat. Depois disso, qualquer pessoa pode marcar o mini em um comentário de Doc, e ele propõe edições com o próprio nome, registradas no histórico de versões.

O controle também foi pensado como produto. O Gemini para antes de ações sensíveis e espera uma confirmação, como no caso de um email que ele rascunha para alguém de fora. O administrador acompanha os minis em um console próprio, define quem é o responsável por cada um, aplica regras de acesso e vê uso e gastos. O Google chama isso de supervisão da frota.

Outro ponto do anúncio: o administrador escolhe o modelo por trás do agente. Além da família Gemini 4, já dá para ativar os modelos Claude, da Anthropic, e os modelos da OpenAI entram em prévia na semana seguinte ao anúncio. Os minis chegam em prévia, começando pelos de time, e a criação de minis de time vem desligada por padrão nas empresas do plano Enterprise.

## O Google não está sozinho

Os minis chegaram no fim de um semestre em que cada grande empresa de IA apresentou o seu próprio jeito de colocar agentes para trabalhar. A disputa já não é só de qual modelo responde melhor. É de qual ecossistema de agentes as pessoas e as empresas vão adotar, e de como cada um aparece na tela.

Em agosto de 2026, a xAI lançou em beta o Grok Bot, um time de agentes que trabalham dentro do Slack, do Teams e de chamadas de vídeo, cada um com o próprio computador na nuvem. Em setembro, a Meta apresentou o Muse, um agente pessoal que funciona num app próprio, na web e dentro do WhatsApp. No fim do mesmo mês, a OpenAI respondeu com os dots, agentes que ficam ligados o tempo todo e podem ser chamados pelo ChatGPT, pelo Codex, pelo Slack ou pelo Teams.

Em outubro, a Anthropic apresentou o Claude Duet, um app em que o Claude trabalha como um agente proativo, pensado para profissionais e donos de pequenos negócios. Ele manda um resumo pela manhã, confere as contas conectadas ao longo do dia e avisa quando algo precisa de atenção. No dia 10 de dezembro, um dia depois do anúncio dos minis, o Duet saiu da fase de prévia e ficou disponível em mais de 150 países, no iPhone, no Android, no Mac e na web. Os minis do Google são a resposta para quem já vive dentro do Workspace.

![Tabela com cinco agentes de IA. Grok Bot, da xAI, beta em agosto de 2026, para assinantes e times, trabalha no Slack, no Teams, em chamadas de vídeo e num computador próprio na nuvem. Muse, da Meta, setembro de 2026, para pessoas nos Estados Unidos, trabalha num app próprio, na web e no WhatsApp. dots, da OpenAI, setembro de 2026, para assinantes do ChatGPT, trabalha no ChatGPT, no Codex, no Slack e no Teams. Claude Duet, da Anthropic, prévia em outubro e lançamento em dezembro de 2026, para profissionais e pequenos negócios, trabalha num app próprio no celular, no Mac e na web, com computador e navegador próprios na nuvem. Minis, do Google, prévia em dezembro de 2026, para empresas no Workspace, com conta própria, email, Drive, agenda e Chat](./ecossistemas.webp)

*Em quatro meses, cinco empresas lançaram agentes com propostas e lugares de trabalho diferentes.*

## Comprar sem entrar na loja

Essa corrida muda um hábito que parecia fixo: abrir o site da loja, buscar, comparar, colocar no carrinho e preencher o formulário de pagamento. Cada vez mais, a pessoa pede, e o agente faz esse caminho no lugar dela. Ele pesquisa, compara preços, preenche formulários e, em alguns casos, finaliza a compra, voltando só para pedir a aprovação.

Os números já aparecem no varejo. A Adobe, que analisou mais de um trilhão de visitas a sites de varejo dos Estados Unidos, mostrou que em março de 2026 quem chegou a uma loja vindo de uma IA converteu 42% mais que os outros visitantes e gerou 37% mais receita por visita. Um ano antes, era o contrário. Para as compras de fim de ano de 2026, a Adobe prevê um crescimento de 130% no tráfego vindo de IA para o varejo americano.

A Salesforce vai além e fala de agentes. A previsão da empresa para a Cyber Week de 2026 é que 21% das vendas globais, ou US$ 75,8 bilhões, sejam influenciadas por IA e agentes, e que 20% do tráfego das compras de fim de ano não venha de pessoas.

![Quatro números sobre compras com IA. Mais 42% de conversão dos visitantes vindos de IA em relação aos outros e mais 37% de receita por visita, segundo a Adobe, no varejo dos Estados Unidos, em março de 2026. 21% das vendas da Cyber Week influenciadas por IA e agentes e 20% do tráfego das compras de fim de ano previsto como não humano, segundo a previsão global da Salesforce de novembro de 2026](./compras-numeros.webp)

*Os números da Adobe são medidos. Os da Salesforce são previsões da própria empresa.*

Na América Latina, o movimento ainda é pequeno nas vendas. Segundo o La Nación, a Tiendanube viu as visitas vindas de assistentes de IA crescerem 4,1 vezes na Argentina, mas elas ainda respondem por 0,2% das vendas.

### Quem abre a porta e quem tranca

As lojas estão reagindo de formas opostas. A OpenAI lançou em setembro de 2025 a compra dentro do ChatGPT, começando com lojistas do Etsy e anunciando os do Shopify, com um protocolo aberto criado com a Stripe para qualquer loja se conectar. Segundo a Axios, Walmart e Target seguem um caminho de parceria com agentes de compra de fora.

A Amazon foi para o lado oposto. Desde a atualização de agosto de 2026, os termos de uso da loja exigem que qualquer agente se identifique como agente, não imite o ritmo de uma pessoa digitando e pare quando a Amazon pedir. Em setembro, ela bloqueou o Muse, da Meta, menos de duas semanas depois do lançamento, mostrando ao cliente um aviso de que o acesso por um agente não autorizado viola os termos. Antes disso, em março, a Amazon já tinha conseguido na Justiça americana uma liminar contra o agente de compras do navegador Comet, da Perplexity.

E o Mercado Livre? A notícia procede. No começo de dezembro de 2026, o Infobae e o La Nación noticiaram que o Mercado Libre, dono do Mercado Livre, passou a impedir que agentes de IA naveguem e comprem pelos usuários. Segundo o Infobae, o bloqueio foi feito no arquivo robots.txt e atinge sete agentes, entre eles os do ChatGPT, do Claude e da Perplexity. O presidente-executivo da empresa, Ariel Szarfsztejn, disse na apresentação de resultados do terceiro trimestre que a prioridade é construir a melhor experiência de agente dentro do próprio Mercado Libre, e a empresa testa um agente de compras próprio no Brasil. Ao mesmo tempo, o Mercado Pago abriu uma porta para desenvolvedores conectarem assistentes de IA aos seus pagamentos.

![Duas colunas. Abrindo: OpenAI, com compra dentro do ChatGPT com lojistas do Etsy e anúncio dos lojistas do Shopify, com protocolo aberto criado com a Stripe, em setembro de 2025; Walmart e Target, com caminhos de parceria com agentes de compra de fora, segundo a Axios; Mercado Pago, com um servidor para assistentes se conectarem aos pagamentos, voltado a desenvolvedores. Fechando: Amazon, com termos de uso que exigem que o agente se identifique, o bloqueio do Muse em setembro de 2026 e a liminar contra o Comet, da Perplexity, em março de 2026; Mercado Libre, com sete agentes de IA bloqueados no robots.txt, segundo o Infobae, e um agente próprio em teste no Brasil; e o limite, já que agentes que usam um navegador comum parecem um cliente qualquer](./lojas-agentes.webp)

*A briga não é só técnica. Quem controla a vitrine controla os anúncios, os dados e a relação com o cliente.*

### Até onde dá para bloquear

Bloquear um agente é mais difícil do que parece. O robots.txt é um pedido, não uma trava: ele só funciona com agentes que se identificam pelo nome e aceitam obedecer. O próprio Infobae lembra que alguns assistentes navegam como uma pessoa e não são alcançados pela lista do Mercado Libre.

O caso da Amazon mostra os limites. O Muse usa um navegador Chromium comum e não tem nome próprio na lista de robôs da Meta, então não havia regra de robots.txt para ele. A Amazon conseguiu separar essas sessões das de clientes comuns, mas não explicou como. Com a Perplexity, a Amazon diz ter bloqueado o Comet em agosto de 2025 e afirma que uma atualização contornou o bloqueio em 24 horas, o que levou o caso à Justiça.

E a Justiça também tem limites. Em agosto de 2026, o tribunal federal de apelação que cobre a Califórnia entendeu que quem acessa o site é o cliente, e não a empresa dona do agente, o que enfraqueceu a lei americana contra invasão de computadores como arma contra agentes. A minha leitura é que bloquear tudo não vai funcionar por muito tempo. O mais provável é que as lojas passem a escolher com quais agentes conversam e em que condições.

### O que isso muda para quem desenha

Quando quem navega é um agente, várias certezas do design de e-commerce balançam.

**O usuário pode não ser uma pessoa.** Uma página de produto agora precisa funcionar para dois leitores: a pessoa que olha e o agente que lê. Preço, estoque, frete, variações e política de troca precisam estar claros e estruturados, porque o agente compara exatamente isso. Como disse o programador Maximiliano Firtman ao Letra E, citado pelo Infobae, os agentes não são fáceis de enganar e compram o melhor para o usuário, não o melhor para o vendedor.

**O funil encurta.** Vitrine, banner e recomendação de "quem viu também comprou" foram desenhados para olhos humanos. Se o agente vai direto ao produto, boa parte dessa jornada some. Isso explica a disputa: a Perplexity acusou a Amazon de proteger a receita de anúncios que os agentes não veem.

**Formulário vira contrato entre sistemas.** Campos sem rótulo claro, etapas escondidas e validações confusas atrapalham pessoas e travam agentes. Um checkout bem feito para agentes costuma ficar melhor para pessoas também.

**A aprovação vira o momento mais importante.** Se o agente faz o caminho todo, o único ponto em que a pessoa olha é a tela de confirmação. É ali que a confiança se ganha ou se perde, e é ali que entra o trabalho de design que mostrei no pedido de aprovação mais acima.

### O que os agentes têm em comum

Para quem desenha produto, também vale olhar como cada empresa resolveu os mesmos problemas de interface, e quantas respostas parecidas apareceram.

**O agente ganhou rosto.** Grok Bot, dots e minis vêm com personagens: formas simples, cores fortes e olhinhos. No Muse, cada pessoa escolhe o avatar do seu agente. A equipe do Grok Bot explicou que o avatar também mostra o estado do agente, com movimentos diferentes para parado, pensando, trabalhando, esperando ou bloqueado. É uma decisão de design que troca um indicador de status por expressão.

**A lista de agentes substitui o histórico de conversa.** No Grok Bot, o objeto principal da interface é o agente, não a conversa, e a tela inicial mostra a equipe de agentes e o que cada um está fazendo. A OpenAI fala em times de dots trabalhando juntos, e o Google em minis especializados por função. A conversa deixa de ser o centro, e o time de agentes passa a ser.

**Cada agente tem o próprio computador.** Grok Bot, Muse, dots, Claude Duet e minis rodam em máquinas na nuvem separadas das da pessoa. Isso cria uma pergunta de interface nova: o que a pessoa vê desse computador? O Grok Bot respondeu com três níveis, só o status, uma prévia num painel lateral ou assumir o controle quando o agente precisa de ajuda. No Claude Duet, a pessoa pode acompanhar o navegador do agente e assumir o controle a qualquer momento.

**Aprovação e rastro viraram padrão.** O Muse confere com a pessoa antes de enviar um email ou fazer uma compra, mostra um histórico de tudo o que fez e planeja fazer, e tem um segundo agente que só deixa algo sair para a internet se aprovar. O Grok Bot deixa a pessoa escolher quais ações pedem um sim, como enviar, gastar, apagar e publicar. O Claude Duet traz uma recomendação junto de cada pedido de decisão, aceita regras fixas para o que pode fazer sem perguntar e continua pedindo aprovação antes de pagamentos e exclusões. Os minis pedem confirmação antes de ações sensíveis e assinam as edições com o próprio nome.

Quando cinco empresas chegam a soluções tão parecidas em pouco tempo, os padrões de interface para agentes estão se formando agora. Quem desenha produto tem a chance de participar dessa definição, e não só de copiar o resultado depois.

## Os números por trás do movimento

O anúncio do Google não aparece do nada. Em agosto de 2025, a Gartner previu que 40% dos aplicativos corporativos teriam agentes especializados em tarefas até o fim de 2026. Em 2025, eram menos de 5%.

A pesquisa da McKinsey publicada em agosto de 2026, com 1.719 entrevistados em 97 países, mostra o mesmo movimento do lado das empresas. Entre as organizações com receita acima de US$ 1 bilhão, 40% já escalam agentes de IA em pelo menos uma área, contra 27% um ano antes. Nas empresas menores, o número ficou em 22%, praticamente estável. As áreas onde os agentes mais avançam são TI, gestão do conhecimento e engenharia de software.

![Gráfico de barras com dois pares de anos. Apps corporativos com agentes de tarefa, segundo a Gartner: menos de 5% em 2025 e 40% previstos para o fim de 2026. Grandes empresas que já escalam agentes, segundo a McKinsey: 27% em 2025 e 40% em 2026](./adocao.webp)

*A previsão da Gartner e a pesquisa da McKinsey apontam para o mesmo lugar: o agente deixou de ser experimento nas grandes empresas.*

A Microsoft trouxe um número do próprio uso. No Work Trend Index de 2026, com 20 mil pessoas em 10 países, incluindo o Brasil, a empresa conta que o número de agentes ativos no Microsoft 365 cresceu 15 vezes em um ano, e 18 vezes nas grandes empresas.

## A adoção corre, a confiança anda

O outro lado dos números é menos animador. Uma pesquisa da Harvard Business Review Analytic Services com 603 líderes de negócio e tecnologia, feita em julho de 2025, mostra que 86% esperam aumentar o investimento em agentes nos próximos dois anos. Só 6% confiam totalmente em agentes para tocar processos centrais da empresa. Outros 43% confiam neles só para tarefas rotineiras, e 39% restringem o uso a casos supervisionados.

![Gráfico de barras com dados da Harvard Business Review Analytic Services: 86% esperam investir mais em agentes nos próximos dois anos, 9% já usam agentes em produção total, 15% têm dados e sistemas totalmente prontos, 12% têm controles de risco e governança completos e 6% confiam totalmente em agentes nos processos centrais](./confianca.webp)

*A distância entre a primeira barra e as outras quatro é o tamanho do problema.*

Do lado de quem trabalha, a Workday ouviu cerca de 6 mil profissionais em agosto de 2026. Entre eles, 76% já usam IA no trabalho, mas só 43% confiam na precisão do que ela entrega, e 57% dizem que não conseguem usar o resultado sem conferir de perto.

A Gartner também fez a previsão menos otimista: mais de 40% dos projetos de IA com agentes devem ser cancelados até o fim de 2027, por custo alto, valor pouco claro ou controle de risco insuficiente. A mesma análise estima que, entre milhares de fornecedores que se dizem de IA agêntica, só cerca de 130 oferecem agentes de verdade.

Juntando tudo, o cenário é este: as empresas estão colocando agentes para dentro mais rápido do que conseguem explicar, controlar e conferir o que eles fazem. Parte dessa distância se resolve com engenharia e política interna. Outra parte se resolve com interface.

## Por que isso importa para quem desenha produto

Durante anos, desenhar para IA foi desenhar uma caixa de conversa. O que o Google mostrou é outra coisa: um agente com nome, endereço, permissões, histórico e um gestor. Ele entra no fluxo do time como um colega novo entraria. A Gartner prevê que, até 2028, um terço das experiências de uso vai migrar de aplicativos tradicionais para interfaces conduzidas por agentes. Isso muda o tipo de problema que cai na mesa de um product designer.

![Esquema com cinco cartões em sequência: 1, Apresentação, o que o agente precisa conhecer no primeiro dia; 2, Permissões, o que pode ler, fazer e com quem falar; 3, Aprovação, quando para e pede licença a uma pessoa; 4, Rastro, como o time vê o que ele fez e em nome de quem; 5, Revisão, quem confere a entrega e tira acessos que sobraram](./ciclo.webp)

*Cada um desses momentos tem telas, textos e decisões que alguém precisa desenhar.*

**Onboarding deixa de ser só para gente.** O próprio Google descreve a configuração de um mini como uma apresentação: você mostra as pastas, as conversas e os espaços que ele precisa conhecer. Isso é uma jornada de onboarding, e alguém vai ter que desenhar essa jornada nos produtos que adotarem o mesmo modelo. Quais perguntas o sistema faz? Como a pessoa vê o que o agente já sabe? Como tira um acesso que deu por engano?

**Permissão vira interface.** O anúncio fala em confirmação humana antes de ações sensíveis e em supervisão da frota de agentes pela equipe de TI. Na prática, são duas telas diferentes para dois públicos: o pedido de aprovação que aparece para quem usa e o painel onde alguém acompanha dezenas de agentes ao mesmo tempo. Um pedido de aprovação mal escrito é aprovado no automático. Um painel confuso esconde o agente que está fazendo o que não devia. As duas coisas são problemas de design.

![Ilustração com dois cartões de pedido de aprovação. À esquerda, o vago: o agente quer acessar seus arquivos para continuar, com botões Permitir e Negar, e as perguntas que ficam sem resposta: quais arquivos, para fazer o quê, só ler ou também editar, até quando. À direita, o claro: o Mini de Pesquisa quer ler a pasta Entrevistas 2026, com 12 arquivos, para montar o resumo semanal de feedback, só leitura, acesso só a esta pasta, com opção de tirar o acesso quando quiser, e botões Permitir só esta pasta e Agora não](./pedido-aprovacao.webp)

*A diferença entre os dois é o que a pessoa sabe no momento em que clica.*

Um bom pedido de aprovação responde quatro perguntas antes do clique: o que o agente vai acessar ou fazer, para quê, com que alcance e por quanto tempo. O botão principal também ajuda quando descreve o limite da permissão, em vez de um "Permitir" genérico.

**Rastro e autoria precisam ser visíveis.** Quando o mini propõe uma edição em um Doc, ela aparece com a identidade dele no histórico. Isso resolve uma pergunta que times de design vão ouvir cada vez mais: quem fez isso, uma pessoa ou um agente? Mostrar a autoria de forma clara, sem poluir a interface, é um trabalho de hierarquia visual e de linguagem, não só de engenharia. Os 57% que, segundo a Workday, conferem tudo de perto vão conferir melhor se souberem o que foi feito por quem.

**A escolha de modelo vira configuração.** Se o administrador pode trocar o modelo por trás do agente, o comportamento do produto pode mudar sem nenhuma mudança na interface. Para quem desenha, isso pede padrões que aguentem variação: mensagens de erro que façam sentido seja qual for o modelo, estados de carregamento que não dependam de um tempo de resposta fixo e testes de usabilidade feitos com mais de uma configuração.

## E no dia a dia de um time de design

O mesmo movimento vale para dentro do time. Um mini com acesso ao guia de estilo e à pasta de pesquisa pode responder dúvidas recorrentes, montar o resumo semanal de feedback ou conferir se um texto segue o tom de voz da marca. O exemplo de um especialista em voz de marca baseado em um guia de estilo aparece no próprio anúncio do Google.

O cuidado é o mesmo de qualquer pessoa nova no time: dar acesso só ao que a função pede, revisar o que ele entrega e deixar claro para todo mundo o que é dele. No Work Trend Index, 86% dos usuários de IA dizem que tratam o resultado como ponto de partida, não como resposta final, e metade aponta o controle de qualidade do que a IA entrega como a habilidade humana mais importante daqui para a frente.

Isso combina com outra previsão da Gartner: até 2029, pelo menos metade dos profissionais do conhecimento vai precisar aprender a trabalhar com agentes, governar agentes ou criar agentes. O valor do designer, nesse cenário, está menos em produzir cada peça e mais em definir critérios, revisar e decidir.

## O que eu levaria disso

A pergunta para product designers deixou de ser se a IA vai entrar no produto. Ela já entra, e com os minis entra com email, agenda e nome no histórico. A pergunta passa a ser quem desenha a convivência entre pessoas e agentes: como um agente é apresentado, o que ele pode fazer sozinho, quando precisa pedir licença e como o time enxerga o que ele fez.

Os números deixam claro onde está a oportunidade. As empresas já decidiram investir, mas poucas confiam no que os agentes fazem sem supervisão. Quem souber desenhar essa supervisão de um jeito que funcione no dia a dia vai ter muito trabalho pela frente.

O checklist abaixo resume as perguntas que eu faria antes de colocar um agente para trabalhar com um time. Se você está desenhando um produto com agentes e quer trocar ideia sobre isso, [me chama no WhatsApp](https://wa.me/5516982006729).

## Perguntas frequentes

### O que são os minis do Google Workspace?

São agentes especializados em uma função, um papel ou um projeto, criados sem código dentro do Gemini agent. Os minis pessoais usam a identidade de quem criou. Os minis de time têm conta própria no Workspace, com email, Drive, agenda e um computador na nuvem.

### Os minis já estão disponíveis?

O Google anunciou os minis em prévia no dia 9 de dezembro de 2026, começando pelos minis de time. Nas empresas do plano Enterprise, a criação de minis de time vem desligada por padrão, e o administrador decide quem pode usar.

### O que muda para quem desenha produto?

O agente passa a ter conta, permissões, histórico e um responsável. Isso cria telas e textos novos para desenhar: a apresentação do agente ao time, os pedidos de aprovação, o painel de supervisão e a forma de mostrar o que foi feito por uma pessoa e o que foi feito por um agente.

### Quais empresas têm agentes parecidos com os minis?

A xAI lançou o Grok Bot, a Meta o Muse, a OpenAI os dots e a Anthropic o Claude Duet, todos em 2026. Cada um trabalha num lugar diferente, do Slack ao WhatsApp, mas todos dividem ideias como personagens, computador próprio na nuvem e aprovação antes de ações sensíveis.

### O Mercado Livre bloqueou os agentes de IA?

Segundo o Infobae e o La Nación, em dezembro de 2026 o Mercado Libre, dono do Mercado Livre, passou a impedir que agentes de IA naveguem e comprem pelos usuários, com um bloqueio no robots.txt que atinge sete agentes, entre eles os do ChatGPT, do Claude e da Perplexity. A empresa diz que a prioridade é criar a própria experiência de agente, e testa um agente de compras no Brasil.

## Referências

- Pichai, S. (2026). Bringing the Gemini agent to businesses everywhere. Blog do Google, 9/12/2026. [blog.google](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/)
- Welcome to the agentic workspace: introducing the Gemini agent and minis in Google Workspace. Blog do Google Workspace, 9/12/2026. [workspace.google.com](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)
- Gartner (2025). Gartner Predicts 40% of Enterprise Apps Will Feature Task-Specific AI Agents by 2026, Up from Less Than 5% in 2025. 26/8/2025. [gartner.com](https://www.gartner.com/en/newsroom/press-releases/2025-08-26-gartner-predicts-40-percent-of-enterprise-apps-will-feature-task-specific-ai-agents-by-2026-up-from-less-than-5-percent-in-2025)
- Gartner (2025). Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027. 25/6/2025. [gartner.com](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- McKinsey (2026). The state of AI in 2026: On the road to ROI. 25/8/2026. [mckinsey.com](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)
- Microsoft (2026). Work Trend Index 2026. 5/5/2026. [microsoft.com](https://microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization)
- Workday (2026). AI Adoption Is Moving Faster Than Employee Trust. 22/9/2026. [workday.com](https://www.workday.com/en-us/perspectives/ai/ai-at-work-september.html)
- Fortune (2025). Pesquisa da Harvard Business Review Analytic Services sobre confiança em agentes de IA. 9/12/2025. [fortune.com](https://fortune.com/2025/12/09/harvard-business-review-survey-only-6-percent-companies-trust-ai-agents/)
- Anthropic (2026). Introducing Claude Duet. 21/10/2026, atualizado em 10/12/2026. [claude.com](https://claude.com/blog/claude-duet)
- Anthropic (2026). Claude Duet is out of research preview. 10/12/2026. [claude.com](https://claude.com/resources/articles/claude-duet-waitlist-lifted)
- xAI (2026). Introducing Grok Bot. 11/8/2026. [grok.com](https://grok.com/news/introducing-grok-bot)
- xAI (2026). Designing Grok Bot. 3/9/2026. [grok.com](https://grok.com/news/designing-grok-bot)
- Meta (2026). Introducing Muse. 8/9/2026. [about.fb.com](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)
- TechCrunch (2026). OpenAI launches dots. 29/9/2026. [techcrunch.com](https://techcrunch.com/2026/09/29/openai-launches-dots-its-bubbly-agentic-avatar/)
- The Next Web (2026). OpenAI launches dots, always-on AI agents with their own cloud computers. 29/9/2026. [thenextweb.com](https://thenextweb.com/news/openai-dots-always-on-ai-agents-cloud-computers-devday)
- Gizmodo (2026). Google unveils minis, its response to Muse, dots and Grok Bot. 9/12/2026. [gizmodo.com](https://gizmodo.com/google-unveils-minis-its-response-to-muse-dots-and-grok-bot-2000850998)
- Adobe Digital Insights (2026). Quarterly AI Traffic Report, abril de 2026. [business.adobe.com](https://business.adobe.com/resources/sdk/.2026-q2-ai-traffic-report/q2-2026-adi-ai-sourced-traffic-insights.pdf)
- Adobe (2026). U.S. Holiday Shopping Season to Hit Record $275.1 Billion Online. 28/9/2026. [news.adobe.com](https://news.adobe.com/news/2026/09/adobe-us-holiday-shopping-season-to-hit-record)
- Salesforce (2026). Previsão da Cyber Week 2026. 19/11/2026. [salesforce.com](https://salesforce.com/news/stories/cyber-week-ai-sales-2026)
- OpenAI (2025). Buy it in ChatGPT: Instant Checkout and the Agentic Commerce Protocol. 29/9/2025. [openai.com](https://openai.com/index/buy-it-in-chatgpt/)
- Axios (2026). Amazon boots Meta's Muse in fight over AI shopping. 21/9/2026. [axios.com](https://www.axios.com/2026/09/21/amazon-meta-muse-ai-agentic-shopping)
- Search Engine Journal (2026). Amazon blocked Meta's Muse and robots.txt had nothing to say. 29/9/2026. [searchenginejournal.com](https://searchenginejournal.com/amazon-blocked-metas-muse-and-robots-txt-had-nothing-to-say/590494)
- The Decoder / Mixed (2026). Amazon blocks Meta's Muse from shopping. 22/9/2026. [mixed-news.com](https://mixed-news.com/en/amazon-blocks-meta-muse-agent-shopping-conditions-of-use/)
- GeekWire (2026). Judge blocks Perplexity's AI bot from shopping on Amazon. 10/3/2026. [geekwire.com](https://www.geekwire.com/2026/judge-blocks-perplexitys-ai-bot-from-shopping-on-amazon-in-early-test-of-agentic-commerce/)
- Infobae (2026). Mercado Libre prohíbe a ChatGPT, Claude y Perplexity entrar a su sitio para comprar por los usuarios. 5/12/2026. [infobae.com](https://www.infobae.com/tecno/2026/12/05/mercado-libre-prohibe-a-chatgpt-claude-y-perplexity-entrar-a-su-sitio-para-comprar-por-los-usuarios/)
- La Nación (2026). Mercado Libre prohíbe a ChatGPT, Claude y Perplexity entrar a su sitio. 7/12/2026. [lanacion.com.ar](https://www.lanacion.com.ar/economia/IA/mercado-libre-prohibe-a-chatgpt-claude-y-perplexity-entrar-a-su-sitio-para-comprar-por-los-usuarios-nid07122026/)
