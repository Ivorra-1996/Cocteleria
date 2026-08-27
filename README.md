# Coctelería "El Pipex"

Buscador de tragos hecho con React + TypeScript. Consume la API pública de
[TheCocktailDB](https://www.thecocktaildb.com/api.php) y muestra los resultados
como tarjetas con imagen, instrucciones, recipiente, categoría y tipo de bebida.

Parcial 2 de Interfaces de Usuario.

## Stack

- React 18 + TypeScript
- [Vite](https://vite.dev/) como bundler y dev server
- Bootstrap 5.1.3 (por CDN, en `index.html`)
- [Vitest](https://vitest.dev/) + React Testing Library
- ESLint (config plana, `typescript-eslint`)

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
public/img/bar1.jpg      imagen de fondo (referida desde src/styles/body.css)
src/
  main.tsx               monta <App> en #root
  App.tsx                arma la pantalla y conecta el hook con los componentes
  types/cocktail.ts      tipos de la API (Cocktail, SearchType, ...)
  api/cocktails.ts       buscarTragos(): única función que habla con la API
  hooks/useTragos.ts     estado de la búsqueda: tragos + cargando + error
  complementos/          Buscador, ConteinerTragos, Trago (presentacionales)
  styles/                CSS por componente + body.css (fondo)
```

## Cómo funciona la búsqueda

`api/cocktails.ts` arma la URL
`https://www.thecocktaildb.com/api/json/v1/1/search.php?<clave>=<valor>`:

- **Por nombre** (`?s=`): el campo de texto del formulario.
- **Por primera letra** (`?f=`): los botones A–Z.

`useTragos` llama a esa función, guarda la lista (o `[]`), y expone `cargando` y
`error` para que `App` muestre el estado. Cada resultado se renderiza como un
componente `<Trago>` dentro de `<ConteinerTragos>`.

## Deploy en Vercel

SPA estático, sin backend ni variables de entorno. Vercel autodetecta Vite:
build `npm run build`, carpeta de salida `dist/`. No hace falta `vercel.json`.

1. Subir el repositorio a GitHub.
2. En [vercel.com](https://vercel.com) → **New Project** → importar el repo.
3. **Deploy** (el preset *Vite* se detecta solo).
