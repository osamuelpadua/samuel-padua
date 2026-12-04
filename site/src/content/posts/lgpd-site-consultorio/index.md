---
titulo: "O formulário do seu site coleta dados de saúde. A LGPD trata isso como dado sensível"
linhaFina: "Nome, telefone e a dor que trouxe o paciente até você já são dados pessoais sensíveis. Em 2026 a ANPD abriu processos por vazamentos de dados de pacientes. Veja o que o seu site precisa ter."
descricao: "LGPD para site de clínica e consultório: dados de saúde em formulários, WhatsApp e cookies, o que a ANPD cobra e um checklist para o seu site."
trilha: negocio
data: 2026-12-04
ordem: 5
palavraChave: LGPD site clínica
destaqueCapa: "Art. 11 LGPD"
relacionados: [senha-no-codigo-github, site-invadido-seguranca]
salvar:
  tipo: checklist
  titulo: "LGPD no site do consultório"
  itens:
    - { titulo: "Política de privacidade de verdade", texto: "Quem coleta, quais dados, para quê, por quanto tempo e como a pessoa pede para apagar. Texto copiado de outro site não serve." }
    - { titulo: "Formulário pede só o necessário", texto: "Nome, WhatsApp e melhor horário costumam bastar. CPF e data de nascimento ficam para a consulta." }
    - { titulo: "Sintoma não vai por formulário", texto: "Evite campos do tipo 'descreva o que sente'. Essa conversa acontece no atendimento, com o cuidado que ela pede." }
    - { titulo: "Saiba para onde o dado vai", texto: "E-mail, planilha, sistema, celular da recepção. Cada lugar precisa de senha forte e de acesso só para quem precisa." }
    - { titulo: "Cookies e ferramentas de análise", texto: "Se o site usa ferramentas que rastreiam o visitante, informe e peça consentimento quando necessário." }
    - { titulo: "HTTPS em todas as páginas", texto: "O cadeado no navegador garante que o formulário viaja protegido até o servidor." }
    - { titulo: "Um canal para o titular", texto: "Um e-mail ou contato para pedidos sobre dados pessoais, publicado na política de privacidade." }
    - { titulo: "Plano para incidente", texto: "Se algo vazar, saiba a quem avisar e em quanto tempo. Incidentes com risco relevante precisam ser comunicados à ANPD em até 3 dias úteis." }
---

Imagine o formulário de contato do seu site. Nome, telefone e um campo de mensagem, onde a pessoa escreve: "estou com dor no ciático há três semanas e queria marcar uma avaliação".

Essa mensagem tem um dado de saúde. Pela LGPD, a Lei Geral de Proteção de Dados, dado de saúde é dado pessoal sensível, e o artigo 11 da lei dá a ele regras mais rígidas do que a um e-mail ou um telefone comum.

Muito profissional de saúde cuida do prontuário com todo o rigor e esquece que o site, o formulário e o WhatsApp também recebem esses dados.

## A fiscalização mudou de fase

Durante os primeiros anos da LGPD, a ANPD, a Autoridade Nacional de Proteção de Dados, trabalhou mais orientando do que punindo. Em 2026 isso mudou.

Em julho, a ANPD abriu processo sancionador contra uma organização que administra unidades públicas de saúde, depois de um ataque de ransomware que atingiu cerca de 500 mil registros de pacientes, com prontuários e diagnósticos. Abrir processo não é condenar, mas mostra onde está a atenção da autoridade.

Para empresas privadas, a multa pode chegar a 2% do faturamento no Brasil, limitada a R$ 50 milhões por infração. Para um consultório, o risco maior costuma ser outro: a confiança do paciente que descobre que os dados dele circularam por onde não deviam.

## Por onde passa o dado do paciente

O site é só o começo do caminho. A mensagem do formulário chega por e-mail, alguém copia para uma planilha, o telefone vai para o WhatsApp da recepção. Cada parada é um lugar onde o dado pode vazar.

![Fluxo do dado do paciente: formulário do site, caixa de e-mail, planilha ou sistema, e WhatsApp da recepção, com o risco de cada etapa: formulário sem HTTPS, e-mail sem verificação em duas etapas, planilha compartilhada com link aberto, celular sem senha](./caminho.webp)

*Cada parada é um lugar onde o dado precisa de proteção. O mais comum é o vazamento acontecer fora do site.*

A pergunta útil não é só "o meu site é seguro?". É "por onde o dado passa depois que a pessoa aperta enviar, e quem consegue ver?".

## O formulário que pede demais

O jeito mais simples de proteger um dado é não coletar. Muitos formulários de clínica pedem CPF, data de nascimento, convênio, número da carteirinha e uma descrição dos sintomas, antes mesmo do primeiro contato.

![Dois formulários de contato. À esquerda, um formulário longo com nome, CPF, data de nascimento, convênio, carteirinha e descrição dos sintomas. À direita, um formulário enxuto com nome, WhatsApp e melhor horário, e um aviso com link para a política de privacidade](./formulario.webp)

*O formulário da direita coleta menos dados, tem menos risco e, de quebra, é preenchido por mais gente.*

Para marcar uma avaliação, nome, WhatsApp e melhor horário costumam bastar. O resto pode ser pedido no atendimento, com o cuidado que um dado de saúde merece. Formulário curto também converte mais, então a privacidade e o resultado andam juntos aqui.

## O que o site pode fazer por você

Um site estático, sem banco de dados, não guarda as mensagens dos pacientes no servidor. Elas seguem direto para o seu canal de atendimento, e o site em si deixa de ser um depósito de dados para ser invadido. Falo mais disso no post sobre [por que sites são invadidos](/blog/site-invadido-seguranca).

O que o site não resolve sozinho é o resto do caminho: a senha do e-mail, a planilha compartilhada, o celular da recepção. Esses cuidados estão no checklist abaixo.

Este post é um ponto de partida e não substitui a orientação de um advogado para o seu caso. Se quiser revisar o seu site e o formulário com esse olhar, [me chama no WhatsApp](https://wa.me/5516982006729).
