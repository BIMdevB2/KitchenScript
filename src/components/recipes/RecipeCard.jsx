import { Link } from "react-router"

function RecipeCard({ recipe }) {
    const summary = recipe.instructions?.replace(/\s+/g, " ").trim()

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
                    <span className="recipe-card__action">View recipe <span aria-hidden="true">→</span></span>
                </div>
        </Link>
        </article>
    )
}

export default RecipeCard
