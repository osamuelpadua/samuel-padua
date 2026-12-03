import { getCollection, type CollectionEntry } from 'astro:content';
import { ordenar } from './casos';

export type Caso = { id: string } & CollectionEntry<'casos'>['data'];

export async function getCasos(): Promise<Caso[]> {
  const entradas = await getCollection('casos', (e) => e.data.publicado);
  return ordenar(entradas.map((e) => ({ id: e.id, ...e.data })));
}
