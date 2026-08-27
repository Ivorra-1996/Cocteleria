import type { FormEvent } from 'react';
import type { SearchType } from '../types/cocktail';
import { IconoLupa } from './iconos';

interface BarraStickyProps {
  visible: boolean;
  termino: string;
  onTerminoChange: (valor: string) => void;
  onBuscar: (tipo: SearchType, valor: string) => void;
  deshabilitado?: boolean;
}

const BarraSticky = ({
  visible,
  termino,
  onTerminoChange,
  onBuscar,
  deshabilitado = false,
}: BarraStickyProps) => {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onBuscar('s', termino);
  };

  return (
    <div className={`barra-sticky${visible ? ' barra-sticky--visible' : ''}`} aria-hidden={!visible}>
      <div className="barra-sticky__inner">
        <span className="barra-sticky__marca">La Cripta</span>
        <form className="barra-sticky__campo" onSubmit={onSubmit} role="search">
          <IconoLupa className="barra-sticky__lupa" />
          <input
            type="text"
            placeholder="Invocá un trago…"
            aria-label="Buscar un trago por nombre"
            value={termino}
            onChange={(e) => onTerminoChange(e.target.value)}
            disabled={deshabilitado}
            tabIndex={visible ? 0 : -1}
          />
        </form>
      </div>
    </div>
  );
};

export default BarraSticky;
