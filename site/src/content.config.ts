import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const hex = z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'cor em #RRGGBB');
const tipoEntrega = z.enum(['marca', 'site', 'ecommerce', 'landing', 'links', 'instagram', 'google', 'sistema']);

const casos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/casos' }),
  schema: ({ image }) =>
    z.object({
      cliente: z.string(),
      resumo: z.string().max(220),
      especialidade: z.string(),
      categoria: z.enum(['fisioterapia', 'clinica', 'medicina', 'direito', 'varejo', 'fora-da-saude']),
      cidade: z.string(),
      ano: z.number().int().min(2020).max(2030),
      ordem: z.number().int(),
      destaque: z.boolean().default(false),
      foraDaSaude: z.boolean().default(false),
      tecnologia: z.string(),
      logo: image(),
      logoAlt: z.string(),
      capa: image().optional(),          // foto de ambientação; sem ela, o topo do caso usa a capa montada com a marca
      capaAlt: z.string().optional(),
      telaCapa: image().optional(),      // tela usada na capa do card quando o projeto não tem site (ex.: um sistema)
      capaCard: image().optional(),      // foto pronta para a capa do card (ex.: mockup do sistema num MacBook); tem prioridade sobre as capas montadas
      capaCardAlt: z.string().optional(),
      telasCelular: z.array(image()).length(2).optional(), // [frente, fundo]: celulares na capa do card; o da frente também vai no topo do caso
      cores: z.object({ principal: hex, fundo: hex, texto: hex }),
      paleta: z.array(z.object({ nome: z.string(), hex })).min(2).max(8),
      tipografia: z.array(z.object({
        nome: z.string(),
        uso: z.string(),
        arquivo: z.string().optional(), // caminho em /public, ex.: /fonts/casos/archivo.woff2
      })).min(1).max(3),
      cenario: z.object({ titulo: z.string(), texto: z.string() }),
      desafios: z.array(z.string()).min(3).max(6),
      resultado: z.object({ titulo: z.string(), texto: z.string() }),
      blocos: z.array(z.object({ imagem: image(), alt: z.string() })).default([]),
      aplicacoes: z.array(z.object({ imagem: image(), alt: z.string() })).default([]),
      site: z.object({ url: z.url().optional(), desktop: image(), mobile: image() }).optional(),
      entregas: z.array(z.object({
        tipo: tipoEntrega,
        titulo: z.string(),
        imagem: image().optional(),
        alt: z.string().optional(),
        link: z.url().optional(),
      })).min(1),
      depoimento: z.object({ texto: z.string(), autor: z.string() }).optional(),
      publicado: z.boolean().default(true),
    }).refine((d) => d.entregas.every((e) => !e.imagem || e.alt), { message: 'toda entrega com imagem precisa de alt' }),
});

const posts = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/posts', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.object({
    titulo: z.string().max(110),
    linhaFina: z.string().max(200),
    descricao: z.string().min(70).max(160),
    trilha: z.enum(['negocio', 'bastidor']),
    data: z.coerce.date(),
    ordem: z.number().int(),
    palavraChave: z.string(),
    destaqueCapa: z.string().max(14),
    salvar: z.object({
      tipo: z.enum(['checklist', 'teste', 'framework']),
      titulo: z.string(),
      itens: z.array(z.object({ titulo: z.string(), texto: z.string() })).min(4).max(10),
    }),
    relacionados: z.array(z.string()).default([]),
    publicado: z.boolean().default(true),
  }),
});

export const collections = { casos, posts };
