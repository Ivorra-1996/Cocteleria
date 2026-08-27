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

**`src/api/cocktails.ts` — acceso a la API.** `buscarTragos(tipo, valor)`
(`search.php`), `filtrarPorIngrediente(nombre)` (`filter.php?i=` → objetos
**"lite"**: sólo `strDrink`/`strDrinkThumb`/`idDrink`), `buscarPorId(id)`
(`lookup.php?i=` → hidrata un lite), `buscarAlAzar()` (`random.php`). Todas por
`pedir()`: tira `Error` si el HTTP falla, `[]` con `drinks: null`.

**`src/hooks/useTragos.ts`** — `{ tragos, cargando, error, haBuscado, buscar,
buscarPorIngrediente, reintentar }`. `correr(fetcher)` centraliza estado y
guarda el `fetcher` en un `ref` para `reintentar`.

**`src/hooks/useDebounce.ts`** — `useDebounce(valor, ms=350)` (búsqueda en vivo).
**`src/hooks/useFavoritos.ts`** — `{ favoritos, esFavorito, alternar }`
persistido en `localStorage` (`la-cripta:favoritos`), tolera modo privado.

**`src/App.tsx` — composición.** Estado: `termino`, `detalle`, `vista`
(`'buscar'|'favoritos'`), `cargandoAzar`, `stickyVisible`.
- **Deep-link**: `leerURL`/`escribirURL` (module scope) mapean estado ↔ URL
  (`?q=` nombre, `?letra=` letra, `?ing=` ingrediente, `#trago/<id>` detalle,
  `#favoritos`). `aplicarURL` corre al montar y en `popstate` (back/forward).
  `escribirURL` usa `replaceState` para la búsqueda en vivo, `pushState` para
  acciones (abrir detalle, letra, ingrediente). `irAInicio` limpia todo.
- `abrirDetalle(trago)` hidrata con `buscarPorId` si el objeto es "lite".
- `<Cabecera>` y `<Pie>` van **siempre**. En el medio: `<TragoDetalle>` si hay
  `detalle`, grilla de favoritos si `vista==='favoritos'`, si no la búsqueda.

**`src/types/cocktail.ts` — tipos + helpers.** `Cocktail` (índice
`strIngredient${number}`/`strMeasure${number}` para los 15 pares; campos de
enriquecimiento `strTags`/`strIBA`/`strVideo`/`strInstructionsES`/`strImage*`
opcionales), `SearchType`, `CocktailSearchResponse`. Helpers: `ingredientesDe`,
`instruccionesDe` (español si la API lo trae, si no inglés), `tagsDe` (parte
`strTags` y separa CamelCase). Importar desde acá.

**Componentes — `src/complementos/`** (sin estado propio salvo el form):
- `Cabecera.tsx` — **header de sitio fijo** (`position: sticky`) en todas las
  vistas: marca "La Cripta" (→ `onInicio`) + nav Buscar / Al azar / Mis tragos
  (link activo por `enBuscar`/`enFavoritos`). Cuando `busquedaVisible` (al
  scrollear en la vista de búsqueda) muestra además un campo compacto.
- `Buscador.tsx` — `<form role="search">` + chips A–Z de `'abc...z'.split('')`
  (al clickear una letra limpia `termino`). Sin `aria-label` en los chips.
- `Pie.tsx` — footer: orla + nav (Buscar / Al azar / Mis tragos) + crédito a
  TheCocktailDB y link al repo.
- `ConteinerTragos.tsx` — `<ul class="grilla-tragos">` (CSS grid) con `children`.
- `Trago.tsx` — `<li>` > `<button class="trago-card">` (toda la tarjeta es
  clickeable → `onAbrir(trago)`). `.trago-card__arte` con `clip-path: var(--arco)`
  (arco ojival) sobre `<img>` (`object-fit: cover`, `width/height` +
  `loading="lazy"`) o, sin foto, un `IconoCopa`; `ArcoLinea` dorada encima.
- `TragoDetalle.tsx` — detalle **a pantalla completa** (no modal): fila superior
  "‹ Volver a la carta" + botón favorito (`onToggleFavorito` / `esFavorito`); al
  montar enfoca "Volver" y hace `scrollTo(0,0)`; Escape también vuelve. Hero con
  filigranas + arco + crédito de foto; título + badge IBA + tags + orla; grilla de
  2 columnas — los **ingredientes son botones** (`onIngrediente(nombre)`),
  Preparación con capitular (español vía `instruccionesDe`) + link a video si hay.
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
- Los tests usan `globals: false`; [src/setupTests.ts](src/setupTests.ts) hace
  `cleanup()` entre tests y stubea `window.scrollTo` + `IntersectionObserver`
  (jsdom no los trae y varios efectos los usan). Si ves "multiple elements
  found", falta el `afterEach`.
- `vite.config.ts` importa `defineConfig` de `vitest/config` (no de `vite`), si
  no la clave `test` no tipa.
- La fila A–Z ahora incluye las 26 letras (el código viejo salteaba `u` y `x`).
- La UI y la mayoría de los identificadores están en español; mantené la línea.

## Deploy en Vercel

SPA estático, sin backend ni env vars. Vercel autodetecta el preset **Vite**:
build `npm run build`, output `dist/`, sin `vercel.json`. Node 20/22 por defecto.
