# Prompts do Magnific para os cases

Modelo: `imagen-nano-banana-2-1`. Referências: `image` (PNG do logo sobre fundo escuro, gerado por `scripts/svg-para-png.mjs`) e, para a camisa, um recorte só do símbolo. Gerar sempre testes em 1k (50 créditos) e a versão final em 2k (65 créditos). Custo real do Augusto: 790 créditos no total.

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
Front view of a dark green {COR_1} polo shirt on a wooden hanger against a clean light wall in a {ESPECIALIDADE} treatment room, soft daylight, no people. A small embroidered emblem on the left chest in lime {COR_2}: exactly the symbol from the reference image, upright, same orientation as the reference, not rotated, not mirrored ({DESCRICAO_DO_SIMBOLO}). No text or letters anywhere.
```
Camisa dobrada em perspectiva distorce o símbolo; cabide ou camisa plana mantém a orientação. Custo real do Augusto somou 790 créditos.
