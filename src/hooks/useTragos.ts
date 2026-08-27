import { useCallback, useRef, useState } from 'react';
import { buscarTragos } from '../api/cocktails';
import type { Cocktail, SearchType } from '../types/cocktail';

export interface UseTragos {
  tragos: Cocktail[];
  cargando: boolean;
  error: string | null;
  /** `true` una vez que se lanzó al menos una búsqueda. */
  haBuscado: boolean;
  buscar: (tipo: SearchType, valor: string) => Promise<void>;
  /** Reintenta la última búsqueda (para el estado de error). */
  reintentar: () => void;
}

/**
 * Maneja el estado de la búsqueda de tragos: lista de resultados, bandera de
 * carga y mensaje de error. Toda la conversación con la API pasa por acá.
 */
export function useTragos(): UseTragos {
  const [tragos, setTragos] = useState<Cocktail[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [haBuscado, setHaBuscado] = useState(false);
  const ultima = useRef<{ tipo: SearchType; valor: string } | null>(null);

  const buscar = useCallback(async (tipo: SearchType, valor: string) => {
    const termino = valor.trim();
    if (termino === '') return;

    ultima.current = { tipo, valor: termino };
    setCargando(true);
    setError(null);
    setHaBuscado(true);
    try {
      setTragos(await buscarTragos(tipo, termino));
    } catch (e) {
      setTragos([]);
      setError(e instanceof Error ? e.message : 'No se pudo consultar la API.');
    } finally {
      setCargando(false);
    }
  }, []);

  const reintentar = useCallback(() => {
    if (ultima.current) {
      void buscar(ultima.current.tipo, ultima.current.valor);
    }
  }, [buscar]);

  return { tragos, cargando, error, haBuscado, buscar, reintentar };
}
