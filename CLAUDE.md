# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

- `npm install` — instalar dependencias.
- `npm run dev` — dev server de Vite en http://localhost:5173 con HMR (`npm start` es alias).
- `npm run build` — `tsc --noEmit` (chequeo de tipos) + `vite build`; salida en `dist/`.
- `npm run preview` — sirve `dist/` para verificar el build.
- `npm test` — Vitest en modo run (una pasada). `npm run test:watch` para watch.
- Correr un solo archivo: `npx vitest run src/api/cocktails.test.ts`.
- Un solo test por nombre: `npx vitest run -t "codifica el valor"`.
- `npm run lint` — ESLint (config plana en `eslint.config.js`, `typescript-eslint`).

Stack: React 18 + TypeScript, bundler Vite 6, tests con Vitest + React Testing Library.
No hay backend, router ni variables de entorno.

## Arquitectura

App de una sola página para buscar tragos ("Coctelería La Cripta") sobre la API
pública de TheCocktailDB. El flujo está partido en capas:

**`src/api/cocktails.ts` — acceso a la API.** `buscarTragos(tipo, valor)` es la
única función que hace `fetch`. `tipo` es la clave de consulta (`'s'` = por
nombre, `'f'` = por primera letra), tipada como `SearchType`. Codifica el valor
con `encodeURIComponent`, tira `Error` si el HTTP falla y devuelve `[]` cuando la
API responde `drinks: null`.

**`src/hooks/useTragos.ts` — estado de la búsqueda.** Custom hook que expone
`{ tragos, cargando, error, haBuscado, buscar, reintentar }`. `buscar` ignora
términos vacíos, maneja `cargando`/`error` (usa `try/finally`) y recuerda la
última consulta en un `ref` para `reintentar`. `haBuscado` distingue "todavía no
buscaste" de "buscaste y no hubo resultados". Toda la lógica asíncrona vive acá.

**`src/App.tsx` — composición.** Usa `useTragos` y mantiene `termino` y `detalle`
(el trago abierto) como estado local. Si hay `detalle` muestra `<TragoDetalle>`
**en vez de** la búsqueda/grilla (no hay router; el estado de `useTragos` no se
pierde al volver). Si no, `contenido()` elige entre skeleton (`cargando`), error
con "Reintentar", vacío (inicial o "sin resultados" según `haBuscado`), o la
grilla. El `<main>` es `aria-live="polite"` + `aria-busy`.

**`src/types/cocktail.ts` — tipos + helper.** `Cocktail`, `SearchType`,
`CocktailSearchResponse` (el índice `strIngredient${number}` / `strMeasure${number}`
cubre los 15 pares que trae la API) y `ingredientesDe(trago)`, que zippea esos
pares y descarta los vacíos. Importar desde acá, no redefinir formas de la API.

**Componentes — `src/complementos/`** (sin estado propio salvo el form):
- `Buscador.tsx` — `<form role="search">` (usa `onSubmit`, no `onClick`) con lupa
  SVG + fila de chips A–Z generada de `'abc...z'.split('')`. Recibe `onBuscar` y
  `termino`/`onTerminoChange` por props; se deshabilita mientras `cargando`.
  Los chips no llevan `aria-label` (su texto es la letra; un test lo asume).
- `ConteinerTragos.tsx` — `<ul class="grilla-tragos">` (CSS grid) con `children`.
- `Trago.tsx` — `<li>` > `<button class="trago-card">` (toda la tarjeta es
  clickeable → `onAbrir(trago)`). `.trago-card__arte` con `clip-path: var(--arco)`
  (arco ojival) sobre `<img>` (`object-fit: cover`, `width/height` +
  `loading="lazy"`) o, sin foto, un `IconoCopa`; `ArcoLinea` dorada encima.
- `TragoDetalle.tsx` — vista de detalle **a pantalla completa** (no modal):
  "‹ Volver a la carta" (o Escape) llama `onVolver`; hero con filigranas de
  esquina + arco, título centrado + orla, y grilla de 2 columnas
  (Ingredientes con viñeta de flor / Preparación con capitular) que colapsa a 1
  en ≤640px. Ingredientes vienen de `ingredientesDe(trago)`.
- `iconos.tsx` — SVG inline decorativos (`aria-hidden`): íconos (`IconoLupa`,
  `IconoCopa`, `IconoAlerta`, `IconoChevron`) y ornamento gótico (`ArcoLinea`,
  `Orla`, `Tracer`, `Filigrana`, `Fleur`). No usar emojis. Color por `currentColor`.

**Estilos (sin framework CSS) — dirección cripta / gótico:**
- Sistema de diseño en [src/styles/theme.css](src/styles/theme.css): tokens en
  `:root` (`--bg` #0b0a0f, `--surface`, `--primary` oro, `--font-display` Cinzel,
  `--font-wordmark` UnifrakturCook, `--arco` con el `clip-path` del arco, radios
  2px), reset y clases base (`.contenedor`, `.encabezado*`, `.btn`, `.chip`,
  `.barra-busqueda`, `.orla`). Componentes usan `var(--token)`, no hex crudo.
- [src/styles/tragos.css](src/styles/tragos.css): grilla (`grid` auto-fill),
  `.trago-card`, skeletons y estados. **`main.tsx` lo importa** (junto con
  `theme.css` y `body.css`) — si falta ese import la grilla y los estados
  quedan sin estilo.
- `body.css` es fondo casi negro + glow ámbar + viñeta + grano SVG
  (`.body::before`); `#root` va con `z-index: 1`. Sin imagen de fondo.
- El arco ojival de las tarjetas es un `<clipPath id="arco-trago">` que se
  renderiza una vez en `App.tsx`; `--arco` en `theme.css` es `url(#arco-trago)`
  y `ArcoLinea` (en `iconos.tsx`) dibuja esa misma curva como contorno dorado.
- Fuentes: UnifrakturCook + Cinzel + EB Garamond por Google Fonts (`<link>` con
  `preconnect` en [index.html](index.html)). No hay Bootstrap.
- Copy temático: «Invocar», «El ritual falló», «Abrí el grimorio», «Ni las
  sombras lo conocen». Si tocás el texto del botón, actualizá `App.test.tsx`.
- Guía completa en
  [design-system/la-cripta/MASTER.md](design-system/la-cripta/MASTER.md); los
  mockups góticos (prototipo clickeable) están en `design-canvas/`.

## Cosas a tener en cuenta

- **Vite, no CRA.** El HTML de entrada es [index.html](index.html) en la raíz
  (no en `public/`) y carga `/src/main.tsx`. El build sale a `dist/` (no `build/`).
- Los tests usan `globals: false`; el desmontaje entre tests es manual con
  `cleanup()` en [src/setupTests.ts](src/setupTests.ts). Si agregás tests y ves
  "multiple elements found", falta ese `afterEach`.
- `vite.config.ts` importa `defineConfig` de `vitest/config` (no de `vite`), si
  no la clave `test` no tipa.
- La fila A–Z ahora incluye las 26 letras (el código viejo salteaba `u` y `x`).
- La UI y la mayoría de los identificadores están en español; mantené la línea.

## Deploy en Vercel

SPA estático, sin backend ni env vars. Vercel autodetecta el preset **Vite**:
build `npm run build`, output `dist/`, sin `vercel.json`. Node 20/22 por defecto.
