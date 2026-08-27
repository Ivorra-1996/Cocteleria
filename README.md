# Coctelería "El Pipex"

Buscador de tragos hecho con React. Consume la API pública de
[TheCocktailDB](https://www.thecocktaildb.com/api.php) y muestra los resultados
como tarjetas con imagen, instrucciones, recipiente, categoría y tipo de bebida.

Parcial 2 de Interfaces de Usuario.

## Stack

- React 17 + Create React App (`react-scripts` 5.0.1 / Webpack 5)
- Bootstrap 5.1.3 (por CDN, en `public/index.html`)
- Testing: Jest + React Testing Library

## Requisitos

- Node.js 18 o superior
- npm

## Puesta en marcha

```bash
npm install     # instalar dependencias
npm start       # servidor de desarrollo en http://localhost:3000
```

## Scripts

| Comando | Qué hace |
|---|---|
| `npm start` | Servidor de desarrollo con recarga en caliente. |
| `npm run build` | Build de producción optimizado en `build/`. |
| `npm test` | Tests en modo watch interactivo. |
| `npx react-scripts test --watchAll=false` | Una sola corrida de tests (CI). |

## Cómo funciona la búsqueda

Todo el estado vive en `src/App.js`. La función `consultarApi` arma la URL
`https://www.thecocktaildb.com/api/json/v1/1/search.php?<clave>=<valor>`:

- **Por nombre** (`?s=`): el campo de texto del formulario.
- **Por primera letra** (`?f=`): los botones A–Z.

La respuesta reemplaza la lista de tragos, que se renderiza mapeando cada
resultado a un componente `<Trago>`.

Componentes en `src/complementos/`:

- `Buscador.jsx` — formulario de búsqueda + botones por letra.
- `ConteinerTragos.jsx` — contenedor flex de las tarjetas.
- `Trago.jsx` — tarjeta de un trago.

## Deploy en Vercel

SPA estático, sin backend ni variables de entorno. Vercel autodetecta Create
React App: build `npm run build`, carpeta de salida `build/`. No hace falta
`vercel.json`.

1. Subir el repositorio a GitHub.
2. En [vercel.com](https://vercel.com) → **New Project** → importar el repo.
3. **Deploy** (la configuración se detecta sola).
