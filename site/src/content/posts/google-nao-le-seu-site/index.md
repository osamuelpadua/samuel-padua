---
titulo: "O Google não lê o seu site como você imagina"
linhaFina: "Você vê fotos, cores e um design caprichado. O Google vê um punhado de linhas de texto que quase ninguém revisa. Mostro quais são, com o código real do meu próprio site."
descricao: "SEO para clínicas e profissionais de saúde: o que o Google realmente lê no seu site e um checklist de 10 itens para aparecer na busca local."
trilha: negocio
data: 2026-12-04
ordem: 10
palavraChave: SEO para clínicas
destaqueCapa: "<title>"
relacionados: [chatgpt-indica-profissionais, paciente-fecha-site-5-segundos]
salvar:
  tipo: checklist
  titulo: "10 itens de SEO que todo site de clínica precisa"
  itens:
    - { titulo: "Título com especialidade e cidade", texto: "Cada página tem um título próprio. Na principal, diga o que você faz e onde: 'Fisioterapia para coluna em [sua cidade]'." }
    - { titulo: "Descrição que convida ao clique", texto: "Uma ou duas frases que respondem 'por que eu entraria aqui?'. É o texto que aparece embaixo do título no Google." }
    - { titulo: "Um título principal por página", texto: "Um único h1, com o assunto da página. As seções abaixo dele têm subtítulos com nomes claros." }
    - { titulo: "Uma página por tratamento", texto: "Quem procura 'tratamento para hérnia de disco' quer cair numa página sobre isso, e não numa lista genérica de serviços." }
    - { titulo: "Endereço igual em todo lugar", texto: "Nome, endereço, telefone e horário escritos do mesmo jeito no site, no Google e nas redes." }
    - { titulo: "Perfil da Empresa no Google completo", texto: "Categoria certa, fotos reais, horário atualizado, link para o site e resposta às avaliações." }
    - { titulo: "Dados estruturados", texto: "Um bloco de código invisível que diz ao Google, sem ambiguidade, que você é um profissional de saúde, onde atende e como contatar." }
    - { titulo: "Imagens leves e com descrição", texto: "Foto em formato moderno, no tamanho certo, com um texto alternativo que diz o que ela mostra." }
    - { titulo: "Rápido no celular", texto: "Teste no PageSpeed Insights. Site lento perde visitante e perde posição." }
    - { titulo: "Search Console configurado", texto: "Cadastre o site no Google Search Console e envie o sitemap. É ali que você vê por quais buscas as pessoas chegam." }
---

Um cliente meu, fisioterapeuta especialista em coluna, chegou com uma situação que eu vejo muito: era referência na cidade e invisível para quem procurava no Google. Os pacientes chegavam por indicação e pelo Instagram. Quem pesquisava "fisioterapeuta para hérnia de disco" junto com o nome da cidade não encontrava ele.

Hoje ele aparece em primeiro lugar nessa busca, e não é o único: vários clientes meus chegaram lá com o mesmo trabalho. Neste post mostro onde está a diferença.

Quase sempre, quando isso acontece, o profissional acha que o problema é o visual. O site está velho, as fotos não estão boas, precisa de um design mais moderno. Pode até ser verdade, mas não é isso que faz o Google mostrar ou esconder você.

## O que o Google vê

O Google lê o seu site como texto. Fotos, cores e animações chegam para ele como arquivos com nome e descrição, e só. O que ele usa para entender do que a página trata está escrito, boa parte em um lugar que o visitante nem vê: o cabeçalho da página.

![Código do cabeçalho da página inicial de samuelpadua.com.br, com as tags title, description, canonical e Open Graph](./head.webp)

*O cabeçalho real da página inicial do meu site. Nenhuma dessas linhas aparece na tela, e todas são lidas pelo Google.*

Três linhas fazem a maior parte do trabalho:

- o título (`title`), que aparece como o link azul no resultado da busca e na aba do navegador;
- a descrição (`description`), que costuma aparecer como o texto cinza embaixo do título;
- o endereço canônico (`canonical`), que diz qual é o endereço oficial da página, para o Google não achar que existem duas páginas iguais.

As linhas que começam com `og:` cuidam de outra coisa: de como o link aparece quando alguém compartilha no WhatsApp, no LinkedIn ou no Facebook.

Na maioria dos sites que eu analiso, essas linhas foram preenchidas pelo tema ou por um plugin, com o nome da empresa repetido em todas as páginas, ou nem foram preenchidas.

## O título é o seu anúncio grátis

Junte o título e a descrição e você tem o que a pessoa lê antes de decidir se entra ou não no seu site.

![Simulação de um resultado de busca do Google com o título e a descrição da página inicial de samuelpadua.com.br](./resultado.webp)

*Uma reconstrução visual a partir das duas linhas reais. O Google às vezes reescreve a descrição, mas parte do que você escreveu.*

Pense nesse resultado como um anúncio que você não paga. Ele precisa dizer o que você faz, para quem e onde, com as palavras que o seu paciente usaria para procurar. "Clínica Exemplo | Home" não diz nada disso. "Fisioterapia para coluna em [cidade] | [seu nome]" diz.

## Uma página tem um assunto

Dentro da página, o Google lê a estrutura de títulos. Existe um título principal, o `h1`, e subtítulos para cada seção. É parecido com o sumário de um livro.

![Lista dos títulos h1 e h2 da página inicial de samuelpadua.com.br](./estrutura.webp)

*A estrutura real de títulos da mesma página: um h1 e seções com nome.*

O erro comum aqui é colocar tudo numa página só. "Serviços: fisioterapia, pilates, RPG, acupuntura, liberação miofascial." O Google não tem como saber qual é o assunto principal, e quem procura um desses tratamentos cai numa página que fala de todos.

No site daquele cliente fisioterapeuta, cada condição tratada tem seu espaço: hérnia de disco, ciático, lombar, cervical, explicados em linguagem de paciente. Quem pesquisa a dor que sente encontra um texto sobre ela.

## Busca local é outro jogo

Para quem atende presencialmente, existe uma segunda vitrine no Google: o mapa, com os perfis de empresa. Ali, o que pesa é o seu Perfil da Empresa no Google: categoria, endereço, fotos, horário e avaliações.

O site e o perfil se ajudam. O perfil aponta para o site, o site repete o mesmo endereço e telefone, e o Google ganha confiança de que as informações estão certas. Quando o endereço está diferente em cada lugar, ou o telefone do site é um e o do perfil é outro, essa confiança cai.

## O que não adianta

Repetir a palavra-chave vinte vezes na página não funciona há muitos anos. Texto escondido, da mesma cor do fundo, também não, e pode render punição. Comprar pacotes de links de sites aleatórios, menos ainda.

O que funciona é menos esperto e mais trabalhoso: páginas claras, uma por assunto, escritas para o paciente, com as informações técnicas no lugar. O checklist abaixo reúne o que eu confiro em todo site que entrego.

Quer saber como o seu site está nesses 10 itens? [Me chama no WhatsApp](https://wa.me/5516982006729) e eu faço essa leitura com você.
