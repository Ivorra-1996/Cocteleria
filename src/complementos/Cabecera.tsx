import type { FormEvent } from 'react';
import type { SearchType } from '../types/cocktail';
import { IconoLupa } from './iconos';

interface CabeceraProps {
  /** Vista actual, para marcar el link activo. */
  enBuscar: boolean;
  enFavoritos: boolean;
  /** Muestra el campo de búsqueda compacto (al scrollear en la vista de búsqueda). */
  busquedaVisible: boolean;
  termino: string;
  cantidadFavoritos: number;
  onInicio: () => void;
  onAzar: () => void;
  onMisTragos: () => void;
  onTerminoChange: (valor: string) => void;
  onBuscar: (tipo: SearchType, valor: string) => void;
}

const Cabecera = ({
  enBuscar,
  enFavoritos,
  busquedaVisible,
  termino,
  cantidadFavoritos,
  onInicio,
  onAzar,
  onMisTragos,
  onTerminoChange,
  onBuscar,
}: CabeceraProps) => {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onBuscar('s', termino);
  };

  return (
    <header className="cabecera">
      <div className="cabecera__inner">
        <button type="button" className="cabecera__marca" onClick={onInicio}>
          La Cripta
        </button>

        {busquedaVisible && (
          <form className="cabecera__busqueda" onSubmit={onSubmit} role="search">
            <IconoLupa className="cabecera__lupa" />
            <input
              type="text"
              placeholder="Invocá un trago…"
              aria-label="Buscar un trago por nombre"
              value={termino}
              onChange={(e) => onTerminoChange(e.target.value)}
            />
          </form>
        )}

        <nav className="cabecera__nav" aria-label="Principal">
          <button
            type="button"
            className={`cabecera__link${enBuscar ? ' cabecera__link--activo' : ''}`}
            onClick={onInicio}
          >
            Buscar
          </button>
          <button type="button" className="cabecera__link" onClick={onAzar}>
            Al azar
          </button>
          <button
            type="button"
            className={`cabecera__link${enFavoritos ? ' cabecera__link--activo' : ''}`}
            onClick={onMisTragos}
          >
            Mis tragos{cantidadFavoritos > 0 ? ` (${cantidadFavoritos})` : ''}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Cabecera;
