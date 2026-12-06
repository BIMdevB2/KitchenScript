import { useState } from "react"
import { Link } from "react-router"
import styles from "../../assets/css/search/SearchCard.module.css"

function SearchCard({ meal }) {
    // État local à la carte : aucun effet sur les listes favoris / cooked pour l'instant
    const [isFavorite, setIsFavorite] = useState(false)
    const [isCooked, setIsCooked] = useState(false)

    return (
        <article className={`${styles.card} position-relative d-flex flex-column overflow-hidden rounded-4 bg-white`}>
            <img
                className={`${styles.image} d-block w-100`}
                src={meal.image}
                alt={meal.title}
                loading="lazy"
            />

            <div className="d-flex flex-column flex-grow-1 p-3">
                <h3 className={`${styles.title} fs-5 mt-2 mb-1`}>{meal.title}</h3>
                {meal.instructions && <p className={`${styles.description} mb-3`}>{meal.instructions}</p>}

                <Link
                    className={`${styles.action} mt-auto px-3 py-2 rounded-3 text-center text-decoration-none`}
                    to={`/recipes/${meal.id}`}
                >
                    View Recipe <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>
            </div>

            <button
                className={`${styles.done} position-absolute top-0 start-0 m-2 px-3 py-1 border-0 rounded-pill d-inline-flex align-items-center gap-1`}
                type="button"
                aria-pressed={isCooked}
                aria-label={isCooked ? "Mark as not done" : "Mark as done"}
                onClick={() => setIsCooked((previous) => !previous)}
            >
                <i
                    className={`fa-solid fa-check ${isCooked ? "" : styles.checkHidden}`}
                    aria-hidden="true"
                ></i>
                Done
            </button>

            <button
                className={`${styles.heart} position-absolute top-0 end-0 m-2 p-0 border-0 rounded-circle d-flex align-items-center justify-content-center`}
                type="button"
                aria-pressed={isFavorite}
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                onClick={() => setIsFavorite((previous) => !previous)}
            >
                <i
                    className={`${isFavorite ? "fa-solid" : "fa-regular"} fa-heart`}
                    aria-hidden="true"
                ></i>
            </button>
        </article>
    )
}

export default SearchCard