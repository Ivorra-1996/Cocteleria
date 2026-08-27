# Design System — La Cripta (Coctelería)

> Fuente de verdad para la UI. Dirección **cripta / gótico**: casi negro, luz de
> vela ámbar, blackletter y arcos ojivales. Aplicada tanto en la app real
> (`src/`) como en el canvas de diseño (`design-canvas/`).

## Producto

Catálogo de tragos con búsqueda (TheCocktailDB). Patrón: **directorio / búsqueda
primero**. La barra de búsqueda es la acción principal; los botones A–Z son
filtros rápidos. Público general, contexto de ocio (bar de noche).

## Estilo

Oscuro, atmosférico, litúrgico. Fondo casi negro con viñeta y una capa de grano
SVG; luz de vela (glow ámbar) en la parte superior. Sin decoración de más:
jerarquía por tamaño, peso y espacio, más un ornamento estructural repetido
(arco ojival, cuadrifolio).

- **Radios**: `2px` en todo (el gótico es angular), `999px` sólo en las pills de meta.
- **Sombras**: una sola escala. Reposo `0 1px 2px rgba(0,0,0,.4)`, elevada `0 14px 34px rgba(0,0,0,.5)`.
- **Movimiento**: 160–200ms, `ease-out`, sólo `transform`/`opacity`/`filter`.
  Respetar `prefers-reduced-motion`.
- **Ornamento** (SVG inline, en `src/complementos/iconos.tsx`):
  - `ArcoLinea` — contorno dorado del arco sobre el arte de cada tarjeta.
  - `Orla` — filete con dos trefoiles y un cuadrifolio central (bajo el encabezado).
  - `Tracer` — tracería de ventana ojival, tenue, detrás del wordmark.
  - Recorte `--arco` (`clip-path` polígono) en el arte de tarjetas y skeletons.
  - Filigranas de esquina (`.filis`): sólo en el detalle del canvas, no en la app.

## Tokens de color (`src/styles/theme.css`)

```css
--bg:            #0b0a0f;   /* tinta — fondo base */
--surface:       #121019;   /* cripta — tarjeta */
--surface-2:     #1b1723;   /* nicho — elevado / hover */
--border:        rgba(236,231,221,.10);
--text:          #ece7dd;   /* hueso  (~13:1 sobre surface) */
--text-muted:    #9a9186;   /* ceniza (~5:1 sobre surface) */
--primary:       #d9a441;   /* oro — CTA, foco, ornamento, activo */
--primary-hover: #f0bf6a;
--on-primary:    #0b0a0f;   /* texto sobre oro */
--accent:        #6366f1;   /* índigo — reservado, casi sin uso */
--danger:        #b1382f;   /* sangre — sólo estado de error (+ ícono) */
--focus-ring:    #f0bf6a;
```

Reglas: nunca hex crudo en componentes, siempre `var(--token)`. El único hex
suelto vive en `body.css` (grano SVG) y en el glow del wordmark. Color funcional
(error) siempre con ícono además del color.

## Tipografía

Tres familias (Google Fonts, `preconnect` + `display=swap` en `index.html`):

```
--font-wordmark: 'UnifrakturCook', 'Cinzel', Georgia, serif;  /* sólo el logo "La Cripta" */
--font-display:  'Cinzel', Georgia, serif;                    /* h1-h3, labels, botones, chips */
--font-sans:     'EB Garamond', Georgia, serif;               /* cuerpo, instrucciones, input */
```

Escala: `10 · 12 · 14 · 17 · 21 · 22 · clamp(3rem…5.5rem)` para el wordmark.
Cuerpo 17px, `line-height` 1.6. Labels/botones/chips en Cinzel VERSALES con
`letter-spacing` 0.06–0.34em. La exportación PNG/PDF del canvas usa la
fallback (Georgia) — headings con ~10% de aire.

## Voz / copy

Temática de cripta, sin caer en lo choto:

- Buscar → **«Invocar»**; placeholder «Invocá un trago por su nombre…».
- Error → **«El ritual falló»** + el mensaje real de la API + «Reintentar».
- Vacío inicial → **«Abrí el grimorio»**.
- Sin resultados → **«Ni las sombras lo conocen»**.

## Espaciado y layout

- Escala 4/8: `4 · 8 · 12 · 16 · 24 · 32 · 48`.
- Contenedor centrado `max-width: 1200px`, gutter 16px (24px ≥768px).
- Grilla de resultados: `repeat(auto-fill, minmax(280px, 1fr))`, `gap: 24px`.
- Breakpoints de prueba: 375 / 768 / 1024 / 1440. Sin scroll horizontal.

## Componentes

- **Barra de búsqueda**: input + botón «Invocar» agrupados, lupa SVG dentro del
  input. Botón = único CTA (gradiente oro).
- **Chips A–Z**: fila que envuelve, cada chip ≥ 44×44px, radio 2px, Cinzel
  versales. Hover → borde y texto oro. No son «submit».
- **Tarjeta de trago**: `.trago-card__arte` con `clip-path: var(--arco)` sobre la
  foto (`object-fit: cover`) o, sin foto, un `IconoCopa` de fallback; `ArcoLinea`
  dorada encima. Título Cinzel, meta como pills, instrucciones `line-clamp: 3`.
  Hover = borde oro + `translateY(-4px)`.
- **Estados**: skeleton con arco y shimmer; vacío/error centrados con ícono SVG,
  título Cinzel y copy temático. `<main aria-live="polite">`.

## Accesibilidad (no negociable)

- Contraste texto ≥ 4.5:1 (hueso/ceniza sobre cripta, verificado).
- Foco visible 3px `--focus-ring` en todo lo interactivo.
- Targets táctiles ≥ 44×44px.
- `alt` real en imágenes (nombre del trago); jerarquía de headings sin saltos.
- Ornamento siempre `aria-hidden`; nunca aporta información.
- `prefers-reduced-motion`: apaga transiciones y el shimmer.

## Anti-patrones a evitar

- Framework CSS (Bootstrap) — se quitó; todo es CSS propio con tokens.
- Emojis como íconos → SVG inline.
- Hover como único medio de interacción.
- Imágenes sin dimensión → layout shift (usar `width`/`height` + `aspect-ratio`).
- Spinner a pantalla completa → usar skeleton.
- Sobrecargar de ornamento: un motivo (arco/cuadrifolio) repetido, no filigrana en cada borde.
