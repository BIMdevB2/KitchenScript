import { Link } from "react-router"
import styles from "./FavoriteCard.module.css"

function FavoriteCard({ favorite, isCooked = false, onRemoveFavorite }) {
    return (
        <article className={`recipe-card ${styles.card}`}>
            <Link className="recipe-card__link" to={`/recipes/${favorite.id}`}>
                <div className="recipe-card__image-wrap">
                    <img src={favorite.image} alt={favorite.title} loading="lazy" />
                </div>
                <div className="recipe-card__content">
                    <div className="recipe-card__tags">
                        {favorite.category && <span>{favorite.category}</span>}
                        {favorite.area && <span>{favorite.area}</span>}
                    </div>
                    <h2>{favorite.title}</h2>
                    {favorite.instructions && <p>{favorite.instructions}</p>}
                    <span className="recipe-card__action">View recipe <span aria-hidden="true">→</span></span>
                </div>
            </Link>

            {isCooked && <span className={styles.done}>✓ Done</span>}

            <button
                type="button"
                className={styles.heart}
                aria-label="Remove from favorites"
                onClick={() => onRemoveFavorite(favorite.id)}
            >
                <i className="fa-solid fa-heart"></i>
            </button>
        </article>
    )
}

export default FavoriteCard