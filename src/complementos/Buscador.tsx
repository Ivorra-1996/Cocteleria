import type { FormEvent } from 'react';
import type { SearchType } from '../types/cocktail';
import { IconoLupa } from './iconos';

const LETRAS = 'abcdefghijklmnopqrstuvwxyz'.split('');

interface BuscadorProps {
  termino: string;
  onTerminoChange: (valor: string) => void;
  onBuscar: (tipo: SearchType, valor: string) => void;
  deshabilitado?: boolean;
}

const Buscador = ({ termino, onTerminoChange, onBuscar, deshabilitado = false }: BuscadorProps) => {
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
