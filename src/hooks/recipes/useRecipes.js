import { useEffect, useState } from "react";
import { searchRecipes } from "../../api/recipesApi"

export function useRecipes(query) {

    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(true)
    const [errors, setErrors] = useState(null)

    useEffect(() => {
        async function loadRecipes() {
            setLoading(true)
            setErrors(null)
            setRecipes(null)
            try {
                setRecipes(await searchRecipes(query))
            } catch (error) {
                setErrors(error.message)
            } finally {
                setLoading(false)
            }
        }
        if (query) {
            loadRecipes()
        } else {
            setRecipes([])
            setLoading(false)
        }
    }, [query])

    return { loading, recipes, errors }
}