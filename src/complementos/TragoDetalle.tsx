import { useEffect, useRef } from 'react';
import type { Cocktail } from '../types/cocktail';
import { ingredientesDe, instruccionesDe, tagsDe } from '../types/cocktail';
import {
  ArcoLinea,
  Filigrana,
  Fleur,
  IconoChevron,
  IconoCopa,
  IconoCorazon,
  Orla,
} from './iconos';

interface TragoDetalleProps {
  trago: Cocktail;
  onVolver: () => void;
  onIngrediente: (nombre: string) => void;
  esFavorito: boolean;
  onToggleFavorito: () => void;
}

const TragoDetalle = ({
  trago,
  onVolver,
  onIngrediente,
  esFavorito,
  onToggleFavorito,
}: TragoDetalleProps) => {
  const volverRef = useRef<HTMLButtonElement>(null);

  const { strDrink, strAlcoholic, strCategory, strDrinkThumb, strGlass, strIBA, strVideo } = trago;
  const meta = [strGlass, strCategory, strAlcoholic].filter(Boolean) as string[];
  const ingredientes = ingredientesDe(trago);
  const preparacion = instruccionesDe(trago);
  const credito = trago.strImageAttribution?.trim();

  const iba = strIBA?.toLowerCase() ?? '';
  const tags = tagsDe(trago).filter(
    (t) => t.toLowerCase() !== 'iba' && !iba.includes(t.toLowerCase()),
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    volverRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onVolver();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onVolver]);

  return (
    <article className="detalle">
      <div className="detalle__top">
        <button ref={volverRef} type="button" className="detalle__volver" onClick={onVolver}>
          <IconoChevron />
          Volver a la carta
        </button>
        <button
          type="button"
          className={`detalle__fav${esFavorito ? ' detalle__fav--activo' : ''}`}
          onClick={onToggleFavorito}
          aria-pressed={esFavorito}
        >
          <IconoCorazon fill={esFavorito ? 'currentColor' : 'none'} />
          {esFavorito ? 'Guardado' : 'Guardar'}
        </button>
      </div>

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

      {credito && (
        <p className="detalle__credito">
          Foto:{' '}
          {trago.strImageSource ? (
            <a href={trago.strImageSource} target="_blank" rel="noreferrer">
              {credito}
            </a>
          ) : (
            credito
          )}
        </p>
      )}

      <header className="detalle__cabecera">
        <h1 className="detalle__titulo">{strDrink}</h1>
        <div className="orla">
          <Orla />
        </div>
        {(meta.length > 0 || strIBA) && (
          <ul className="detalle__meta">
            {strIBA && <li className="detalle__meta--iba">IBA · {strIBA}</li>}
            {meta.map((dato) => (
              <li key={dato}>{dato}</li>
            ))}
          </ul>
        )}
        {tags.length > 0 && <p className="detalle__tags">{tags.join(' · ')}</p>}
      </header>

      <div className="detalle__grid">
        {ingredientes.length > 0 && (
          <section className="detalle__seccion">
            <h2>Ingredientes</h2>
            <ul className="detalle__ingredientes">
              {ingredientes.map((ing) => (
                <li key={ing.nombre}>
                  <Fleur className="detalle__fleur" />
                  <span>
                    <button
                      type="button"
                      className="detalle__ing"
                      onClick={() => onIngrediente(ing.nombre)}
                    >
                      {ing.nombre}
                    </button>
                    {ing.medida ? ` — ${ing.medida}` : ''}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {preparacion && (
          <section className="detalle__seccion">
            <h2>Preparación</h2>
            <p className="detalle__preparacion capitular">{preparacion}</p>
            {strVideo && (
              <a className="detalle__video" href={strVideo} target="_blank" rel="noreferrer">
                Ver en video ↗
              </a>
            )}
          </section>
        )}
      </div>
    </article>
  );
};

export default TragoDetalle;
