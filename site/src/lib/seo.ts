// Dados estruturados (schema.org) compartilhados pelas páginas. Cada página monta um @graph com o site,
// a pessoa e o que for dela (post, case, FAQ...). Os nós se ligam por @id, e o Google e as IAs entendem
// que o autor dos posts, o dono do site e quem presta o serviço são a mesma pessoa.
import { SITE } from '../data/site';
import { SERVICOS } from '../data/servicos';
import samuel from '../assets/home/samuel.webp';

export const ID = {
  site: `${SITE.url}/#site`,
  pessoa: `${SITE.url}/#samuel`,
  servico: `${SITE.url}/#servico`,
};

export const IMAGEM_PADRAO = { src: '/og/site.png', largura: 1200, altura: 630, alt: 'Samuel Pádua, product designer: marca, site e sistema' };

export type No = Record<string, unknown>;

// URL absoluta sem barra no final (a home fica com a barra: https://www.samuelpadua.com.br/).
export const url = (caminho: string) => { const u = new URL(caminho, SITE.url).href; return u === `${SITE.url}/` ? u : u.replace(/\/$/, ''); };

export function pessoa(): No {
  return {
    '@type': 'Person',
    '@id': ID.pessoa,
    name: SITE.nome,
    alternateName: 'Samuel Pádua Xavier',
    jobTitle: 'Product designer',
    description: SITE.descricao,
    url: SITE.url,
    image: url(samuel.src),
    sameAs: [SITE.linkedin, SITE.behance, SITE.github],
    knowsAbout: ['Product design', 'UX/UI', 'Identidade visual', 'Branding', 'Web design', 'Desenvolvimento web', 'SEO', 'SEO para IA', 'Sites para profissionais de saúde', 'Sistemas web'],
    knowsLanguage: 'pt-BR',
    nationality: { '@type': 'Country', name: 'Brasil' },
  };
}

export function site(): No {
  return {
    '@type': 'WebSite',
    '@id': ID.site,
    name: SITE.nome,
    url: SITE.url,
    description: SITE.descricao,
    inLanguage: 'pt-BR',
    publisher: { '@id': ID.pessoa },
  };
}

export function servico(): No {
  return {
    '@type': 'ProfessionalService',
    '@id': ID.servico,
    name: `${SITE.nome} · Product design, marca, sites e sistemas`,
    url: SITE.url,
    description: SITE.descricao,
    image: url(IMAGEM_PADRAO.src),
    logo: url('/favicon.svg'),
    telephone: `+${SITE.whatsapp}`,
    founder: { '@id': ID.pessoa },
    employee: { '@id': ID.pessoa },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    availableLanguage: 'pt-BR',
    sameAs: [SITE.linkedin, SITE.behance, SITE.github],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços',
      itemListElement: SERVICOS.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.titulo, description: s.texto, provider: { '@id': ID.pessoa } },
      })),
    },
  };
}

// Trilha de navegação: [['Início', '/'], ['Blog', '/blog'], ['Título', '/blog/slug']].
export function trilha(itens: [string, string][]): No {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: itens.map(([nome, caminho], i) => ({ '@type': 'ListItem', position: i + 1, name: nome, item: url(caminho) })),
  };
}
