import { useCallback, useState } from 'react';
import { buscarTragos } from '../api/cocktails';
import type { Cocktail, SearchType } from '../types/cocktail';

export interface UseTragos {
  tragos: Cocktail[];
  cargando: boolean;
  error: string | null;
  buscar: (tipo: SearchType, valor: string) => Promise<void>;
}

/**
 * Maneja el estado de la búsqueda de tragos: lista de resultados, bandera de
 * carga y mensaje de error. Toda la conversación con la API pasa por acá.
 */
export function useTragos(): UseTragos {
  const [tragos, setTragos] = useState<Cocktail[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const buscar = useCallback(async (tipo: SearchType, valor: string) => {
    const termino = valor.trim();
    if (termino === '') return;

    setCargando(true);
    setError(null);
    try {
      const resultado = await buscarTragos(tipo, termino);
      setTragos(resultado);
      if (resultado.length === 0) {
        setError('No se encontraron tragos.');
      }
    } catch (e) {
      setTragos([]);
      setError(e instanceof Error ? e.message : 'No se pudo consultar la API.');
    } finally {
      setCargando(false);
    }
  }, []);

  return { tragos, cargando, error, buscar };
}
