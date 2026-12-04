import type { APIRoute } from 'astro';
import { llmsCompleto } from '../lib/llms';

export const GET: APIRoute = async () => new Response(await llmsCompleto(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
