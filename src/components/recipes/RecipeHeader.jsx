import { Link } from "react-router"

function RecipeHeader({ recipe }) {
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
                        type="button"
                    >
                        <span aria-hidden="true">♡</span>
                        Add to Favorite
                    </Link>
                    <div className="recipe-cooked-action">
                        <button
                            className="recipe-action-button recipe-action-button--cooked is-cooked"
                            type="button"
                            aria-pressed="true"
                            disabled
                        >
                            <span aria-hidden="true">✓</span>
                            Cooked
                        </button>
                        <p>You cooked this. Make it again anytime.</p>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default RecipeHeader
