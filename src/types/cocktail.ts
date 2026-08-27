/** Clave de consulta que acepta el endpoint `search.php` de TheCocktailDB. */
export type SearchType = 's' | 'f'; // 's' = por nombre, 'f' = por primera letra

/** Campos de un trago que usa la UI (la API devuelve muchos más). */
export interface Cocktail {
  idDrink: string;
  strDrink: string;
  strAlcoholic: string | null;
  strCategory: string | null;
  strDrinkThumb: string | null;
  strInstructions: string | null;
  strGlass: string | null;
}

/** Forma de la respuesta de `search.php`: `drinks` es `null` cuando no hay resultados. */
export interface CocktailSearchResponse {
  drinks: Cocktail[] | null;
}
