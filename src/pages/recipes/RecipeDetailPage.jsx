import RecipeHeader from "../../components/recipes/RecipeHeader"
import IngredientList from "../../components/recipes/IngredientList"
import PreparationSteps from "../../components/recipes/PreparationSteps"
import { useRecipe } from "../../hooks/recipes/useRecipe"
import NotFoundPage from "../error/NotFoundPage.jsx";
import { Link, useParams } from "react-router"
import ErrorAlert from "../../shared/ui/ErrorAlert.jsx"
import ServerErrorPage from "../error/ServerErrorPage.jsx"

function RecipesDetailPage() {

    const { recipeId } = useParams()
    const {loading, recipe, errors} = useRecipe(recipeId)

    if (loading) {
        return <p className="recipes-status" role="status">Loading recipe . . .</p>
    }

    if (errors) {
        if (errors?.status >= 500) {
            return <ServerErrorPage />
        }
        return <ErrorAlert error={typeof errors === "string" ? { status: 500, message: errors } : errors} />
    }

    if (!recipe) {
        return <NotFoundPage />
    }

    return (
        <section className="recipe-detail-page">
            <nav className="recipe-breadcrumb" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link to="/recipes">Recipes</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{recipe.title}</span>
            </nav>
            <RecipeHeader recipe={recipe} />
            <div className="recipe-detail-content">
                <IngredientList ingredients={recipe.ingredients} />
                <PreparationSteps instructions={recipe.instructions} />
            </div>
        </section>
    )
}

export default RecipesDetailPage