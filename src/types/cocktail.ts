/** Clave de consulta que acepta el endpoint `search.php` de TheCocktailDB. */
export type SearchType = 's' | 'f'; // 's' = por nombre, 'f' = por primera letra

/** Campos de un trago que usa la UI (la API devuelve muchos más). */
export interface Cocktail {
  idDrink: string;
  strDrink: string;
  strAlcoholic: string | null;
  strCategory: string | null;
  strGlass: string | null;
  strDrinkThumb: string | null;
  strInstructions: string | null; // inglés
  // Campos de enriquecimiento (opcionales para no obligar a los tests a listarlos):
  strTags?: string | null; // p.ej. "IBA,ContemporaryClassic"
  strIBA?: string | null; // categoría oficial IBA
  strVideo?: string | null; // link a YouTube, casi siempre null
  strInstructionsES?: string | null; // preparación en español (cuando existe)
  strImageAttribution?: string | null;
  strImageSource?: string | null;
  /** La API trae `strIngredient1`..`strIngredient15` y `strMeasure1`..`strMeasure15`. */
  [clave: `strIngredient${number}`]: string | null | undefined;
  [clave: `strMeasure${number}`]: string | null | undefined;
}

/** Forma de la respuesta de `search.php` / `random.php`: `drinks` es `null` sin resultados. */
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

/** Preparación en español si la API la trae; si no, la de inglés. */
export function instruccionesDe(trago: Cocktail): string | null {
  return trago.strInstructionsES?.trim() || trago.strInstructions?.trim() || null;
}

/** `strTags` → lista legible ("ContemporaryClassic" → "Contemporary Classic"). */
export function tagsDe(trago: Cocktail): string[] {
  if (!trago.strTags) return [];
  return trago.strTags
    .split(',')
    .map((t) => t.trim().replace(/([a-z])([A-Z])/g, '$1 $2'))
    .filter(Boolean);
}
