// api/discoveryAPI.js
const BASE_URL = "https://www.themealdb.com/api/json/v1/1";
const DESCRIPTION_MAX_LENGTH = 120;

/* ------------------------------------------------------------------ */
/* Requête générique                                                   */
/* ------------------------------------------------------------------ */

async function request(endpoint) {
  const response = await fetch(`${BASE_URL}/${endpoint}`);

  if (!response.ok) {
    throw new Error(`Erreur API TheMealDB (${response.status})`);
  }

  return response.json();
}

/* ------------------------------------------------------------------ */
/* Catégories                                                          */
/* ------------------------------------------------------------------ */

// Catégorie pour les boutons de filtre : { id, name }
function mapCategory(raw) {
  return {
    id: raw.idCategory,
    name: raw.strCategory,
  };
}

// Liste des catégories (Beef, Dessert, Seafood...)
export async function getCategories() {
  const data = await request("categories.php");
  return (data.categories ?? []).map(mapCategory);
}

/* ------------------------------------------------------------------ */
/* Cartes de recettes                                                  */
/* ------------------------------------------------------------------ */

// Coupe un texte à une longueur max, sans casser un mot
function truncate(text, maxLength) {
  const clean = (text ?? "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;
  const cut = clean.slice(0, maxLength);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

// Carte de recette : { id, name, description, image }
// raw = réponse de lookup.php (recette complète)
function mapMealCard(raw) {
  return {
    id: raw.idMeal,
    name: raw.strMeal,
    description: truncate(raw.strInstructions, DESCRIPTION_MAX_LENGTH),
    image: raw.strMealThumb,
  };
}

// Récupère une recette complète et la transforme en carte
async function getMealCardById(id) {
  const data = await request(`lookup.php?i=${encodeURIComponent(id)}`);
  return data.meals?.[0] ? mapMealCard(data.meals[0]) : null;
}

/* ------------------------------------------------------------------ */
/* Filtre par catégorie                                                */
/* ------------------------------------------------------------------ */

// Cartes d'une catégorie (limitées à `limit` recettes)
export async function getMealCardsByCategory(category, limit = 8) {
  const data = await request(`filter.php?c=${encodeURIComponent(category)}`);
  const summaries = (data.meals ?? []).slice(0, limit);

  const cards = await Promise.all(
    summaries.map((meal) => getMealCardById(meal.idMeal))
  );

  return cards.filter(Boolean);
}

// Récupère `count` recettes aléatoires formatées en cartes ({ id, name, description, image })
export async function getRandomMealCards(count = 6) {
  const requests = Array.from({ length: count }, async () => {
    const data = await request("random.php");
    return data.meals?.[0] ? mapMealCard(data.meals[0]) : null;
  });

  const cards = await Promise.all(requests);
  return cards.filter(Boolean);
}