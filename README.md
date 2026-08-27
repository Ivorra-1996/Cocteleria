# Coctelería "La Cripta"

Buscador de tragos hecho con React + TypeScript. Consume la API pública de
[TheCocktailDB](https://www.thecocktaildb.com/api.php).

## Funcionalidad

- Búsqueda **por nombre** (en vivo, con debounce), **por letra** (A–Z) o
  **por ingrediente** (click en un ingrediente del detalle), con contador.
- **"Trago de la casa"**: detalle de un cóctel al azar (`random.php`).
- **Detalle a pantalla completa**: imagen, ingredientes clickeables con medidas,
  preparación (en español cuando la API la trae), badge IBA, tags, crédito de foto.
- **Favoritos** en `localStorage` + vista "Mis tragos".
- **URLs compartibles**: la búsqueda y el trago abierto quedan en la URL
  (`?q=`, `?ing=`, `#trago/<id>`); refrescar o compartir el link restaura el estado.
- Barra de búsqueda **sticky** al scrollear; estados de carga, vacío y error.

## Stack

- React 18 + TypeScript
- [Vite](https://vite.dev/) como bundler y dev server
- CSS propio con tokens (`src/styles/theme.css`), sin framework. Dirección
  visual **cripta / gótico**: fuentes UnifrakturCook + Cinzel + EB Garamond
  (Google Fonts), paleta casi negra con acento ámbar.
- [Vitest](https://vitest.dev/) + React Testing Library
- ESLint (config plana, `typescript-eslint`)

El sistema de diseño (paleta, tipografía, ornamento, componentes, reglas de
accesibilidad) está documentado en
[design-system/la-cripta/MASTER.md](design-system/la-cripta/MASTER.md).
Los mockups góticos con prototipo clickeable viven en `design-canvas/`.

## Requisitos

- Node.js 18 o superior
- npm

## Puesta en marcha

```bash
npm install     # instalar dependencias
npm run dev     # dev server en http://localhost:5173
```

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Dev server con HMR (`npm start` es un alias). |
| `npm run build` | Chequea tipos (`tsc --noEmit`) y genera el build en `dist/`. |
| `npm run preview` | Sirve el contenido de `dist/` para revisarlo localmente. |
| `npm test` | Corre los tests una vez (`npm run test:watch` para modo watch). |
| `npm run lint` | ESLint sobre todo el proyecto. |

## Estructura

```
index.html              punto de entrada de Vite (carga /src/main.tsx)
src/
  main.tsx               monta <App> en #root
  App.tsx                composición: búsqueda en vivo, sticky, azar, grilla ↔ detalle
  types/cocktail.ts      tipos + helpers (ingredientesDe, instruccionesDe, tagsDe)
  api/cocktails.ts       buscarTragos() + buscarAlAzar()
  hooks/                 useTragos (estado de búsqueda), useDebounce
  complementos/          Cabecera, Buscador, Pie, ConteinerTragos, Trago, TragoDetalle, iconos
  styles/                theme.css (tokens + base), tragos.css (grilla/tarjeta/detalle), body.css (fondo cripta)
```

## Cómo funciona

`api/cocktails.ts` pega a `.../api/json/v1/1/search.php?s=` (nombre),
`?f=` (primera letra) o `random.php` (al azar). `useTragos` guarda la lista y
expone `cargando`/`error`/`reintentar`; `App` decide qué mostrar: skeletons,
estado de error con *Reintentar*, estado vacío, o la grilla de `<Trago>`.

Cada tarjeta es un botón: al clickearla `App` muestra `<TragoDetalle>` a pantalla
completa con "Volver a la carta". No hay router: es un cambio de vista en el
estado de `App` (el estado de búsqueda no se pierde al volver).

## Deploy

SPA estática, sin backend ni variables de entorno. Salida en `dist/`.

**Netlify** — el [`netlify.toml`](netlify.toml) ya fija todo (`command`, `publish = "dist"`,
`NODE_VERSION = "20"` y el fallback SPA), así que sólo hay que importar el repo.
Ojo: `netlify.toml` manda por sobre lo que esté configurado en la UI.

**Vercel** — autodetecta el preset *Vite* (build `npm run build`, output `dist/`);
no hace falta config extra.

En ambos casos el build necesita **Node 18+** (Vite 6). Está fijado en `.nvmrc`,
`netlify.toml` y `engines` del `package.json`.
