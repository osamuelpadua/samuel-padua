// Texto do llms.txt e do llms-full.txt: um resumo do site em Markdown, no formato proposto em llmstxt.org,
// para ferramentas de IA entenderem quem é o Samuel, o que ele faz e onde está cada conteúdo.
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import { SERVICOS } from '../data/servicos';
import { FAQ } from '../data/faq';
import { getCasos, getPosts } from './colecao';
import { ROTULO_ENTREGA } from './casos';
import { url } from './seo';

const CABECALHO = `# ${SITE.nome}

> ${SITE.descricao} Atende negócios de todo o Brasil, com muitos projetos na área da saúde (fisioterapeutas, médicos, clínicas), além de SaaS, serviços, varejo e e-commerce.

${SITE.nome} cuida pessoalmente de cada etapa e o cliente fala direto com ele, do primeiro briefing ao projeto no ar: estratégia, design (marca, interface, protótipo) e desenvolvimento (sites, landing pages, sistemas web). Contato pelo WhatsApp: https://wa.me/${SITE.whatsapp}.`;

function servicos() {
  return `## Serviços\n\n${SERVICOS.map((s) => `- **${s.titulo}**: ${s.texto}`).join('\n')}`;
}

function faq() {
  return `## Perguntas frequentes\n\n${FAQ.map((f) => `### ${f.p}\n\n${f.r}`).join('\n\n')}`;
}

function perfis() {
  return `## Perfis\n\n- [LinkedIn](${SITE.linkedin})\n- [Behance](${SITE.behance})\n- [GitHub](${SITE.github})`;
}

export async function llms(): Promise<string> {
  const [casos, posts] = await Promise.all([getCasos(), getPosts()]);
  return [
    CABECALHO,
    `## Páginas principais\n\n- [Início](${SITE.url}): quem é o Samuel, serviços, processo de trabalho, depoimentos e perguntas frequentes\n- [Portfólio](${url('/portfolio')}): todos os projetos, com o problema, as decisões e o que foi entregue\n- [Blog](${url('/blog')}): textos sobre sites, SEO para Google e para IA, marca, segurança e uso de IA no design`,
    servicos(),
    `## Portfólio\n\n${casos.map((c) => `- [${c.cliente}](${url(`/casos/${c.id}`)}): ${c.resumo}`).join('\n')}`,
    `## Blog\n\n${posts.map((p) => `- [${p.titulo}](${url(`/blog/${p.id}`)}): ${p.descricao}`).join('\n')}`,
    perfis(),
    `## Optional\n\n- [Conteúdo completo](${url('/llms-full.txt')}): todos os posts e cases na íntegra, em Markdown\n- [Feed do blog](${url('/blog/rss.xml')})\n- [Sitemap](${url('/sitemap-index.xml')})`,
  ].join('\n\n') + '\n';
}

// Markdown do post sem imagens locais (o texto alternativo fica, entre colchetes).
const limpar = (md: string) => md.replace(/!\[([^\]]*)\]\([^)]*\)/g, (_, alt) => (alt ? `[Imagem: ${alt}]` : '')).trim();

export async function llmsCompleto(): Promise<string> {
  const [casos, posts, entradas] = await Promise.all([getCasos(), getPosts(), getCollection('posts')]);
  const corpo = Object.fromEntries(entradas.map((e) => [e.id, e.body ?? '']));
  const blocoCaso = (c: (typeof casos)[number]) => [
    `### ${c.cliente}`,
    `URL: ${url(`/casos/${c.id}`)}  \nSegmento: ${c.especialidade}  \nLocal: ${c.cidade}  \nAno: ${c.ano}  \nEntregas: ${[...new Set(c.entregas.map((e) => ROTULO_ENTREGA[e.tipo]))].join(', ')}${c.site?.url ? `  \nSite no ar: ${c.site.url}` : ''}`,
    c.resumo,
    `**${c.cenario.titulo}** ${c.cenario.texto}`,
    `Desafios:\n${c.desafios.map((d) => `- ${d}`).join('\n')}`,
    `**${c.resultado.titulo}** ${c.resultado.texto}`,
    ...(c.depoimento ? [`> ${c.depoimento.texto}\n> — ${c.depoimento.autor}`] : []),
  ].join('\n\n');
  const blocoPost = (p: (typeof posts)[number]) => [
    `### ${p.titulo}`,
    `URL: ${url(`/blog/${p.id}`)}  \nPublicado em: ${p.data.toISOString().slice(0, 10)}  \nAutor: ${SITE.nome}`,
    `*${p.linhaFina}*`,
    limpar(corpo[p.id]),
    `**${p.salvar.titulo}**\n\n${p.salvar.itens.map((i) => `- **${i.titulo}**: ${i.texto}`).join('\n')}`,
  ].join('\n\n');
  return [
    CABECALHO,
    servicos(),
    faq(),
    perfis(),
    `## Portfólio\n\n${casos.map(blocoCaso).join('\n\n---\n\n')}`,
    `## Blog\n\n${posts.map(blocoPost).join('\n\n---\n\n')}`,
  ].join('\n\n') + '\n';
}
