import { useCallback, useEffect, useRef, useState } from 'react';
import BarraSticky from './complementos/BarraSticky';
import Buscador from './complementos/Buscador';
import ConteinerTragos from './complementos/ConteinerTragos';
import Pie from './complementos/Pie';
import Trago from './complementos/Trago';
import TragoDetalle from './complementos/TragoDetalle';
import { IconoAlerta, IconoCopa, Orla, Tracer } from './complementos/iconos';
import { buscarAlAzar } from './api/cocktails';
import { useDebounce } from './hooks/useDebounce';
import { useTragos } from './hooks/useTragos';
import type { Cocktail } from './types/cocktail';

function SkeletonGrilla() {
  return (
    <ul className="grilla-tragos" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <li className="skeleton-card" key={i}>
          <div className="skeleton-card__img" />
          <div className="skeleton-card__line" />
          <div className="skeleton-card__line" />
        </li>
      ))}
    </ul>
  );
}

function App() {
  const { tragos, cargando, error, haBuscado, buscar, reintentar } = useTragos();
  const [termino, setTermino] = useState('');
  const [detalle, setDetalle] = useState<Cocktail | null>(null);
  const [cargandoAzar, setCargandoAzar] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const centinelaRef = useRef<HTMLDivElement>(null);

  // Búsqueda en vivo (con retardo) al tipear en el campo por nombre.
  const terminoDebounced = useDebounce(termino, 350);
  useEffect(() => {
    const t = terminoDebounced.trim();
    if (t) buscar('s', t);
  }, [terminoDebounced, buscar]);

  // La barra sticky aparece cuando el encabezado sale de pantalla.
  useEffect(() => {
    const el = centinelaRef.current;
    if (!el) {
      setStickyVisible(false);
      return;
    }
    const obs = new IntersectionObserver(([entrada]) =>
      setStickyVisible(!entrada.isIntersecting),
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [detalle]);

  const tragoAlAzar = useCallback(async () => {
    setCargandoAzar(true);
    try {
      const t = await buscarAlAzar();
      if (t) setDetalle(t);
    } catch {
      /* el botón vuelve a habilitarse; el usuario puede reintentar */
    } finally {
      setCargandoAzar(false);
    }
  }, []);

  function contenido() {
    if (cargando) return <SkeletonGrilla />;

    if (error) {
      return (
        <div className="estado estado--error" role="alert">
          <IconoAlerta className="estado__icono" />
          <p className="estado__titulo">El ritual falló</p>
          <p>{error}</p>
          <button className="btn" type="button" onClick={reintentar}>
            Reintentar
          </button>
        </div>
      );
    }

    if (tragos.length === 0) {
      return (
        <div className="estado">
          <IconoCopa className="estado__icono" />
          <p className="estado__titulo">
            {haBuscado ? 'Ni las sombras lo conocen' : 'Abrí el grimorio'}
          </p>
          <p>
            {haBuscado
              ? 'Probá con «negroni» o «margarita»… o elegí otra letra.'
              : 'Buscá un trago por su nombre o elegí una inicial del abecedario.'}
          </p>
        </div>
      );
    }

    return (
      <>
        <p className="conteo">
          {tragos.length} {tragos.length === 1 ? 'trago' : 'tragos'}
        </p>
        <ConteinerTragos>
          {tragos.map((trago) => (
            <Trago key={trago.idDrink} trago={trago} onAbrir={setDetalle} />
          ))}
        </ConteinerTragos>
      </>
    );
  }

  return (
    <div className="contenedor">
      {/* Forma del arco ojival: recorta el arte de las tarjetas y los skeletons. */}
      <svg width="0" height="0" aria-hidden focusable={false} style={{ position: 'absolute' }}>
        <defs>
          <clipPath id="arco-trago" clipPathUnits="objectBoundingBox">
            <path d="M0,1 L0,0.3 C0,0.11 0.2,0 0.5,0 C0.8,0 1,0.11 1,0.3 L1,1 Z" />
          </clipPath>
        </defs>
      </svg>

      {detalle ? (
        <TragoDetalle trago={detalle} onVolver={() => setDetalle(null)} />
      ) : (
        <>
          <BarraSticky
            visible={stickyVisible}
            termino={termino}
            onTerminoChange={setTermino}
            onBuscar={buscar}
            deshabilitado={cargando}
          />

          <header className="encabezado">
            <Tracer className="encabezado__tracer" />
            <div className="encabezado__inner">
              <p className="encabezado__eyebrow">Coctelería</p>
              <h1 className="encabezado__wordmark">La Cripta</h1>
              <p className="encabezado__tagline">Encontrá tu elixir de medianoche</p>
              <div className="orla">
                <Orla />
              </div>
            </div>
          </header>
          <div ref={centinelaRef} aria-hidden="true" />

          <Buscador
            termino={termino}
            onTerminoChange={setTermino}
            onBuscar={buscar}
            onAzar={tragoAlAzar}
            deshabilitado={cargando}
            cargandoAzar={cargandoAzar}
          />

          <main className="zona-resultados" aria-live="polite" aria-busy={cargando}>
            {contenido()}
          </main>
        </>
      )}

      <Pie />
    </div>
  );
}

export default App;
