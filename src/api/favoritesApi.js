// src/api/favoritesApi.js
import { createApiError, ERROR_STATUS } from "./errorsApi.js";
const BASE_URL = "https://www.themealdb.com/api/json/v1/1";
const INSTRUCTIONS_MAX_LENGTH = 120;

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

// Données de la carte : { id, title, image, category, area, instructions }
function mapFavoriteMeal(raw) {
  return {
    id: raw.idMeal,
    title: raw.strMeal,
    image: raw.strMealThumb,
    category: raw.strCategory,
    area: raw.strArea,
    instructions: truncate(raw.strInstructions, INSTRUCTIONS_MAX_LENGTH),
  };
}

// Une recette favorite à partir de son id (null si elle n'existe pas)
export async function getFavoriteMealById(id) {
  const data = await request(`lookup.php?i=${encodeURIComponent(id)}`);
  return data.meals?.[0] ? mapFavoriteMeal(data.meals[0]) : null;
}

// Toutes les recettes favorites, un appel par id (les ids introuvables sont ignorés)
export async function getFavoriteMeals(ids) {
  const meals = await Promise.all(ids.map((id) => getFavoriteMealById(id)));
  return meals.filter(Boolean);
}