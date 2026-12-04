export type TipoEntrega = 'marca' | 'site' | 'ecommerce' | 'landing' | 'links' | 'instagram' | 'google' | 'sistema';

export const ROTULO_ENTREGA: Record<TipoEntrega, string> = {
  marca: 'Marca',
  site: 'Site',
  ecommerce: 'E-commerce',
  landing: 'Landing page',
  links: 'Links',
  instagram: 'Instagram',
  google: 'Google',
  sistema: 'Sistema',
};

export const ROTULO_CATEGORIA = {
  fisioterapia: 'Fisioterapia',
  clinica: 'Clínica',
  medicina: 'Medicina',
  direito: 'Direito',
  varejo: 'Varejo',
  'fora-da-saude': 'Tecnologia',
} as const;

export interface CasoBase {
  id: string;
  ordem: number;
  foraDaSaude: boolean;
  categoria: string;
  entregas: { tipo: TipoEntrega }[];
}

export function ordenar<T extends CasoBase>(casos: T[]): T[] {
  return [...casos].sort((a, b) => Number(a.foraDaSaude) - Number(b.foraDaSaude) || a.ordem - b.ordem);
}

export function proximo<T extends CasoBase>(casos: T[], id: string): T {
  const lista = ordenar(casos);
  const i = lista.findIndex((c) => c.id === id);
  if (i < 0) throw new Error(`Caso não encontrado: ${id}`);
  return lista[(i + 1) % lista.length];
}

export function tiposDeEntrega(casos: CasoBase[]): TipoEntrega[] {
  const usados = new Set(casos.flatMap((c) => c.entregas.map((e) => e.tipo)));
  return (Object.keys(ROTULO_ENTREGA) as TipoEntrega[]).filter((t) => usados.has(t));
}

// Grade do portfólio em 3 colunas: linhas de 1 card grande (2 colunas) + 1 pequeno, alternando o lado.
// Com total ímpar, a última linha leva 3 cards pequenos, para a grade fechar sem buraco.
export function cardGrande(i: number, total: number): boolean {
  const pares = Math.floor((total - (total % 2) * 3) / 2) * 2;
  if (i >= pares) return false;
  const linha = Math.floor(i / 2);
  return i % 2 === linha % 2;
}
