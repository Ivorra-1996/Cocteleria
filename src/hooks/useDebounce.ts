import { useEffect, useState } from 'react';

/** Devuelve `valor` con un retardo de `ms`; se reinicia con cada cambio. */
export function useDebounce<T>(valor: T, ms = 350): T {
  const [debounced, setDebounced] = useState(valor);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(valor), ms);
    return () => clearTimeout(id);
  }, [valor, ms]);

  return debounced;
}
