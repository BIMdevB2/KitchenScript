import RecipeCard from "../../components/recipes/RecipeCard"
import { useRecipes } from "../../hooks/recipes/useRecipes"
import RecipeDetailPage from "./RecipeDetailPage"
import PageNotFound from "../error/PageNotFound"

function RecipesPage() {

    const { loading, recipes, errors } = useRecipes('chicken')

    if (loading) {
        return <p>Loading recipe . . .</p>
    }

    if (errors) {
        return <p>There is an error ! check : {errors}</p>
    }

    if (recipes.length === 0) {
        return <p>No recipes found</p>
    }

    return (<>
        <h1>Recipes</h1>
        <section>
            {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
        </section>
    </>)
}

export default RecipesPage