import { Link } from "react-router"

function ProfileRecipeList({ recipes }) {
    return <section>
        <h2>Your Kitchen diary</h2>
        <p>Cooked recipes History</p>
        <ul>
            {recipes.map((recipe) => (
                <li key={recipe.id}>
                    <img src={recipe.image} alt={recipe.title} />
                    <div>
                        <h3>{recipe.title}</h3>
                        <p>{recipe.note}</p>
                    </div>
                    {recipe.cooked && <span>✓ Done</span>}
                    <Link to="/recipes">View Recipes →</Link>
                </li>
            ))}
        </ul>
    </section>
}

export default ProfileRecipeList
