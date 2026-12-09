import { Link } from "react-router"
import { useUserRecipeIds } from "../../hooks/favorites/useUserRecipeIds.js"
import { useRequireLogin } from "../../hooks/auth/useRequireLogin.js"

function RecipeCard({ recipe }) {
    const summary = recipe.instructions?.replace(/\s+/g, " ").trim()
    const { favoriteIds, setFavoriteIds } = useUserRecipeIds()
    const requireLogin = useRequireLogin()
    const isFavorite = favoriteIds.some((id) => String(id) === String(recipe.id))

    function handleToggleFavorite() {
        if (!isFavorite && !requireLogin()) return

        const updatedFavoriteIds = isFavorite
            ? favoriteIds.filter((id) => String(id) !== String(recipe.id))
            : [...favoriteIds, recipe.id]

        localStorage.setItem("favorites", JSON.stringify(updatedFavoriteIds))
        setFavoriteIds(updatedFavoriteIds)
    }

    return (
        <article className="recipe-card">
            <Link className="recipe-card__link" to={`/recipes/${recipe.id}`}>
                <div className="recipe-card__image-wrap">
                    <img src={recipe.image} alt={recipe.title} loading="lazy" />
                </div>
                <div className="recipe-card__content">
                    <div className="recipe-card__tags">
                        {recipe.category && <span>{recipe.category}</span>}
                        {recipe.area && <span>{recipe.area}</span>}
                    </div>
                    <h2>{recipe.title}</h2>
                    {summary && <p>{summary}</p>}
                    <span className="recipe-card__action">View recipe</span>
                </div>
            </Link>
            <button
                className="recipe-card__favorite"
                type="button"
                aria-pressed={isFavorite}
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                onClick={handleToggleFavorite}
            >
                <i
                    className={`${isFavorite ? "fa-solid" : "fa-regular"} fa-heart`}
                    aria-hidden="true"
                ></i>
            </button>
        </article>
    )
}

export default RecipeCard
