---
titulo: "Seu site em WordPress carrega 700 KB de código que ninguém usa"
linhaFina: "Quando tirei meu próprio site do WordPress, a página continuou igual e o código caiu para uma fração. Mostro os números e um teste de 2 minutos para você fazer no seu."
descricao: "Site lento em WordPress: os números reais da migração do meu site para estático e um teste de 2 minutos para medir o seu no celular."
trilha: negocio
data: 2026-12-04
ordem: 1
palavraChave: site lento WordPress
destaqueCapa: "700 KB"
relacionados: [site-invadido-seguranca, google-nao-le-seu-site]
salvar:
  tipo: teste
  titulo: "Teste de 2 minutos: seu site está lento?"
  itens:
    - { titulo: "Abra o PageSpeed Insights", texto: "Entre em pagespeed.web.dev, cole o endereço do seu site e espere a análise. É gratuito e é a ferramenta do próprio Google." }
    - { titulo: "Olhe a aba Celular", texto: "É lá que a maioria dos seus clientes está. Uma nota de desempenho de 90 a 100 é boa; de 50 a 89 pede atenção; abaixo de 50 é urgente." }
    - { titulo: "Confira o LCP", texto: "É o tempo até o maior elemento da tela aparecer. Até 2,5 segundos é considerado bom pelo Google." }
    - { titulo: "Meça mais de uma vez", texto: "A nota varia de uma medição para outra. Rode duas ou três vezes e considere o resultado do meio." }
    - { titulo: "Abra no seu celular, fora do Wi-Fi", texto: "No 4G, como um cliente abriria. Conte quanto tempo leva até dar para ler o texto e tocar no botão." }
    - { titulo: "Liste os plugins", texto: "No painel do WordPress, veja quantos estão ativos e pergunte para que serve cada um. Plugin esquecido é peso e é risco." }
---

Em agosto, eu tirei o meu próprio site do WordPress. A ideia era simples: a página tinha que ficar exatamente igual, com o mesmo texto, as mesmas imagens e o mesmo visual, só que sem WordPress por trás.

Ficou igual. E o código que o navegador precisava baixar para mostrar essa mesma página caiu para uma fração do que era.

![Gráfico de barras comparando o site em WordPress e o estático: JavaScript de cerca de 700 KB para cerca de 10 KB, CSS de 708 KB para 192 KB e fonte de 18 variantes para 1 arquivo](./o-que-saiu.webp)

*Os números da conversão do meu site antigo. O que o visitante via continuou igual.*

## De onde vinham os 700 KB

O site era uma página única, montada com o Elementor, que é um construtor visual de páginas para WordPress. Para mostrar essa página, o navegador baixava jQuery, o Elementor, a versão Pro do Elementor, um pacote extra de widgets, uma biblioteca de carrossel, o script de emojis do WordPress e o carregador de um widget de avaliações. Somando, eram cerca de 700 KB de JavaScript.

A página precisava de muito pouco disso. Um carrossel de projetos, um comparador de antes e depois, perguntas frequentes que abrem e fecham, os depoimentos e algumas animações de entrada. Reescrevi tudo isso em um arquivo de uns 10 KB.

Com o CSS aconteceu a mesma coisa. Eram 22 folhas de estilo, somando 708 KB, porque cada plugin traz as regras de todos os componentes que ele oferece, e não só dos que você usa. Sobrou um arquivo de 192 KB.

E a fonte: o Elementor pedia ao Google Fonts 18 variantes da Montserrat. A página usava quatro pesos, e a fonte tem uma versão variável que resolve todos eles em um arquivo só, de 38 KB.

Nada disso é defeito do WordPress em si. É o efeito de somar ferramentas genéricas, feitas para servir a qualquer site, em uma página que precisa de pouco.

## Por que isso importa para quem tem um negócio

Quem abre o seu site no celular, no 4G, espera cada um desses arquivos chegar. Enquanto isso, a tela fica em branco ou pela metade. Tem gente que espera. Tem gente que volta para o Google e toca no próximo resultado.

O Google mede essa espera. As métricas de experiência da página, como o tempo até o maior elemento aparecer, entram na conta de quais sites ele mostra primeiro. Não é o único fator nem o mais importante, mas entre dois sites com conteúdo parecido, o rápido leva vantagem.

Tem um custo menos visível também. No meu site antigo, as avaliações do Google vinham de um widget carregado de outro servidor. Às vezes esse servidor falhava e a seção de depoimentos simplesmente sumia para parte dos visitantes, sem eu saber. Na versão nova, as avaliações estão escritas na própria página e sempre aparecem.

## Como um site estático entrega mais rápido

No WordPress, a página é montada no momento em que alguém pede. O servidor roda o PHP, consulta o banco de dados, passa por cada plugin e só então devolve o resultado. Um site estático faz esse trabalho uma vez, antes de publicar. O que fica no ar são arquivos prontos, entregues pelo servidor mais próximo do visitante.

![Diagrama do caminho de uma visita: no WordPress, navegador, servidor PHP, banco de dados e página montada; no site estático, navegador, servidor mais próximo e página pronta](./caminho.webp)

*No WordPress, a página é montada a cada visita. No estático, ela já está pronta quando o visitante chega.*

O meu site atual foi além da conversão: foi redesenhado e construído do zero, também como site estático. Medi com o Lighthouse, que é a mesma ferramenta por trás do PageSpeed Insights do Google.

![Notas do Lighthouse para samuelpadua.com.br: 100 em desempenho, acessibilidade, boas práticas e SEO no computador; no celular, desempenho de 85, 95 e 100 em três medições](./lighthouse.webp)

*No computador, nota máxima nas quatro categorias. No celular, a nota de desempenho variou entre 85 e 100 em três medições seguidas.*

Repare na variação do celular. A ferramenta simula um aparelho mais lento e uma conexão mais fraca, e pequenas diferenças de rede mudam a nota. Por isso o teste lá embaixo pede para medir mais de uma vez.

## Preciso sair do WordPress?

Depende do que o seu site faz. Se você publica conteúdo toda semana, tem uma equipe que edita páginas pelo painel ou depende de uma loja com milhares de produtos, o WordPress pode continuar fazendo sentido, desde que bem cuidado: poucos plugins, tema leve, hospedagem boa e atualizações em dia.

Se o seu site é uma vitrine, com páginas que mudam pouco, apresentando o seu trabalho e levando ao WhatsApp, você provavelmente está pagando, em velocidade e em manutenção, por uma estrutura que não usa. É o caso da maioria dos sites de profissionais de saúde, escritórios e prestadores de serviço que eu vejo.

Antes de decidir qualquer coisa, meça. O teste abaixo leva dois minutos e mostra onde o seu site está hoje.

Se o resultado preocupar, [me manda o endereço no WhatsApp](https://wa.me/5516982006729) que eu olho com você o que está pesando.
