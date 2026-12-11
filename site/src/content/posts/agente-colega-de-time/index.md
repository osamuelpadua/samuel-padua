---
titulo: "O novo colega de time é um agente. Quem desenha o crachá dele?"
linhaFina: "O Google deu aos agentes do Workspace conta própria, permissões e histórico. Para quem desenha produto, onboarding, permissão e autoria de agentes viraram problemas de interface."
descricao: "O Google lançou os minis, agentes com conta própria no Workspace. Veja por que onboarding, permissões e autoria de agentes viraram trabalho de design."
trilha: bastidor
data: 2026-12-11
ordem: 2
palavraChave: design de agentes de IA
destaqueCapa: "Crachá novo"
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

No dia 9 de dezembro, Sundar Pichai anunciou a expansão global do Gemini agent para empresas, na web e no celular. A peça que mais chamou minha atenção não foi o agente em si, e sim os minis: agentes especializados em uma função, um papel ou um projeto, criados sem escrever código.

O Google separa os minis em dois tipos. Os pessoais funcionam com a identidade de quem criou, têm memória persistente e só acessam as ferramentas e arquivos que a pessoa liberar. Segundo o blog do Workspace, eles não mandam nenhuma comunicação externa sem aprovação explícita.

Os minis de time vão mais longe. Cada um ganha a própria conta verificada no Workspace, com um endereço no formato `nome@agents.suaempresa.com`, espaço no Drive, agenda e um computador na nuvem. Um mini novo começa sem acesso a nenhum dado privado. Para trabalhar, ele precisa ser apresentado ao time: alguém compartilha pastas, encaminha conversas de email ou convida o agente para um espaço do Chat. Depois disso, qualquer pessoa pode marcar o mini em um comentário de Doc, e ele propõe edições com o próprio nome, registradas no histórico de versões.

Outro ponto do anúncio: o administrador escolhe o modelo por trás do agente. Além da família Gemini 4, já dá para ativar os modelos Claude, da Anthropic, e os modelos da OpenAI entram em prévia na semana seguinte ao anúncio. Os minis chegam em prévia, começando pelos de time, e a criação de minis de time vem desligada por padrão nas empresas do plano Enterprise.

## Por que isso importa para quem desenha produto

Durante anos, desenhar para IA foi desenhar uma caixa de conversa. O que o Google mostrou é outra coisa: um agente com nome, endereço, permissões, histórico e um gestor. Ele entra no fluxo do time como um colega novo entraria. Isso muda o tipo de problema que cai na mesa de um product designer.

**Onboarding deixa de ser só para gente.** O próprio Google descreve a configuração de um mini como uma apresentação: você mostra as pastas, as conversas e os espaços que ele precisa conhecer. Isso é uma jornada de onboarding, e alguém vai ter que desenhar essa jornada nos produtos que adotarem o mesmo modelo. Quais perguntas o sistema faz? Como a pessoa vê o que o agente já sabe? Como tira um acesso que deu por engano?

**Permissão vira interface.** O anúncio fala em confirmação humana antes de ações sensíveis e em supervisão da frota de agentes pela equipe de TI. Na prática, são duas telas diferentes para dois públicos: o pedido de aprovação que aparece para quem usa e o painel onde alguém acompanha dezenas de agentes ao mesmo tempo. Um pedido de aprovação mal escrito é aprovado no automático. Um painel confuso esconde o agente que está fazendo o que não devia. As duas coisas são problemas de design.

**Rastro e autoria precisam ser visíveis.** Quando o mini propõe uma edição em um Doc, ela aparece com a identidade dele no histórico. Isso resolve uma pergunta que times de design vão ouvir cada vez mais: quem fez isso, uma pessoa ou um agente? Mostrar a autoria de forma clara, sem poluir a interface, é um trabalho de hierarquia visual e de linguagem, não só de engenharia.

**A escolha de modelo vira configuração.** Se o administrador pode trocar o modelo por trás do agente, o comportamento do produto pode mudar sem nenhuma mudança na interface. Para quem desenha, isso pede padrões que aguentem variação: mensagens de erro que façam sentido seja qual for o modelo, estados de carregamento que não dependam de um tempo de resposta fixo e testes de usabilidade feitos com mais de uma configuração.

## E no dia a dia de um time de design

O mesmo movimento vale para dentro do time. Um mini com acesso ao guia de estilo e à pasta de pesquisa pode responder dúvidas recorrentes, montar o resumo semanal de feedback ou conferir se um texto segue o tom de voz da marca. O exemplo de um especialista em voz de marca baseado em um guia de estilo aparece no próprio anúncio do Google.

O cuidado é o mesmo de qualquer pessoa nova no time: dar acesso só ao que a função pede, revisar o que ele entrega e deixar claro para todo mundo o que é dele. O valor do designer, nesse cenário, está menos em produzir cada peça e mais em definir critérios, revisar e decidir.

## O que eu levaria disso

A pergunta para product designers deixou de ser se a IA vai entrar no produto. Ela já entra, e agora entra com crachá. A pergunta passa a ser quem desenha a convivência entre pessoas e agentes: como um agente é apresentado, o que ele pode fazer sozinho, quando precisa pedir licença e como o time enxerga o que ele fez. Quem dominar esse tipo de problema vai ter muito trabalho pela frente.

Se você está desenhando um produto com agentes e quer trocar ideia sobre isso, [me chama no WhatsApp](https://wa.me/5516982006729).

## Referências

- Pichai, S. (2026). Bringing the Gemini agent to businesses everywhere. Blog do Google, 9/12/2026. [blog.google](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/)
- Welcome to the agentic workspace: introducing the Gemini agent and minis in Google Workspace. Blog do Google Workspace, 9/12/2026. [workspace.google.com](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)
