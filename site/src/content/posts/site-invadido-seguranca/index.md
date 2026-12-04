---
titulo: "Seu site pode ser invadido amanhã, e a culpa não é sua"
linhaFina: "A maioria das invasões não é pessoal: são robôs testando, dia e noite, falhas conhecidas em plugins. Explico por onde eles entram e deixo 8 sinais para você conferir no seu site."
descricao: "Segurança de site e WordPress hackeado: por onde os ataques entram, como um site estático reduz o risco e 8 sinais de que o seu está vulnerável."
trilha: negocio
data: 2026-12-04
ordem: 13
palavraChave: segurança de site WordPress
destaqueCapa: "/wp-admin"
relacionados: [wordpress-site-lento, ia-escreve-codigo-quem-garante]
salvar:
  tipo: checklist
  titulo: "8 sinais de que o seu site está vulnerável"
  itens:
    - { titulo: "Plugins desatualizados", texto: "No painel, há avisos de atualização parados há meses. Cada um pode ser uma falha já conhecida." }
    - { titulo: "Plugin ou tema pirata", texto: "Versões 'premium grátis' costumam vir com código malicioso escondido." }
    - { titulo: "Ninguém sabe quem tem acesso", texto: "Usuários antigos de agência, ex-funcionários e senhas compartilhadas por mensagem." }
    - { titulo: "Senha fraca e sem verificação em duas etapas", texto: "Vale para o painel do site, a hospedagem, o domínio e o e-mail." }
    - { titulo: "Backup nunca testado", texto: "Existe backup, mas ninguém sabe se ele restaura. Backup que não volta não é backup." }
    - { titulo: "Aviso de site inseguro", texto: "O navegador mostra alerta de certificado ou de conexão não segura." }
    - { titulo: "Conteúdo que você não colocou", texto: "Links estranhos, páginas em outro idioma ou o site redirecionando para outro endereço. Aí já é invasão." }
    - { titulo: "Ninguém cuida da manutenção", texto: "O site foi entregue e nunca mais foi atualizado. É o cenário mais comum, e o mais arriscado." }
---

Quando um site de consultório é invadido, a primeira reação do dono costuma ser "por que alguém faria isso comigo?". Quase sempre, ninguém fez isso com ele especificamente.

A maior parte dos ataques a sites pequenos é automática. São programas que varrem a internet procurando sites com uma falha já conhecida, normalmente em um plugin desatualizado. Encontrou, entrou. O alvo não é você, é a versão do plugin que você usa.

## Por onde eles entram

Um site em WordPress é um sistema rodando no servidor a cada visita. Cada peça desse sistema é uma porta.

![Comparação entre as portas de um site em WordPress (painel de login público, plugins, tema, PHP, banco de dados, formulários) e de um site estático (arquivos prontos, sem painel público, sem banco de dados, HTTPS)](./portas.webp)

*Cada peça que roda no servidor é uma porta a mais. O site estático tem bem menos portas.*

O painel de login fica em um endereço que todo mundo conhece, terminado em `/wp-admin`. Robôs tentam combinações de usuário e senha ali o tempo todo.

Os plugins são a porta mais usada. Cada um é escrito por um autor diferente, com o próprio cuidado e o próprio ritmo de atualização. Quando uma falha é descoberta e corrigida, a correção vira pública, e os robôs passam a procurar quem ainda não atualizou.

Depois vêm o tema, o construtor de páginas, a versão do PHP no servidor, o banco de dados e os formulários. Tudo isso precisa de atualização. Em muitos sites que eu analiso, a última atualização foi no dia da entrega.

## O que acontece depois da invasão

Raramente o invasor quer o seu site em si. Ele quer usar o seu domínio. Os casos mais comuns são páginas de spam escondidas no seu site para enganar o Google, redirecionamento dos visitantes para golpes e uso do servidor para mandar e-mails em massa.

O efeito para você aparece aos poucos. O Google marca o site como perigoso, o navegador mostra um aviso vermelho para quem tenta entrar e o seu e-mail começa a cair no spam dos pacientes. Limpar tudo isso leva tempo e custa dinheiro.

Se o site tiver formulário com dados de pacientes, o problema cresce. Pela LGPD, dados de saúde são dados pessoais sensíveis, e um vazamento deles é coisa séria.

## Por que um site estático reduz o risco

O meu site é estático, e é o formato que eu recomendo para sites de apresentação. A página é gerada antes de ir para o ar e publicada como arquivos prontos. No servidor não roda nada a cada visita, não existe painel de login público e não há banco de dados para ser invadido.

Isso não deixa o site invulnerável. Ainda existem a conta da hospedagem, a conta do domínio e o repositório onde fica o código. Mas essas contas ficam fora do site, protegidas por senha forte e verificação em duas etapas, e não ficam expostas para qualquer robô que passe pelo endereço.

## Os cabeçalhos de segurança

Tem mais uma camada que quase ninguém configura: os cabeçalhos de segurança. São instruções que o servidor envia junto com cada página, dizendo ao navegador o que é permitido.

![Trecho do arquivo de configuração do site samuelpadua.com.br com quatro cabeçalhos de segurança: X-Content-Type-Options, X-Frame-Options, Referrer-Policy e Permissions-Policy](./cabecalhos.webp)

*A configuração real do meu site. Escrevendo este post, conferi os cabeçalhos dele e acrescentei estes quatro.*

Cada linha fecha uma brecha específica. Uma impede que outro site carregue o seu dentro de uma moldura para enganar o visitante. Outra impede o navegador de interpretar um arquivo como algo que ele não é. Outra controla quanto do endereço de origem é enviado para outros sites. A última bloqueia o uso de câmera, microfone e localização, que um site de apresentação nunca precisa pedir. Fora isso, a hospedagem já força o uso de HTTPS em todas as páginas.

## Se o seu site é WordPress

Dá para ter um WordPress seguro. Dá trabalho, e esse trabalho é contínuo:

- mantenha o WordPress, o tema e os plugins atualizados, de preferência toda semana;
- desinstale tudo o que não usa;
- nunca instale plugin ou tema pirata;
- use senhas fortes e verificação em duas etapas para todos os usuários;
- tenha backup automático guardado fora da hospedagem e teste a restauração;
- revise quem tem acesso ao painel.

Se ninguém faz isso hoje no seu site, ou ele foi entregue e esquecido, os sinais abaixo ajudam a saber o tamanho do problema.

Ficou na dúvida sobre algum deles? [Me chama no WhatsApp](https://wa.me/5516982006729) e eu dou uma olhada no seu site com você.
