# Pega Plantão — Home: regras do projeto

Landing page em **HTML + Tailwind CSS v4**, na mesma estrutura do projeto
Pega Plantão - Modern (sem React, Vite ou TypeScript).

## Estrutura

- `public/index.html` — a página inteira (seções marcadas com comentários `===== … =====`).
- `public/app.js` — `<pp-icon>` e interações: header, menu mobile, abas de equipe,
  depoimentos, animação das seções e live reload.
- `public/styles.css` — **gerado** pelo Tailwind. Nunca edite à mão.
- `public/assets/` — imagens da landing; `public/assets/icons/` traz os ícones do
  Lumen DS + `icons.json` (copiados do Modern).
- `src/input.css` — entrada do Tailwind: tokens, `@theme`, base, `pp-btn` e estilos da landing.
- `src/tokens.lumen.css` — snapshot gerado por `npm run sync:tokens`. Não edite à mão.
- `scripts/sync-tokens.mjs` — baixa o tokens.json publicado do Lumen DS.
- `server.js` — servidor estático de `public/` com live reload (porta 8443).

## CSS: edite só `src/input.css`

- `public/styles.css` é gerado a partir de `src/input.css` (`npm run build:css`,
  ou `npm run dev` / `npm run watch:css` em modo watch).
- Toda mudança de estilo vai em classes no HTML ou em `src/input.css`.
- Se o build falhar, corrija a causa em `src/input.css` — não remende `public/styles.css`.

## Interações sem framework

Estados ficam em atributos, e o Tailwind estiliza pelas variantes:

- Header: `data-scrolled` e `data-menu-open` no `<header data-header>`
  (`data-scrolled:shadow-…`, `lg:group-data-scrolled/header:h-20`).
- Links do menu: `aria-current="location"` na seção ativa.
- Menu mobile: `#mobile-menu[hidden]` + `aria-expanded` no `[data-menu-toggle]`.
- Abas de equipe: `role="tab"` com `aria-selected`; cada painel é um `role="tabpanel"` com `hidden`.
- Depoimentos de empresas: blocos `[data-company-slide]`, só um sem `hidden`.

## Código

- Use aspas duplas em strings com apóstrofo no JS.
- Textos da interface em português do Brasil.
