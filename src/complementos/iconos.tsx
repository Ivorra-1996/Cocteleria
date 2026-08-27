import type { SVGProps } from 'react';

/** Íconos SVG inline (trazo 1.75, estilo Lucide). Decorativos: aria-hidden. */

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
};

export const IconoLupa = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

export const IconoCopa = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}>
    <path d="M5 4h14l-6 8v6" />
    <path d="M8 19h10" />
    <path d="M5 4l7 8" />
  </svg>
);

export const IconoAlerta = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}>
    <path d="M12 3 2 20h20L12 3Z" />
    <path d="M12 10v5" />
    <path d="M12 18h.01" />
  </svg>
);

export const IconoChevron = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}>
    <path d="M15 6l-6 6 6 6" />
  </svg>
);

/** Corazón. Pasar `fill="currentColor"` cuando está marcado como favorito. */
export const IconoCorazon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}>
    <path d="M12 20.3l-1.45-1.32C5.4 14.24 2 11.16 2 7.5 2 4.42 4.42 2 7.5 2c1.74 0 3.41.81 4.5 2.09C13.09 2.81 14.76 2 16.5 2 19.58 2 22 4.42 22 7.5c0 3.66-3.4 6.74-8.55 11.49L12 20.3z" />
  </svg>
);

/* ---------- Ornamento gótico ---------- */

/**
 * Contorno de arco ojival para el arte de las tarjetas (color por `color`).
 * Misma forma que el `<clipPath id="arco-trago">` de App.tsx pero SIN cerrar,
 * para no dibujar el borde inferior.
 */
export const ArcoLinea = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 1 1" preserveAspectRatio="none" fill="none" aria-hidden focusable={false} {...props}>
    <path
      d="M0,1 L0,0.3 C0,0.11 0.2,0 0.5,0 C0.8,0 1,0.11 1,0.3 L1,1"
      stroke="currentColor"
      strokeWidth={1}
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

/** Filete ornamental: dos líneas, dos trefoiles y un cuadrifolio central. */
export const Orla = (props: SVGProps<SVGSVGElement>) => (
  <svg width="300" height="22" viewBox="0 0 300 22" fill="none" aria-hidden focusable={false} {...props}>
    <path d="M6 11H114" stroke="currentColor" />
    <path d="M186 11H294" stroke="currentColor" />
    <circle cx="126" cy="11" r="3" stroke="currentColor" />
    <circle cx="174" cy="11" r="3" stroke="currentColor" />
    <path
      d="M150 1.5c1.8 3.4 4.6 6.2 8 8-3.4 1.8-6.2 4.6-8 8-1.8-3.4-4.6-6.2-8-8 3.4-1.8 6.2-4.6 8-8z"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="currentColor"
    />
  </svg>
);

/** Tracería de ventana ojival (fondo tenue del encabezado). */
export const Tracer = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 230 252" fill="none" stroke="currentColor" strokeWidth={1.1} aria-hidden focusable={false} {...props}>
    <path d="M12 250 V76 A103 103 0 0 1 218 76 V250" />
    <path d="M115 250 V102" />
    <path d="M32 160 V102 A55 55 0 0 1 115 102" />
    <path d="M198 160 V102 A55 55 0 0 1 115 102" />
    <circle cx="115" cy="64" r="19" />
    <path d="M115 45c7 12 7 26 0 38c-7-12-7-26 0-38z" />
    <path d="M96 64c12-7 26-7 38 0c-12 7-26 7-38 0z" />
  </svg>
);

/** Filigrana de esquina (se espeja con CSS para las otras tres). */
export const Filigrana = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 42 42" fill="none" aria-hidden focusable={false} {...props}>
    <path
      d="M2 15V2h13M2 2c9 1 12 5 13 13M9 2c0 7-3 9-7 9"
      stroke="currentColor"
      strokeWidth={1}
    />
  </svg>
);

/** Viñeta de flor de cuatro puntas (bullet de la lista de ingredientes). */
export const Fleur = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden focusable={false} {...props}>
    <path d="M6 0l1.5 4.5L12 6l-4.5 1.5L6 12 4.5 7.5 0 6l4.5-1.5z" />
  </svg>
);
