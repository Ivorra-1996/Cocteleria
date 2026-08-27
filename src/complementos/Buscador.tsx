import type { FormEvent } from 'react';
import type { SearchType } from '../types/cocktail';
import '../styles/botones.css';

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

  return (
    <>
      <div className="d-flex flex-wrap">
        <form className="mx-auto d-block" onSubmit={onSubmit}>
          <input
            type="text"
            placeholder="Buscar..."
            aria-label="Buscar trago por nombre"
            value={termino}
            onChange={(e) => onTerminoChange(e.target.value)}
            required
          />
          <button className="btn btn-warning" type="submit" disabled={deshabilitado}>
            Buscar
          </button>
        </form>
      </div>

      <br />

      <div className="text-center">
        {LETRAS.map((letra) => (
          <button
            key={letra}
            className="btn btn-warning"
            type="button"
            onClick={() => onBuscar('f', letra)}
            disabled={deshabilitado}
          >
            {letra}
          </button>
        ))}
      </div>
    </>
  );
};

export default Buscador;
