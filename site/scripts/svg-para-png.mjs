// Uso: node scripts/svg-para-png.mjs <entrada.svg> <saida.png> [largura=1600] [fundo=#ffffff]
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
const [, , entrada, saida, largura = '1600', fundo = '#ffffff'] = process.argv;
const svg = await readFile(entrada, 'utf8');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(largura), height: Number(largura) } });
await page.setContent(`<html><body style="margin:0;background:${fundo};display:grid;place-items:center;height:100vh">${svg.replace('<svg', '<svg style="width:80%;height:auto"')}</body></html>`);
await page.screenshot({ path: saida });
await browser.close();
console.log(`ok ${saida}`);
