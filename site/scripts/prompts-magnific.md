# Prompts do Magnific para os cases

Modelo: `imagen-nano-banana-2-1`. Referências: `image` (PNG do logo sobre fundo escuro, gerado por `scripts/svg-para-png.mjs`) e, para a camisa, um recorte só do símbolo. Gerar sempre testes em 1k (50 créditos) e a versão final em 2k (65 créditos). Custo real do Augusto: 625 créditos (6 testes + 5 finais; a camisa exigiu 3 testes e 2 finais).

Lições: nunca deixe o modelo preencher papelaria ("no placeholder text, no labels, empty areas") senão ele inventa endereço e rótulos; na camisa, o logo completo vira texto truncado, então use só o símbolo como referência. Verifique o grafismo do símbolo em 2k, que às vezes distorce; regenere com `seed` diferente.

## 1. Capa (16:9)
```
Editorial photograph of a modern physiotherapy practice reception in the evening, dark walls, the exact logo from the reference image mounted as a softly backlit sign on the wall, accent light in lime {COR_2} and deep green {COR_1}, treatment table blurred in the background, shallow depth of field, premium and calm, no people, no other text or letters anywhere.
```
(Para outra especialidade, troque "physiotherapy practice" por {ESPECIALIDADE}.)

## 2. Papelaria (4:3)
```
Top-down flat lay on dark stone: a business card, an appointment card and a prescription pad, all with blank cream paper and only the exact logo from the reference image printed once on each piece, unaltered. Every other area of the paper is completely empty: no lines, no labels, no placeholder text, no addresses, no phone numbers. Brand colors deep green {COR_1} and lime {COR_2}, soft directional studio light, realistic paper texture, no people.
```

## 3. Camisa (4:3, referência = só o símbolo)
```
Close-up of a folded dark green {COR_1} {ESPECIALIDADE} polo shirt on a wooden treatment-room shelf with a rolled resistance band, soft daylight, no people. Embroidered on the chest in lime {COR_2} is exactly the symbol from the reference image, the same shape reproduced unaltered (two stacked rounded bars forming A-shaped chevrons), with no text or letters anywhere on the shirt.
```
(A descrição do símbolo entre parênteses é específica do Augusto; reescreva para cada marca.)
