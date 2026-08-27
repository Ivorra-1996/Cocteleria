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
  /** La API trae `strIngredient1`..`strIngredient15` y `strMeasure1`..`strMeasure15`. */
  [clave: `strIngredient${number}`]: string | null | undefined;
  [clave: `strMeasure${number}`]: string | null | undefined;
}

/** Forma de la respuesta de `search.php`: `drinks` es `null` cuando no hay resultados. */
export interface CocktailSearchResponse {
  drinks: Cocktail[] | null;
}

export interface Ingrediente {
  nombre: string;
  medida: string;
}

/** Junta los pares `strIngredient{n}` / `strMeasure{n}` y descarta los vacíos. */
export function ingredientesDe(trago: Cocktail): Ingrediente[] {
  const lista: Ingrediente[] = [];
  for (let i = 1; i <= 15; i++) {
    const nombre = trago[`strIngredient${i}`];
    if (!nombre || !nombre.trim()) continue;
    lista.push({
      nombre: nombre.trim(),
      medida: (trago[`strMeasure${i}`] ?? '').trim(),
    });
  }
  return lista;
}
