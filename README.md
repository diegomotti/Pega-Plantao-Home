# Pega Plantão — Home

Landing page do Pega Plantão em **HTML + Tailwind CSS**, com a mesma base do
projeto Pega Plantão - Modern: tokens do Lumen DS, ícones em `public/assets/icons/`
com `<pp-icon>`, tema e botões `pp-btn`.

## Rodar

```bash
npm install
npm run dev      # http://localhost:8443
```

| script              | o que faz                                                   |
| ------------------- | ----------------------------------------------------------- |
| `npm run dev`       | servidor + Tailwind em watch (porta 8443, com live reload)  |
| `npm start`         | só o servidor estático em `public/`                         |
| `npm run watch:css` | só o Tailwind em watch                                      |
| `npm run build:css` | gera `public/styles.css` minificado                         |
| `npm run sync:tokens` | atualiza `src/tokens.lumen.css` a partir do Lumen DS publicado |
| `npm run build`     | `sync:tokens` + `build:css`                                 |

A porta pode ser trocada com `PORT=…` (PowerShell: `$env:PORT=3200; npm run dev`).

## Estrutura

```
public/index.html        a landing page
public/app.js            <pp-icon> + interações da página
public/styles.css        CSS gerado pelo Tailwind (não edite)
public/assets/           imagens da landing + favicon
public/assets/icons/     ícones do Lumen DS + icons.json (iguais ao Modern)
src/input.css            entrada do Tailwind (@theme, base, pp-btn, landing)
src/tokens.lumen.css     snapshot dos tokens (npm run sync:tokens)
scripts/sync-tokens.mjs  baixa o tokens.json e gera src/tokens.lumen.css
server.js                servidor estático de public/ + live reload (SSE)
```

## Tokens

Fonte da verdade: `https://pegaplantao-lumen-ds.netlify.app/tokens.json`.
`src/tokens.lumen.css` traz as variáveis `--pp-*`, o tema escuro e os aliases
do Tailwind, então funcionam tanto `text-pp-palette-primary-900` quanto os
atalhos do Modern (`text-primary-500`, `bg-cyan-50`, `text-ink`, `text-muted`…).

Atenção: no tema do Modern, `gray-*`, `red-*`, `green-*` e `cyan-*` são as
paletas do Lumen DS, não as cores padrão do Tailwind.

## Ícones

```html
<pp-icon type="tools" name="arrowRight" class="size-5"></pp-icon>
<pp-icon type="sidebar" name="checkinFacial" data-monochrome="true"></pp-icon>
```

`<pp-icon>` (em `public/app.js`) resolve `type` + `name` pelo `icons.json` e
injeta o SVG. As imagens próprias da landing continuam como `<img>` em `public/assets/`.

Cores do DS pelo atributo `color` (mesmas regras do Modern, em `src/input.css`):
`primary`, `secondary`, `tertiary`, `cyan`, `gray`, `green`, `red`, `white`,
`black`, ou `custom` com `--pp-icon-color`. Só a cor principal do SVG
(`#1678DC`) muda; `tone="solid"` pinta o ícone inteiro numa cor só.

```html
<pp-icon type="tools" name="lock" color="secondary" tone="solid"></pp-icon>
<pp-icon type="tools" name="lock" color="custom" tone="solid"
         style="--pp-icon-color: var(--color-primary-700)"></pp-icon>
```

## Botões

`pp-btn` + cor (`pp-btn--tertiary`, `pp-btn--white`…) + estilo (`pp-btn--outline`,
`pp-btn--text`) + formato (`pp-btn--pill`…), como no Modern.
