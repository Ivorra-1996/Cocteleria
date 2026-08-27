import type { Cocktail } from '../types/cocktail';
import { ArcoLinea, IconoCopa } from './iconos';

interface TragoProps {
  trago: Cocktail;
  onAbrir: (trago: Cocktail) => void;
}

const Trago = ({ trago, onAbrir }: TragoProps) => {
  const { strDrink, strAlcoholic, strCategory, strDrinkThumb, strInstructions, strGlass } = trago;

  const meta = [strGlass, strCategory, strAlcoholic].filter(Boolean) as string[];

  return (
    <li>
      <button type="button" className="trago-card" onClick={() => onAbrir(trago)}>
        <div className="trago-card__arte">
          {strDrinkThumb ? (
            <img
              className="trago-card__img"
              src={strDrinkThumb}
              alt={strDrink}
              loading="lazy"
              width={400}
              height={300}
            />
          ) : (
            <IconoCopa className="trago-card__sinimg" />
          )}
          <ArcoLinea className="trago-card__arco" />
        </div>

        <div className="trago-card__body">
          <h2 className="trago-card__title">{strDrink}</h2>

          {meta.length > 0 && (
            <ul className="trago-card__meta">
              {meta.map((dato) => (
                <li key={dato}>{dato}</li>
              ))}
            </ul>
          )}

          {strInstructions && (
            <p className="trago-card__instrucciones">{strInstructions}</p>
          )}
        </div>
      </button>
    </li>
  );
};

export default Trago;
