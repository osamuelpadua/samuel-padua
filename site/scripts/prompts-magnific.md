# Prompts do Magnific para os cases

**Tamanho do logo: discreto e realista. Cartão 25–35% da largura, papel timbrado 15–20%, bordado de peito 7–8 cm (cerca de 8–10% da largura da camisa); nunca o logo dominando a peça.** Se o modelo exagerar, diga o tamanho em fração da peça ("about one fifth of the card width") e peça margens largas; um logo com nome e slogan sai grande demais em papelaria, então use só o símbolo nessas peças. A capa pode ter o logo grande, porque é uma placa de destaque.

Modelo: `imagen-nano-banana-2-1`. Referências: `image` (PNG do logo sobre fundo escuro, gerado por `scripts/svg-para-png.mjs`) e, para papelaria e camisa, um recorte só do símbolo. Gerar sempre testes em 1k (50 créditos) e a versão final em 2k (65 créditos). Custo real do Augusto: cerca de 1170 créditos no total, com várias rodadas de ajuste.

Lições:
- Nunca deixe o modelo preencher papelaria; peça papel em branco e "no text, no lines, no labels", senão ele inventa endereço e rótulos.
- O logo completo na camisa vira texto truncado; use só o símbolo e descreva o desenho entre parênteses.
- Camisa dobrada em perspectiva distorce o símbolo; camisa em cabide ou plana mantém a orientação. Confira orientação (trapézio centralizado embaixo) e tamanho antes de aceitar.
- O 2k às vezes aproxima demais a câmera e o logo parece maior; se acontecer, use o 1k ou peça "full shirt visible".

## 1. Capa (16:9), referência = logo completo
```
Editorial photograph of a modern {ESPECIALIDADE} practice reception in the evening, dark walls, the exact logo from the reference image mounted as a softly backlit sign on the wall, accent light in {COR_2} and deep {COR_1}, treatment table blurred in the background, shallow depth of field, premium and calm, no people, no other text or letters anywhere.
```

## 2. Papelaria (4:3), referência = só o símbolo
```
Wide top-down flat lay on dark stone, composed stationery set with generous empty space around the pieces: a business card, an appointment card and a large letterhead sheet, all blank cream paper. Each piece carries only the small symbol from the reference image, printed in {COR_1} with its accent in {COR_2}, unaltered and upright: on each card the symbol is about one fifth of the card width, centered; on the letterhead the symbol is tiny, about 6% of the sheet width, in the top-left corner, leaving the rest of the sheet completely empty. No text or letters anywhere, no lines. Soft directional studio light, realistic paper texture, no people.
```

## 3. Camisa (4:3), referência = só o símbolo
```
Front view of a {COR_1} polo shirt on a wooden hanger against a clean light wall in a {ESPECIALIDADE} treatment room, soft daylight, no people. A very small embroidered emblem on the left chest in {COR_2}, like a real uniform logo about 7 cm wide, only about 8% of the shirt width, with lots of plain fabric around it: exactly the symbol from the reference image, upright, same orientation as the reference, not rotated, not mirrored ({DESCRICAO_DO_SIMBOLO}). No text or letters anywhere.
```
Para o Augusto, {DESCRICAO_DO_SIMBOLO} = two stacked rounded bars forming A-shaped chevrons with a small trapezoid centered at the bottom.
