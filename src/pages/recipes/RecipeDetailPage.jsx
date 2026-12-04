import RecipeHeader from "../../components/recipes/RecipeHeader"
import IngredientList from "../../components/recipes/IngredientList"
import PreparationSteps from "../../components/recipes/PreparationSteps"
import { useRecipe } from "../../hooks/recipes/useRecipe"
import PageNotFound from "../error/PageNotFound"
import { useParams } from "react-router"

function RecipesDetailPage() {

    const { recipeId } = useParams()
    const {loading, recipe, errors} = useRecipe(recipeId)

    if (loading) {
        return <p>Loading recipe . . .</p>
    }

    if (errors) {
        return <p>There is an error ! check : {errors}</p>
    }

    if (!recipe) {
        return <PageNotFound />
    }

    return (
        <section>
            <RecipeHeader recipe={recipe}/>
            <IngredientList ingredients={recipe.ingredients}/>
            <PreparationSteps instructions={recipe.instructions}/>
        </section>
    )
}

export default RecipesDetailPage