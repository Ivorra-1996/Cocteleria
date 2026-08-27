# Coctelería "La Cripta"

Buscador de tragos hecho con React + TypeScript. Consume la API pública de
[TheCocktailDB](https://www.thecocktaildb.com/api.php) y muestra los resultados
como tarjetas con imagen, instrucciones, recipiente, categoría y tipo de bebida.

Parcial 2 de Interfaces de Usuario.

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
  App.tsx                arma la pantalla y conecta el hook con los componentes
  types/cocktail.ts      tipos de la API (Cocktail, SearchType, ...)
  api/cocktails.ts       buscarTragos(): única función que habla con la API
  hooks/useTragos.ts     estado de la búsqueda: tragos, cargando, error, reintentar
  complementos/          Buscador, ConteinerTragos, Trago, iconos (presentacionales)
  styles/                theme.css (tokens + base), tragos.css (grilla/tarjeta), body.css (fondo cripta)
```

## Cómo funciona la búsqueda

`api/cocktails.ts` arma la URL
`https://www.thecocktaildb.com/api/json/v1/1/search.php?<clave>=<valor>`:

- **Por nombre** (`?s=`): el campo de texto del formulario.
- **Por primera letra** (`?f=`): los botones A–Z.

`useTragos` llama a esa función, guarda la lista (o `[]`), y expone `cargando`,
`error` y `reintentar`. Según eso `App` muestra: skeletons mientras carga, un
estado de error con botón *Reintentar*, un estado vacío (inicial o "sin
resultados"), o la grilla de `<Trago>` dentro de `<ConteinerTragos>`.

Cada tarjeta es un botón: al clickearla `App` muestra `<TragoDetalle>` a pantalla
completa (imagen grande, ingredientes con sus medidas y preparación), con
"Volver a la carta". No hay router: es un cambio de vista en el estado de `App`.

## Deploy en Vercel

SPA estático, sin backend ni variables de entorno. Vercel autodetecta Vite:
build `npm run build`, carpeta de salida `dist/`. No hace falta `vercel.json`.

1. Subir el repositorio a GitHub.
2. En [vercel.com](https://vercel.com) → **New Project** → importar el repo.
3. **Deploy** (el preset *Vite* se detecta solo).
