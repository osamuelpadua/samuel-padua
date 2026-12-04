---
titulo: "As falhas mais atacadas no WordPress em 2026 já tinham correção"
linhaFina: "Mais de 2 mil falhas em plugins só no segundo trimestre, e os robôs ainda exploram algumas de anos atrás. Explico como os alvos são escolhidos e a rotina que tira o seu site da lista."
descricao: "Ataques ao WordPress em 2026: por que falhas antigas em plugins continuam sendo exploradas e a rotina de manutenção que protege o seu site."
trilha: negocio
data: 2026-12-04
ordem: 3
palavraChave: ataques WordPress 2026
destaqueCapa: "2.073 falhas"
relacionados: [site-invadido-seguranca, senha-no-codigo-github]
salvar:
  tipo: checklist
  titulo: "Rotina de segurança do WordPress"
  itens:
    - { titulo: "Toda semana: atualizar", texto: "WordPress, tema e plugins. A correção de uma falha só protege quem instala." }
    - { titulo: "Plugin sem atualização há mais de um ano", texto: "Procure um substituto. Plugin abandonado não recebe correção quando aparece uma falha." }
    - { titulo: "Plugin desativado não basta", texto: "Desinstale o que não usa. O código continua no servidor e pode ser explorado." }
    - { titulo: "Revise quem é administrador", texto: "Ex-funcionário, agência antiga, usuário de teste. Cada conta é uma porta." }
    - { titulo: "Verificação em duas etapas", texto: "No painel do WordPress, na hospedagem, no domínio e no e-mail." }
    - { titulo: "Backup fora da hospedagem", texto: "Automático, guardado em outro lugar e com restauração testada pelo menos uma vez." }
    - { titulo: "Firewall de aplicação", texto: "Um serviço que bloqueia tentativas conhecidas antes de chegarem ao site ganha tempo entre a falha e a atualização." }
    - { titulo: "Search Console ligado", texto: "O Google avisa por lá quando encontra problema de segurança no seu site." }
---

Existe uma ideia comum de que site invadido é site que alguém escolheu atacar. Os números de 2026 contam outra história.

No segundo trimestre deste ano, a Wordfence, empresa especializada em segurança de WordPress, registrou 2.073 falhas novas em plugins e temas. Dessas, 182 foram classificadas como de alto risco, e a maioria podia ser explorada sem login nenhum. São números de um único trimestre.

![Painel com o logo do WordPress e números de segurança de 2026: 2.073 falhas registradas no segundo trimestre, 182 de alto risco, a maioria explorável sem login, e uma falha de 2024 no LiteSpeed Cache com 2.603 ataques registrados em junho de 2026](./numeros.webp)

*Fontes: [relatório trimestral da Wordfence](https://www.wordfence.com/blog/2026/09/quarterly-wordpress-threat-intelligence-report-q2-2026/) e [F5 Labs](https://www.f5.com/labs/articles/cve-2024-44000-litespeed-cache-account-takeover-ranks-in-june-s-top-threats).*

## A falha de 2024 que ainda é atacada

Um exemplo ajuda a entender. Em 2024, foi descoberta uma falha no LiteSpeed Cache, um plugin de desempenho instalado em milhões de sites. Em certas configurações, ele gravava dados de sessão num arquivo que podia ser lido de fora, e com isso alguém conseguia entrar como outro usuário. A correção saiu na época.

Em junho de 2026, quase dois anos depois, a F5 Labs registrou 2.603 ataques a essa mesma falha em um único mês, colocando-a entre as dez mais exploradas. Os robôs continuam tentando porque continuam encontrando sites sem a atualização.

## Como os alvos são escolhidos

O caminho de um ataque costuma ser este. Uma falha é descoberta e corrigida pelo autor do plugin. A correção é publicada, e com ela fica público o que estava errado. A partir daí, programas automáticos passam a varrer a internet procurando sites que ainda usam a versão antiga.

![Linha do tempo de uma falha em plugin: no dia zero a correção é publicada; em horas os robôs começam a testar; nas semanas seguintes, sites sem atualização seguem expostos; anos depois, a falha ainda aparece entre as mais atacadas](./linha-do-tempo.webp)

*Depois que a correção sai, quem não atualiza fica exposto a uma falha que todo mundo já conhece.*

Nessa conta, ninguém está procurando o seu site. Estão procurando a versão do plugin que ele usa. Um consultório pequeno e um portal grande entram na mesma lista, desde que estejam com a mesma versão desatualizada.

Algumas análises deste ano mostram que, em falhas graves de plugins populares, os ataques começaram no mesmo dia em que a correção foi publicada. A janela entre a falha virar pública e o primeiro robô bater na porta é de horas.

## O plugin abandonado

O caso mais perigoso é o plugin que ninguém mantém mais. Quando aparece uma falha nele, não sai correção nenhuma, e o site fica exposto até alguém trocar o plugin por outro.

Há ainda os casos em que um plugin popular muda de dono e passa a receber atualizações com código malicioso. A atualização, que deveria proteger, vira a porta de entrada. Por isso vale olhar, de tempos em tempos, quem mantém cada plugin do seu site.

![Tela da página de Plugins do painel do WordPress com três avisos: uma nova versão do LiteSpeed Cache disponível, uma atualização pendente do formulário de contato e uma galeria de fotos sem atualizações há mais de dois anos](./painel.webp)

*O próprio painel avisa. O problema é que, em muitos sites, ninguém entra nele há meses.*

## O que isso significa para você

Se o seu site é WordPress, segurança não é algo que se resolve uma vez. É uma rotina, com atualização semanal, revisão de acessos e backup testado. A lista abaixo é a que eu recomendo para quem mantém um site assim.

E se ninguém faz isso hoje no seu site, vale a pena pensar se ele precisa mesmo de WordPress. Um site de apresentação estático, sem painel público e sem plugins, tira o seu negócio dessa lista. Expliquei a diferença no post sobre [por que sites são invadidos](/blog/site-invadido-seguranca).

Quer saber em que situação está o seu? [Me manda o link no WhatsApp](https://wa.me/5516982006729) e eu dou uma olhada com você.
