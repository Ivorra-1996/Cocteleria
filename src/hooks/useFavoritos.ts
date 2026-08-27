import { useCallback, useEffect, useState } from 'react';
import type { Cocktail } from '../types/cocktail';

const CLAVE = 'la-cripta:favoritos';

function leer(): Cocktail[] {
  try {
    const crudo = localStorage.getItem(CLAVE);
    const datos: unknown = crudo ? JSON.parse(crudo) : [];
    return Array.isArray(datos) ? (datos as Cocktail[]) : [];
  } catch {
    return [];
  }
}

export interface UseFavoritos {
  favoritos: Cocktail[];
  esFavorito: (id: string) => boolean;
  alternar: (trago: Cocktail) => void;
}

/** Favoritos persistidos en `localStorage` (tolera modo privado / cuota llena). */
export function useFavoritos(): UseFavoritos {
  const [favoritos, setFavoritos] = useState<Cocktail[]>(leer);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(favoritos));
    } catch {
      /* sin persistencia: los favoritos duran lo que la sesión */
    }
  }, [favoritos]);

  const esFavorito = useCallback(
    (id: string) => favoritos.some((f) => f.idDrink === id),
    [favoritos],
  );

  const alternar = useCallback((trago: Cocktail) => {
    setFavoritos((prev) =>
      prev.some((f) => f.idDrink === trago.idDrink)
        ? prev.filter((f) => f.idDrink !== trago.idDrink)
        : [...prev, trago],
    );
  }, []);

  return { favoritos, esFavorito, alternar };
}
