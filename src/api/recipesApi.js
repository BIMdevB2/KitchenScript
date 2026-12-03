const BASE_URL = 'https://www.themealdb.com/api/json/v1/'

export async function getRecipeById(id) {
    
    const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`)

    if (!response.ok) {
        throw new Error("Recipe unavailable")
    }

    const data = await response.json()
    const meal = data.meal?.[0]

    if (!meal) {
        return null
    }

    return normalizeMeal(meal)
}

function normalizeMeal(meal) {
    
    const ingredients = []

    for (let index = 1; index<=20; index++) {
        const name = meal[`strIngredient${index}`]
        const quantity = meal[`strIngredient${index}`]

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
        instructions: meal.strInstructions
    }
}