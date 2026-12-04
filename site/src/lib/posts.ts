// Funções puras do blog (sem astro:content, para poderem ser testadas isoladamente).

export const ROTULO_TRILHA = { negocio: 'Para o seu negócio', bastidor: 'Bastidor' } as const;
export type Trilha = keyof typeof ROTULO_TRILHA;

// Minutos de leitura a 200 palavras por minuto, contando só o texto (sem a marcação do Markdown).
export function tempoDeLeitura(texto: string): number {
  const palavras = texto.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/[#>*_`\[\]\(\)|-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palavras / 200));
}

type Base = { id: string; trilha: string; relacionados: string[] };

// Primeiro os relacionados escolhidos no post, depois os da mesma trilha, depois qualquer outro.
export function relacionadosDe<T extends Base>(atual: T, todos: T[], n = 2): T[] {
  const outros = todos.filter((p) => p.id !== atual.id);
  const escolhidos = atual.relacionados.map((id) => outros.find((p) => p.id === id)).filter((p): p is T => !!p);
  for (const p of [...outros.filter((p) => p.trilha === atual.trilha), ...outros]) {
    if (escolhidos.length >= n) break;
    if (!escolhidos.includes(p)) escolhidos.push(p);
  }
  return escolhidos.slice(0, n);
}

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export function dataPorExtenso(d: Date): string {
  return `${d.getUTCDate()} de ${MESES[d.getUTCMonth()]} de ${d.getUTCFullYear()}`;
}
