import { useEffect, useId, useRef } from 'react';
import type { Cocktail } from '../types/cocktail';
import { ingredientesDe } from '../types/cocktail';
import { ArcoLinea, IconoCopa, IconoEquis } from './iconos';

interface TragoDetalleProps {
  trago: Cocktail;
  onCerrar: () => void;
}

const TragoDetalle = ({ trago, onCerrar }: TragoDetalleProps) => {
  const tituloId = useId();
  const cerrarRef = useRef<HTMLButtonElement>(null);

  const { strDrink, strAlcoholic, strCategory, strDrinkThumb, strInstructions, strGlass } = trago;
  const meta = [strGlass, strCategory, strAlcoholic].filter(Boolean) as string[];
  const ingredientes = ingredientesDe(trago);

  // Escape para cerrar + bloqueo de scroll del fondo + foco inicial.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar();
    };
    window.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    cerrarRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onCerrar]);

  return (
    <div className="overlay" onClick={onCerrar}>
      <div
        className="detalle"
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={cerrarRef}
          type="button"
          className="detalle__cerrar"
          onClick={onCerrar}
          aria-label="Cerrar"
        >
          <IconoEquis />
        </button>

        <div className="detalle__arte">
          {strDrinkThumb ? (
            <img className="detalle__img" src={strDrinkThumb} alt={strDrink} />
          ) : (
            <IconoCopa className="detalle__sinimg" />
          )}
          <ArcoLinea className="detalle__arco" />
        </div>

        <div className="detalle__cuerpo">
          <h2 id={tituloId} className="detalle__titulo">
            {strDrink}
          </h2>

          {meta.length > 0 && (
            <ul className="trago-card__meta">
              {meta.map((dato) => (
                <li key={dato}>{dato}</li>
              ))}
            </ul>
          )}

          {ingredientes.length > 0 && (
            <section className="detalle__seccion">
              <h3>Ingredientes</h3>
              <ul className="detalle__ingredientes">
                {ingredientes.map((ing) => (
                  <li key={ing.nombre}>
                    <span className="detalle__medida">{ing.medida}</span>
                    <span>{ing.nombre}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {strInstructions && (
            <section className="detalle__seccion">
              <h3>Preparación</h3>
              <p className="detalle__preparacion">{strInstructions}</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default TragoDetalle;
