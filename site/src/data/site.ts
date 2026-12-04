export const SITE = {
  nome: 'Samuel Pádua',
  // Endereço oficial: o domínio sem www redireciona para este, então canonical, sitemap e dados estruturados usam o www.
  url: 'https://www.samuelpadua.com.br',
  whatsapp: '5516982006729',
  linkedin: 'https://www.linkedin.com/in/osamuelpadua/',
  behance: 'https://www.behance.net/osamuelpadua',
  github: 'https://github.com/osamuelpadua',
  descricao: 'Samuel Pádua é product designer e desenvolvedor. Cria marcas, sites, interfaces e sistemas, do entendimento do negócio ao projeto no ar.',
} as const;

export const NAV = [
  { href: '/portfolio', rotulo: 'Portfólio' },
  { href: '/blog', rotulo: 'Blog' },
  { href: '/#servicos', rotulo: 'Serviços' },
  { href: '/#processo', rotulo: 'Processo' },
  { href: '/#faq', rotulo: 'Dúvidas' },
] as const;

export function whatsappLink(msg: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
}
