import { useCallback, useRef, useState } from 'react';
import { buscarTragos, filtrarPorIngrediente } from '../api/cocktails';
import type { Cocktail, SearchType } from '../types/cocktail';

export interface UseTragos {
  tragos: Cocktail[];
  cargando: boolean;
  error: string | null;
  /** `true` una vez que se lanzó al menos una consulta. */
  haBuscado: boolean;
  buscar: (tipo: SearchType, valor: string) => Promise<void>;
  buscarPorIngrediente: (ingrediente: string) => Promise<void>;
  /** Reintenta la última consulta (para el estado de error). */
  reintentar: () => void;
}

/**
 * Estado de la lista de tragos: resultados, carga y error. Toda la conversación
 * con la API pasa por `correr`, que centraliza el manejo de estado.
 */
export function useTragos(): UseTragos {
  const [tragos, setTragos] = useState<Cocktail[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [haBuscado, setHaBuscado] = useState(false);
  const ultima = useRef<(() => Promise<Cocktail[]>) | null>(null);

  const correr = useCallback(async (fetcher: () => Promise<Cocktail[]>) => {
    ultima.current = fetcher;
    setCargando(true);
    setError(null);
    setHaBuscado(true);
    try {
      setTragos(await fetcher());
    } catch (e) {
      setTragos([]);
      setError(e instanceof Error ? e.message : 'No se pudo consultar la API.');
    } finally {
      setCargando(false);
    }
  }, []);

  const buscar = useCallback(
    (tipo: SearchType, valor: string) => {
      const t = valor.trim();
      if (!t) return Promise.resolve();
      return correr(() => buscarTragos(tipo, t));
    },
    [correr],
  );

  const buscarPorIngrediente = useCallback(
    (ingrediente: string) => correr(() => filtrarPorIngrediente(ingrediente)),
    [correr],
  );

  const reintentar = useCallback(() => {
    if (ultima.current) void correr(ultima.current);
  }, [correr]);

  return { tragos, cargando, error, haBuscado, buscar, buscarPorIngrediente, reintentar };
}
