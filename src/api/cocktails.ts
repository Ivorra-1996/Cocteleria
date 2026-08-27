import type { Cocktail, CocktailSearchResponse, SearchType } from '../types/cocktail';

const BASE_URL = 'https://www.thecocktaildb.com/api/json/v1/1/search.php';

/**
 * Busca tragos en TheCocktailDB.
 *
 * @param tipo  `'s'` busca por nombre, `'f'` por primera letra.
 * @param valor Texto a buscar (se codifica para la URL).
 * @returns Lista de tragos; `[]` cuando la API no encuentra nada.
 * @throws  `Error` si la respuesta HTTP no es exitosa.
 */
export async function buscarTragos(tipo: SearchType, valor: string): Promise<Cocktail[]> {
  const url = `${BASE_URL}?${tipo}=${encodeURIComponent(valor)}`;
  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error(`La API respondió con estado ${respuesta.status}`);
  }

  const datos = (await respuesta.json()) as CocktailSearchResponse;
  return datos.drinks ?? [];
}
