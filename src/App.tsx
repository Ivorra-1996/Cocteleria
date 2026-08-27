import { useState } from 'react';
import Buscador from './complementos/Buscador';
import ConteinerTragos from './complementos/ConteinerTragos';
import Trago from './complementos/Trago';
import { useTragos } from './hooks/useTragos';

function App() {
  const { tragos, cargando, error, buscar } = useTragos();
  const [termino, setTermino] = useState('');

  return (
    <>
      <header className="text-center text-light">
        <h2>Coctelería</h2>
        <h1>El Pipex</h1>
        <h2>Buscar tragos por nombre</h2>
      </header>

      <Buscador
        termino={termino}
        onTerminoChange={setTermino}
        onBuscar={buscar}
        deshabilitado={cargando}
      />

      <br />

      {cargando && <p className="text-center text-light">Cargando tragos…</p>}
      {error && !cargando && <p className="text-center text-warning">{error}</p>}

      <ConteinerTragos>
        {tragos.map((trago) => (
          <Trago key={trago.idDrink} trago={trago} />
        ))}
      </ConteinerTragos>
    </>
  );
}

export default App;
