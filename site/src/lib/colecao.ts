import { getCollection, type CollectionEntry } from 'astro:content';
import { ordenar } from './casos';
import { tempoDeLeitura } from './posts';

export type Caso = { id: string } & CollectionEntry<'casos'>['data'];

export async function getCasos(): Promise<Caso[]> {
  const entradas = await getCollection('casos', (e) => e.data.publicado);
  return ordenar(entradas.map((e) => ({ id: e.id, ...e.data })));
}

export type Post = { id: string; minutos: number } & CollectionEntry<'posts'>['data'];

// Mais recentes primeiro; no mesmo dia, pela ordem definida no post.
export async function getPosts(): Promise<Post[]> {
  const entradas = await getCollection('posts', (e) => e.data.publicado);
  return entradas
    .map((e) => ({ id: e.id, ...e.data, minutos: tempoDeLeitura(e.body ?? '') }))
    .sort((a, b) => b.data.getTime() - a.data.getTime() || a.ordem - b.ordem);
}
