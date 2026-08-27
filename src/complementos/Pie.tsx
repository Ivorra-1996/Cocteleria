import { Orla } from './iconos';

const Pie = () => (
  <footer className="pie">
    <div className="orla">
      <Orla />
    </div>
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
