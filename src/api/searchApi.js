import { createApiError, ERROR_STATUS } from "./errorsApi.js";
const BASE_URL = "https://www.themealdb.com/api/json/v1/1";
const INSTRUCTIONS_MAX_LENGTH = 70;

export const ALPHABET = "abcdefghijklmnopqrstuvwxyz".split("");

async function request(endpoint) {
  let response;

  try {
    response = await fetch(`${BASE_URL}/${endpoint}`);
  } catch {
    throw createApiError(ERROR_STATUS.SERVER_ERROR);
  }

  if (!response.ok) {
    throw createApiError(response.status);
  }

  return response.json();
}

// Coupe un texte à une longueur max, sans casser un mot
function truncate(text, maxLength) {
  const clean = (text ?? "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;
  const cut = clean.slice(0, maxLength);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

// Tri alphabétique local sur le titre
function sortByTitle(items) {
  return [...items].sort((a, b) => a.title.localeCompare(b.title));
}

// Données de la carte : { id, title, image, category, instructions }
// La catégorie pour le filtre local
function mapSearchMeal(raw) {
  return {
    id: raw.idMeal,
    title: raw.strMeal,
    image: raw.strMealThumb,
    category: raw.strCategory,
    instructions: truncate(raw.strInstructions, INSTRUCTIONS_MAX_LENGTH),
  };
}

// Recettes d'une réponse, triées
function mapMeals(data) {
  return sortByTitle((data.meals ?? []).map(mapSearchMeal));
}

// Noms des catégories, pour le menu
export async function getCategories() {
  const data = await request("list.php?c=list");
  return (data.meals ?? []).map((item) => item.strCategory);
}

// Recettes liste initiale
export async function getMealsByLetter(letter) {
  return mapMeals(await request(`search.php?f=${encodeURIComponent(letter)}`));
}

// Recettes dont le nom contient le texte
export async function searchMealsByName(text) {
  return mapMeals(await request(`search.php?s=${encodeURIComponent(text)}`));
}

// Catégorie seule : l'API ne renvoie que { id, title }, triés par nom
export async function getMealRefsByCategory(category) {
  const data = await request(`filter.php?c=${encodeURIComponent(category)}`);
  return sortByTitle(
    (data.meals ?? []).map((raw) => ({ id: raw.idMeal, title: raw.strMeal }))
  );
}

// Une recette complète à partir de son id (null si elle n'existe pas)
async function getMealById(id) {
  const data = await request(`lookup.php?i=${encodeURIComponent(id)}`);
  return data.meals?.[0] ? mapSearchMeal(data.meals[0]) : null;
}

// Recettes complètes pour une liste d'ids, dans le même ordre (les introuvables sont ignorées)
export async function getMealsByIds(ids) {
  const meals = await Promise.all(ids.map((id) => getMealById(id)));
  return meals.filter(Boolean);
}