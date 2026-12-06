import { Link } from "react-router"

function SearchCard({ meal }) {
    return (
        <article>
            <img src={meal.image} alt={meal.title} loading="lazy" />

            <div>
                <h3>{meal.title}</h3>
                {meal.instructions && <p>{meal.instructions}</p>}

                <Link to={`/recipes/${meal.id}`}>
                    View Recipe <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>
            </div>

            <button type="button" aria-label="Mark as done">Done</button>

            <button type="button" aria-label="Add to favorites">
                <i className="fa-regular fa-heart" aria-hidden="true"></i>
            </button>
        </article>
    )
}

export default SearchCard