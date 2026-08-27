import type { Cocktail, CocktailSearchResponse, SearchType } from '../types/cocktail';

const API = 'https://www.thecocktaildb.com/api/json/v1/1';

async function pedir(url: string): Promise<Cocktail[]> {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`La API respondió con estado ${respuesta.status}`);
  }
  const datos = (await respuesta.json()) as CocktailSearchResponse;
  return datos.drinks ?? [];
}

/**
 * Busca tragos en TheCocktailDB (`search.php`).
 *
 * @param tipo  `'s'` busca por nombre, `'f'` por primera letra.
 * @param valor Texto a buscar (se codifica para la URL).
 */
export function buscarTragos(tipo: SearchType, valor: string): Promise<Cocktail[]> {
  return pedir(`${API}/search.php?${tipo}=${encodeURIComponent(valor)}`);
}

/**
 * Tragos que contienen un ingrediente (`filter.php?i=`).
 * OJO: la API devuelve objetos "lite" (sólo `strDrink`, `strDrinkThumb`, `idDrink`).
 */
export function filtrarPorIngrediente(ingrediente: string): Promise<Cocktail[]> {
  return pedir(`${API}/filter.php?i=${encodeURIComponent(ingrediente)}`);
}

/** Un trago completo por id (`lookup.php?i=`). Usado para hidratar resultados "lite". */
export async function buscarPorId(id: string): Promise<Cocktail | null> {
  const [trago] = await pedir(`${API}/lookup.php?i=${encodeURIComponent(id)}`);
  return trago ?? null;
}

/** Un trago al azar (`random.php`). */
export async function buscarAlAzar(): Promise<Cocktail | null> {
  const [trago] = await pedir(`${API}/random.php`);
  return trago ?? null;
}
