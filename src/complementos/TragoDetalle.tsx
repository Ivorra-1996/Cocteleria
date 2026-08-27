import { useEffect } from 'react';
import type { Cocktail } from '../types/cocktail';
import { ingredientesDe } from '../types/cocktail';
import { ArcoLinea, Filigrana, Fleur, IconoChevron, IconoCopa, Orla } from './iconos';

interface TragoDetalleProps {
  trago: Cocktail;
  onVolver: () => void;
}

const TragoDetalle = ({ trago, onVolver }: TragoDetalleProps) => {
  const { strDrink, strAlcoholic, strCategory, strDrinkThumb, strInstructions, strGlass } = trago;
  const meta = [strGlass, strCategory, strAlcoholic].filter(Boolean) as string[];
  const ingredientes = ingredientesDe(trago);

  useEffect(() => {
    window.scrollTo(0, 0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onVolver();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onVolver]);

  return (
    <article className="detalle">
      <button type="button" className="detalle__volver" onClick={onVolver}>
        <IconoChevron />
        Volver a la carta
      </button>

      <div className="detalle__hero">
        <Filigrana className="filis filis--tl" />
        <Filigrana className="filis filis--tr" />
        <Filigrana className="filis filis--bl" />
        <Filigrana className="filis filis--br" />
        <div className="detalle__arte">
          {strDrinkThumb ? (
            <img className="detalle__img" src={strDrinkThumb} alt={strDrink} />
          ) : (
            <IconoCopa className="detalle__sinimg" />
          )}
          <ArcoLinea className="detalle__arco" />
        </div>
      </div>

      <header className="detalle__cabecera">
        <h1 className="detalle__titulo">{strDrink}</h1>
        <div className="orla">
          <Orla />
        </div>
        {meta.length > 0 && (
          <ul className="detalle__meta">
            {meta.map((dato) => (
              <li key={dato}>{dato}</li>
            ))}
          </ul>
        )}
      </header>

      <div className="detalle__grid">
        {ingredientes.length > 0 && (
          <section className="detalle__seccion">
            <h2>Ingredientes</h2>
            <ul className="detalle__ingredientes">
              {ingredientes.map((ing) => (
                <li key={ing.nombre}>
                  <Fleur className="detalle__fleur" />
                  <span>{ing.medida ? `${ing.nombre} — ${ing.medida}` : ing.nombre}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {strInstructions && (
          <section className="detalle__seccion">
            <h2>Preparación</h2>
            <p className="detalle__preparacion capitular">{strInstructions}</p>
          </section>
        )}
      </div>
    </article>
  );
};

export default TragoDetalle;
