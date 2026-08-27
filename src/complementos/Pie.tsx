import { Orla } from './iconos';

interface PieProps {
  onInicio: () => void;
  onAzar: () => void;
  onMisTragos: () => void;
}

const Pie = ({ onInicio, onAzar, onMisTragos }: PieProps) => (
  <footer className="pie">
    <div className="orla">
      <Orla />
    </div>

    <nav className="pie__nav" aria-label="Pie de página">
      <button type="button" onClick={onInicio}>
        Buscar
      </button>
      <button type="button" onClick={onAzar}>
        Al azar
      </button>
      <button type="button" onClick={onMisTragos}>
        Mis tragos
      </button>
    </nav>

    <p className="pie__texto">
      Datos de{' '}
      <a href="https://www.thecocktaildb.com" target="_blank" rel="noreferrer">
        TheCocktailDB
      </a>
      {' · Parcial 2 — Interfaces de Usuario · '}
      <a
        href="https://github.com/Ivorra-1996/parcial-2-Interfaces"
        target="_blank"
        rel="noreferrer"
      >
        código
      </a>
    </p>
  </footer>
);

export default Pie;
