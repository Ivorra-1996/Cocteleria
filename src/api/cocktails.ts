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
 * Busca tragos en TheCocktailDB.
 *
 * @param tipo  `'s'` busca por nombre, `'f'` por primera letra.
 * @param valor Texto a buscar (se codifica para la URL).
 * @returns Lista de tragos; `[]` cuando la API no encuentra nada.
 * @throws  `Error` si la respuesta HTTP no es exitosa.
 */
export function buscarTragos(tipo: SearchType, valor: string): Promise<Cocktail[]> {
  return pedir(`${API}/search.php?${tipo}=${encodeURIComponent(valor)}`);
}

/**
 * Trae un trago al azar (`random.php`).
 *
 * @returns El trago, o `null` si la API no devuelve ninguno.
 * @throws  `Error` si la respuesta HTTP no es exitosa.
 */
export async function buscarAlAzar(): Promise<Cocktail | null> {
  const [trago] = await pedir(`${API}/random.php`);
  return trago ?? null;
}
