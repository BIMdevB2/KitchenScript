import { Link } from "react-router"
import { useUserRecipeIds } from "../../hooks/favorites/useUserRecipeIds.js"
import { useRequireLogin } from "../../hooks/auth/useRequireLogin.js"

function RecipeHeader({ recipe }) {
    const { favoriteIds, setFavoriteIds, cookedIds, setCookedIds } = useUserRecipeIds()
    const requireLogin = useRequireLogin()
    const isFavorite = favoriteIds.includes(recipe.id)
    const isCooked = cookedIds.includes(recipe.id)

    function handleAddFavorite(event) {
        if (isFavorite) return
        if (!requireLogin()) {
            event.preventDefault()
            return
        }

        const updatedFavoriteIds = [...favoriteIds, recipe.id]
        localStorage.setItem("favorites", JSON.stringify(updatedFavoriteIds))
        setFavoriteIds(updatedFavoriteIds)
    }

    function handleToggleCooked() {
        if (!isCooked && !requireLogin()) return

        const updatedCookedIds = isCooked
            ? cookedIds.filter((id) => id !== recipe.id)
            : [...cookedIds, recipe.id]

        localStorage.setItem("cooked", JSON.stringify(updatedCookedIds))
        setCookedIds(updatedCookedIds)
    }

    return (
        <header className="recipe-detail-hero">
            <div className="recipe-detail-hero__image-wrap">
                <img className="recipe-detail-hero__image" src={recipe.image} alt={recipe.title} />
            </div>
            <div className="recipe-detail-hero__content">
                <p className="recipes-eyebrow">The seasonal table</p>
                <div className="recipe-detail-hero__tags">
                    {recipe.category && <span>{recipe.category}</span>}
                    {recipe.area && <span>{recipe.area}</span>}
                </div>
                <h1>{recipe.title}</h1>
                <p className="recipe-detail-hero__description">
                    A delicious {recipe.category?.toLowerCase() || "homemade"} recipe
                    {recipe.area ? ` inspired by ${recipe.area} cuisine` : ""}, ready to share.
                </p>
                <p className="recipe-detail-hero__byline">A KitchenScript selection</p>
                <div className="recipe-detail-hero__actions">
                    <Link
                        to="/favorites"
                        className="recipe-action-button recipe-action-button--favorite"
                        onClick={handleAddFavorite}
                    >
                        <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
                        {isFavorite ? "In Favorites" : "Add to Favorite"}
                    </Link>
                    <div className="recipe-cooked-action">
                        <button
                            className={`recipe-action-button recipe-action-button--cooked${isCooked ? " is-cooked" : ""}`}
                            type="button"
                            aria-pressed={isCooked}
                            aria-label={isCooked ? "Mark as not cooked" : "Mark as cooked"}
                            onClick={handleToggleCooked}
                        >
                            <span aria-hidden="true">{isCooked ? "✓" : "+"}</span>
                            {isCooked ? "Cooked" : "Mark as cooked"}
                        </button>
                        {isCooked && <p>You cooked this. Make it again anytime.</p>}
                    </div>
                </div>
            </div>
        </header>
    )
}

export default RecipeHeader
