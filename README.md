# Coctelería "La Cripta"

Buscador de tragos hecho con React + TypeScript. Consume la API pública de
[TheCocktailDB](https://www.thecocktaildb.com/api.php).

Parcial 2 de Interfaces de Usuario.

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
  complementos/          Buscador, BarraSticky, Pie, ConteinerTragos, Trago, TragoDetalle, iconos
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

## Deploy en Vercel

SPA estático, sin backend ni variables de entorno. Vercel autodetecta Vite:
build `npm run build`, carpeta de salida `dist/`. No hace falta `vercel.json`.

1. Subir el repositorio a GitHub.
2. En [vercel.com](https://vercel.com) → **New Project** → importar el repo.
3. **Deploy** (el preset *Vite* se detecta solo).
