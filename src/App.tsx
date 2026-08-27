import { useCallback, useEffect, useRef, useState } from 'react';
import Buscador from './complementos/Buscador';
import Cabecera from './complementos/Cabecera';
import ConteinerTragos from './complementos/ConteinerTragos';
import Pie from './complementos/Pie';
import Trago from './complementos/Trago';
import TragoDetalle from './complementos/TragoDetalle';
import { IconoAlerta, IconoCopa, Orla, Tracer } from './complementos/iconos';
import { buscarAlAzar, buscarPorId } from './api/cocktails';
import { useDebounce } from './hooks/useDebounce';
import { useFavoritos } from './hooks/useFavoritos';
import { useTragos } from './hooks/useTragos';
import type { Cocktail } from './types/cocktail';

type Vista = 'buscar' | 'favoritos';

interface EstadoURL {
  q: string;
  letra: string;
  ing: string;
  tragoId: string | null;
  fav: boolean;
}

function leerURL(): EstadoURL {
  const p = new URLSearchParams(location.search);
  const m = /^#trago\/(\d+)/.exec(location.hash);
  return {
    q: p.get('q') ?? '',
    letra: p.get('letra') ?? '',
    ing: p.get('ing') ?? '',
    tragoId: m ? m[1] : null,
    fav: location.hash === '#favoritos',
  };
}

function escribirURL(e: Partial<EstadoURL>, reemplazar = false) {
  const s = { ...leerURL(), ...e };
  const p = new URLSearchParams();
  if (s.q) p.set('q', s.q);
  else if (s.letra) p.set('letra', s.letra);
  else if (s.ing) p.set('ing', s.ing);
  let hash = '';
  if (s.tragoId) hash = `#trago/${s.tragoId}`;
  else if (s.fav) hash = '#favoritos';
  const url = `${location.pathname}${p.toString() ? `?${p}` : ''}${hash}`;
  history[reemplazar ? 'replaceState' : 'pushState'](null, '', url);
}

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
  const { tragos, cargando, error, haBuscado, buscar, buscarPorIngrediente, reintentar } =
    useTragos();
  const { favoritos, esFavorito, alternar } = useFavoritos();
  const [termino, setTermino] = useState('');
  const [detalle, setDetalle] = useState<Cocktail | null>(null);
  const [vista, setVista] = useState<Vista>('buscar');
  const [busquedaEnCabecera, setBusquedaEnCabecera] = useState(false);
  const centinelaRef = useRef<HTMLDivElement>(null);
  const azarEnCurso = useRef(false);

  // ---- Deep-link: la URL refleja búsqueda + trago abierto ----
  const aplicarURL = useCallback(async () => {
    const { q, letra, ing, tragoId, fav } = leerURL();
    setVista(fav ? 'favoritos' : 'buscar');
    if (q) {
      setTermino(q);
      void buscar('s', q);
    } else if (letra) {
      void buscar('f', letra);
    } else if (ing) {
      void buscarPorIngrediente(ing);
    }
    setDetalle(tragoId ? await buscarPorId(tragoId).catch(() => null) : null);
  }, [buscar, buscarPorIngrediente]);

  useEffect(() => {
    void aplicarURL();
    const onPop = () => void aplicarURL();
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [aplicarURL]);

  // ---- Búsqueda en vivo (con retardo) ----
  const terminoDebounced = useDebounce(termino, 350);
  useEffect(() => {
    const t = terminoDebounced.trim();
    if (!t) return;
    void buscar('s', t);
    escribirURL({ q: t, letra: '', ing: '' }, true);
  }, [terminoDebounced, buscar]);

  // ---- El buscador compacto aparece en la cabecera al scrollear ----
  useEffect(() => {
    const el = centinelaRef.current;
    if (!el) {
      setBusquedaEnCabecera(false);
      return;
    }
    const obs = new IntersectionObserver(([e]) => setBusquedaEnCabecera(!e.isIntersecting));
    obs.observe(el);
    return () => obs.disconnect();
  }, [detalle, vista]);

  const abrirDetalle = useCallback(async (trago: Cocktail) => {
    // Los resultados de filter.php vienen "lite" (sin instrucciones): hidratamos por id.
    const esLite = (trago as { strInstructions?: unknown }).strInstructions === undefined;
    const completo = esLite ? await buscarPorId(trago.idDrink).catch(() => trago) : trago;
    if (!completo) return;
    setDetalle(completo);
    escribirURL({ tragoId: completo.idDrink });
  }, []);

  const cerrarDetalle = useCallback(() => {
    setDetalle(null);
    escribirURL({ tragoId: undefined }, true);
  }, []);

  const onBuscar = useCallback(
    (tipo: 's' | 'f', valor: string) => {
      void buscar(tipo, valor);
      escribirURL(tipo === 's' ? { q: valor, letra: '', ing: '' } : { letra: valor, q: '', ing: '' });
    },
    [buscar],
  );

  const irAInicio = useCallback(() => {
    setVista('buscar');
    setDetalle(null);
    setTermino('');
    escribirURL({ q: '', letra: '', ing: '', tragoId: undefined, fav: false });
  }, []);

  const irAFavoritos = useCallback(() => {
    setDetalle(null);
    setVista('favoritos');
    escribirURL({ fav: true, q: '', letra: '', ing: '', tragoId: undefined });
  }, []);

  const tragoAlAzar = useCallback(async () => {
    if (azarEnCurso.current) return;
    azarEnCurso.current = true;
    try {
      const t = await buscarAlAzar();
      if (t) await abrirDetalle(t);
    } catch {
      /* silencioso: el usuario puede reintentar */
    } finally {
      azarEnCurso.current = false;
    }
  }, [abrirDetalle]);

  const porIngrediente = useCallback(
    (nombre: string) => {
      setDetalle(null);
      setVista('buscar');
      setTermino('');
      void buscarPorIngrediente(nombre);
      escribirURL({ ing: nombre, q: '', letra: '', tragoId: undefined });
    },
    [buscarPorIngrediente],
  );

  function resultados() {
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
            <Trago key={trago.idDrink} trago={trago} onAbrir={abrirDetalle} />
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

      <Cabecera
        enBuscar={vista === 'buscar' && !detalle}
        enFavoritos={vista === 'favoritos'}
        busquedaVisible={busquedaEnCabecera && !detalle && vista === 'buscar'}
        termino={termino}
        cantidadFavoritos={favoritos.length}
        onInicio={irAInicio}
        onAzar={tragoAlAzar}
        onMisTragos={irAFavoritos}
        onTerminoChange={setTermino}
        onBuscar={onBuscar}
      />

      {detalle ? (
        <TragoDetalle
          trago={detalle}
          onVolver={cerrarDetalle}
          onIngrediente={porIngrediente}
          esFavorito={esFavorito(detalle.idDrink)}
          onToggleFavorito={() => alternar(detalle)}
        />
      ) : vista === 'favoritos' ? (
        <section className="favoritos">
          <header className="encabezado">
            <div className="encabezado__inner">
              <h1 className="encabezado__wordmark encabezado__wordmark--chico">Mis tragos</h1>
              <div className="orla">
                <Orla />
              </div>
            </div>
          </header>
          {favoritos.length === 0 ? (
            <div className="estado">
              <IconoCopa className="estado__icono" />
              <p className="estado__titulo">Todavía no guardaste ninguno</p>
              <p>Abrí un trago y tocá el corazón para sumarlo acá.</p>
            </div>
          ) : (
            <ConteinerTragos>
              {favoritos.map((trago) => (
                <Trago key={trago.idDrink} trago={trago} onAbrir={abrirDetalle} />
              ))}
            </ConteinerTragos>
          )}
        </section>
      ) : (
        <>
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
            onBuscar={onBuscar}
            deshabilitado={cargando}
          />

          <main className="zona-resultados" aria-live="polite" aria-busy={cargando}>
            {resultados()}
          </main>
        </>
      )}

      <Pie onInicio={irAInicio} onAzar={tragoAlAzar} onMisTragos={irAFavoritos} />
    </div>
  );
}

export default App;
