export const SITE = {
  nome: 'Samuel Pádua',
  url: 'https://samuelpadua.com.br',
  whatsapp: '5516982006729',
  linkedin: 'https://www.linkedin.com/in/osamuelpadua/',
  descricao: 'Marca, site e Google para fisioterapeutas, médicos e clínicas.',
} as const;

export const NAV = [
  { href: '/portfolio', rotulo: 'Casos' },
  { href: '/#servicos', rotulo: 'Serviços' },
  { href: '/#processo', rotulo: 'Processo' },
  { href: '/#faq', rotulo: 'Dúvidas' },
] as const;

export function whatsappLink(msg: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
}
