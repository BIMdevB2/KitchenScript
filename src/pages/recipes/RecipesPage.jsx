import RecipeCard from "../../components/recipes/RecipeCard"
import { useRecipes } from "../../hooks/recipes/useRecipes"

function RecipesPage() {

    const { loading, recipes, errors } = useRecipes('chicken')

    if (loading) {
        return <p className="recipes-status" role="status">Finding recipes for you . . .</p>
    }

    if (errors) {
        return <p className="recipes-status recipes-status--error" role="alert">{errors}</p>
    }

    if (recipes.length === 0) {
        return <p className="recipes-status">No recipes found. Try another search.</p>
    }

    return (
        <section className="recipes-page">
            <header className="recipes-page__header">
                <p className="recipes-eyebrow">The seasonal table</p>
                <h1>Good food, shared often.</h1>
                <p>Thoughtful recipes for everyday moments and the people around your table.</p>
            </header>
            <div className="recipes-grid">
                {recipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
            </div>
        </section>
    )
}

export default RecipesPage