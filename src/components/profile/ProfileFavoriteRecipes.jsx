import { Link } from "react-router"

function ProfileFavoriteRecipes({ recipes }) {
    return <section>
        <h2>Your Favorite, on reapeat.</h2>
        <p>A few recipes that have a place on your table.</p>

        <div>
            {recipes.map((recipe) => (
                <article>
                    <img src={recipe.image} alt={recipe.title} />
                    <div>
                        <span>{recipe.category}</span>
                        <span>{recipe.area}</span>
                    </div>
                    <h3>{recipe.title}</h3>
                    <p>{recipe.time}</p>
                    <Link to="/recipes">View Recipes →</Link>
                </article>
            ))}
        </div>
    </section>
}

export default ProfileFavoriteRecipes
