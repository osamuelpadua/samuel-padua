# samuelpadua.com.br

Site de [samuelpadua.com.br](https://samuelpadua.com.br) em [Astro](https://astro.build), na pasta `site/`.

## Rodar

```bash
cd site
npm ci
npm run dev        # desenvolvimento
npm run build      # gera site/dist
npm run e2e        # testes Playwright (desktop e celular)
```

## Publicar

A Vercel compila `site/` e serve `site/dist` (ver `vercel.json`). Todo push na `main` vai para produção; as outras branches viram preview.

## Conteúdo

- Casos do portfólio: `site/src/content/casos/*.md`, com imagens em `site/src/assets/casos/<caso>/`.
