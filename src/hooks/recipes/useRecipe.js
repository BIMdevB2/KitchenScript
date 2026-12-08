import { useEffect, useState } from "react";
import { getRecipeById } from "../../api/recipesApi";

export function useRecipe(id) {

    const [recipe, setRecipe] = useState(null)
    const [loading, setLoading] = useState(true)
    const [errors, setErrors] = useState(null)

    useEffect(() => {
        async function loadRecipe() {
            setLoading(true)
            setErrors(null)
            setRecipe(null)
            try {
                const data = await getRecipeById(id)
                setRecipe(data)
            } catch (error) {
                setErrors(error.message)
            } finally {
                setLoading(false)
            }
        }
        if (id) {
            loadRecipe()
        }
    }, [id])

    return { loading, recipe, errors }
}