import { createApiError, ERROR_STATUS } from "./errorsApi.js";
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

async function fetchMeals(url) {
    let response;
    try {
        response = await fetch(`${url}`);
    } catch {
        throw createApiError(ERROR_STATUS.SERVER_ERROR);
    }

    if (!response.ok) {
        throw createApiError(response.status, "Recipe unavailable");
    }

    return response.json();
}

export async function searchRecipes(query) {
    const data = await fetchMeals(`${BASE_URL}/search.php?s=${query}`)

    return (data.meals ?? []).map(normalizeMeal)
}

export async function getRecipeById(id) {

    const data = await fetchMeals(`${BASE_URL}/lookup.php?i=${id}`)
    const meal = data.meals?.[0]

    return meal ? normalizeMeal(meal) : null
}

function normalizeMeal(meal) {
    
    const ingredients = []

    for (let index = 1; index<=20; index++) {
        const name = meal[`strIngredient${index}`]
        const quantity = meal[`strMeasure${index}`]

        if (name && name.trim() !== "") {
            ingredients.push({
                name: name.trim(),
                quantity: quantity ? quantity.trim() : ""
            })
        }
    }

    return {
        id: meal.idMeal,
        title: meal.strMeal,
        image: meal.strMealThumb,
        category: meal.strCategory,
        area: meal.strArea,
        instructions: meal.strInstructions,
        ingredients: ingredients
    }
}