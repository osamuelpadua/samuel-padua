---
titulo: "29 milhões de senhas e chaves vazaram no GitHub em um ano. A IA está acelerando isso"
linhaFina: "Chave de API, senha do banco de dados e token esquecidos no código são a porta mais barata para um ataque. Explico o problema e o checklist que sigo antes de colocar qualquer sistema no ar."
descricao: "Segurança ao colocar um site ou sistema no ar: senhas e chaves no código, banco de dados, variáveis de ambiente e um checklist antes de publicar."
trilha: negocio
data: 2026-12-04
ordem: 7
palavraChave: segurança ao publicar sistema
destaqueCapa: "29 milhões"
relacionados: [lgpd-site-consultorio, ia-escreve-codigo-quem-garante]
salvar:
  tipo: checklist
  titulo: "Antes de colocar um sistema no ar"
  itens:
    - { titulo: "Nenhuma senha no código", texto: "Procure no projeto por 'password', 'key', 'token' e 'secret'. Senha escrita no código vai junto para todo lugar onde o código for." }
    - { titulo: "Arquivo .env fora do Git", texto: "O arquivo com as chaves fica listado no .gitignore e nunca entra no repositório." }
    - { titulo: "Chaves na hospedagem", texto: "As chaves de produção ficam nas variáveis de ambiente do serviço de hospedagem, com acesso só para quem precisa." }
    - { titulo: "Vazou? Troque a chave", texto: "Apagar o arquivo ou o commit não resolve. A chave antiga precisa ser revogada e uma nova gerada." }
    - { titulo: "Banco de dados fechado", texto: "Sem acesso público pela internet, com senha forte e um usuário que só pode fazer o que o sistema precisa." }
    - { titulo: "Backup testado", texto: "Automático, guardado fora do servidor, com uma restauração de teste feita de verdade." }
    - { titulo: "Verificação de segredos ligada", texto: "O GitHub consegue bloquear um envio que contenha uma chave conhecida. Vale ligar em todo repositório." }
    - { titulo: "Nada sensível na IA", texto: "Não cole senha, chave ou lista de clientes numa conversa com IA. Peça ajuda com o código, não com os segredos." }
    - { titulo: "Verificação em duas etapas", texto: "No GitHub, na hospedagem, no domínio e no banco de dados. São as chaves da casa inteira." }
---

Todo sistema que vai para a internet precisa de chaves. A senha do banco de dados, a chave do serviço de pagamento, o token que manda e-mail, a chave da IA que responde dentro do aplicativo. Quem tem a chave tem o acesso.

O jeito mais comum de essas chaves vazarem não envolve ataque sofisticado nenhum. Alguém escreve a chave direto no código, o código vai para o GitHub, e o resto é questão de tempo.

## Os números de 2025

A GitGuardian, empresa que monitora vazamentos de credenciais, publicou em março deste ano o relatório State of Secrets Sprawl 2026. Em 2025, ela encontrou 28,6 milhões de senhas, chaves e tokens novos expostos em commits públicos no GitHub, 34% a mais que no ano anterior. Foi o maior salto anual já registrado pela empresa.

![Painel com os logos do GitHub, do ChatGPT e do Claude e números do relatório State of Secrets Sprawl 2026: 28,6 milhões de segredos expostos em commits públicos em 2025, alta de 34%; 1,27 milhão de chaves de serviços de IA, alta de 81%; commits feitos com ajuda do Claude Code com taxa de vazamento de 3,2% contra 1,5% da média; 64% das chaves válidas de 2022 ainda não revogadas](./numeros.webp)

*Dados do [State of Secrets Sprawl 2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/), da GitGuardian.*

Dois números mostram o papel da IA nisso. As chaves de serviços de IA vazadas chegaram a 1,27 milhão, alta de 81%. E os commits públicos feitos com ajuda do Claude Code vazaram segredos numa taxa de 3,2%, mais que o dobro da média de 1,5%.

A própria GitGuardian faz uma ressalva justa: o erro costuma ser de quem aprova o código, e não da ferramenta. Mesmo assim, o efeito é real. Com IA, mais gente publica sistemas, mais rápido, e nem todo mundo sabe onde uma chave deve ficar.

## O erro, na prática

O caso típico é assim. Para testar uma integração, a chave vai direto no código. Funciona, o teste passa, a pessoa esquece. Dias depois, o projeto sobe para o GitHub com a chave junto.

![Comparação de dois trechos de código. No errado, a chave de API está escrita direto no arquivo. No certo, o código lê a chave de uma variável de ambiente, e o arquivo .env com a chave real está listado no .gitignore e não vai para o repositório](./codigo.webp)

*À esquerda, a chave viaja com o código. À direita, o código só sabe o nome da chave. O valor fica num arquivo que não vai para o repositório.*

O GitHub tem uma proteção que ajuda nessa hora. Quando reconhece no commit uma chave de um serviço conhecido, ele recusa o envio e mostra onde ela está. Nos repositórios públicos, essa proteção já vem ligada.

![À esquerda, um terminal com a mensagem do GitHub recusando o envio porque o commit contém uma chave da OpenAI, com o commit e a linha do arquivo. À direita, um painel com o aviso de envio bloqueado e três passos: tirar a chave do código, refazer o commit e revogar a chave se ela já saiu do computador](./push-protection.webp)

*A proteção pega as chaves que ela conhece. Uma senha de banco de dados escrita no código passa direto.*

Apagar a linha depois não resolve. O Git guarda o histórico de tudo, e a chave continua lá para quem procurar. A única saída é revogar a chave e gerar outra. O relatório mostra que isso raramente acontece: 64% das chaves válidas vazadas em 2022 ainda funcionavam em 2026.

## O banco de dados

Se o sistema tem banco de dados, ele é o cofre. Três cuidados resolvem a maior parte dos problemas que eu vejo.

O banco não fica aberto para a internet. Só o sistema precisa falar com ele, então só o sistema deve conseguir.

O usuário que o sistema usa só pode fazer o que precisa. Um formulário de contato não precisa de permissão para apagar a tabela inteira.

E o backup existe, fica fora do servidor e já foi restaurado pelo menos uma vez num teste. Backup que nunca foi restaurado é uma esperança, e não um backup.

## E os dados sensíveis

Se o sistema guarda dados de clientes ou de pacientes, entram as regras da LGPD, com cuidado redobrado para dados de saúde. Escrevi sobre isso no post sobre [LGPD no site do consultório](/blog/lgpd-site-consultorio).

Uma regra vale para todo mundo que usa IA no trabalho: não cole senha, chave ou lista de clientes numa conversa com IA. Peça ajuda com o código e deixe os segredos fora.

O checklist abaixo é o que eu sigo antes de colocar qualquer sistema no ar. Se você tem um sistema rodando e não sabe responder metade dele, [me chama no WhatsApp](https://wa.me/5516982006729).
