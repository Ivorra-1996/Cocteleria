import type { FormEvent } from 'react';
import type { SearchType } from '../types/cocktail';
import { IconoLupa } from './iconos';

const LETRAS = 'abcdefghijklmnopqrstuvwxyz'.split('');

interface BuscadorProps {
  termino: string;
  onTerminoChange: (valor: string) => void;
  onBuscar: (tipo: SearchType, valor: string) => void;
  onAzar: () => void;
  deshabilitado?: boolean;
  cargandoAzar?: boolean;
}

const Buscador = ({
  termino,
  onTerminoChange,
  onBuscar,
  onAzar,
  deshabilitado = false,
  cargandoAzar = false,
}: BuscadorProps) => {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onBuscar('s', termino);
  };

  const porLetra = (letra: string) => {
    onTerminoChange('');
    onBuscar('f', letra);
  };

  return (
    <div className="buscador">
      <form className="barra-busqueda" onSubmit={onSubmit} role="search">
        <div className="barra-busqueda__campo">
          <IconoLupa className="barra-busqueda__lupa" />
          <input
            type="text"
            placeholder="Invocá un trago por su nombre…"
            aria-label="Buscar un trago por nombre"
            value={termino}
            onChange={(e) => onTerminoChange(e.target.value)}
          />
        </div>
        <button className="btn" type="submit" disabled={deshabilitado}>
          Invocar
        </button>
      </form>

      <button
        type="button"
        className="btn btn--fantasma"
        onClick={onAzar}
        disabled={deshabilitado || cargandoAzar}
      >
        {cargandoAzar ? 'Consultando…' : 'Trago de la casa'}
      </button>

      <div className="chips">
        {LETRAS.map((letra) => (
          <button
            key={letra}
            className="chip"
            type="button"
            onClick={() => porLetra(letra)}
            disabled={deshabilitado}
          >
            {letra}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Buscador;
