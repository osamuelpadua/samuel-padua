import { describe, it, expect } from 'vitest';
import { ordenar, proximo, tiposDeEntrega, cardGrande, ROTULO_ENTREGA, type CasoBase } from './casos';

const c = (id: string, ordem: number, foraDaSaude = false, tipos: string[] = ['site']): CasoBase =>
  ({ id, ordem, foraDaSaude, categoria: foraDaSaude ? 'fora-da-saude' : 'fisioterapia', entregas: tipos.map((tipo) => ({ tipo })) } as CasoBase);

describe('ordenar', () => {
  it('coloca saúde antes de fora-da-saúde e respeita ordem', () => {
    const r = ordenar([c('leavory', 1, true), c('b', 2), c('a', 1)]);
    expect(r.map((x) => x.id)).toEqual(['a', 'b', 'leavory']);
  });
  it('não altera o array original', () => {
    const orig = [c('b', 2), c('a', 1)];
    ordenar(orig);
    expect(orig.map((x) => x.id)).toEqual(['b', 'a']);
  });
});

describe('proximo', () => {
  const lista = [c('a', 1), c('b', 2), c('z', 1, true)];
  it('retorna o seguinte na ordem', () => expect(proximo(lista, 'a').id).toBe('b'));
  it('é circular no fim', () => expect(proximo(lista, 'z').id).toBe('a'));
  it('lança erro para id inexistente', () => expect(() => proximo(lista, 'x')).toThrow('Caso não encontrado: x'));
});

describe('tiposDeEntrega', () => {
  it('lista só os tipos usados, na ordem canônica, sem repetir', () => {
    const r = tiposDeEntrega([c('a', 1, false, ['google', 'marca']), c('b', 2, false, ['marca', 'site'])]);
    expect(r).toEqual(['marca', 'site', 'google']);
  });
});

describe('ecommerce', () => {
  it('existe como tipo de entrega, depois de site', () => {
    expect(ROTULO_ENTREGA.ecommerce).toBe('E-commerce');
    const r = tiposDeEntrega([c('a', 1, false, ['ecommerce', 'marca', 'site'])]);
    expect(r).toEqual(['marca', 'site', 'ecommerce']);
  });
});

describe('cardGrande', () => {
  const grandes = (n: number) => Array.from({ length: n }, (_, i) => i).filter((i) => cardGrande(i, n));
  it('com 6 casos, mantém o desenho de 3 linhas (0, 3 e 4 grandes)', () => {
    expect(grandes(6)).toEqual([0, 3, 4]);
  });
  it('com número ímpar, fecha com uma linha de 3 cards pequenos', () => {
    expect(grandes(9)).toEqual([0, 3, 4]);
    expect(grandes(3)).toEqual([]);
  });
  it('com 8 casos, alterna 4 linhas de grande + pequeno', () => {
    expect(grandes(8)).toEqual([0, 3, 4, 7]);
  });
});
