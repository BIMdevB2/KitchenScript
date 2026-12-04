import { Link } from "react-router"

function RecipeCard({ recipe }) {
    return <article>
        <Link to={`/recipes/${recipe.id}`}>
            <img
                src={recipe.image}
                alt={recipe.title}
                loading="lazy"
            />

            <h2>{recipe.title}</h2>
        </Link>
    </article>
}

export default RecipeCard
