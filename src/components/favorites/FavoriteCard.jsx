import { Link } from "react-router"
import styles from "./FavoriteCard.module.css"

function FavoriteCard({
    favorite,
    isFavorite = false,
    isCooked = false,
    onToggleFavorite,
    onToggleCooked,
}) {
    return (
        <article className={styles.card}>
            <div className={styles.imageWrap}>
                <img className={styles.image} src={favorite.image} alt={favorite.title} loading="lazy" />
            </div>

            <div className={styles.content}>
                <div className={styles.tags}>
                    {favorite.category && <span className={`${styles.tag} ${styles.category}`}>{favorite.category}</span>}
                    {favorite.area && <span className={styles.tag}>{favorite.area}</span>}
                </div>
                <h2 className={styles.title}>{favorite.title}</h2>
                {favorite.instructions && <p className={styles.description}>{favorite.instructions}</p>}

                <Link className={styles.action} to={`/recipes/${favorite.id}`}>
                    View recipe <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>
            </div>

            <button
                type="button"
                className={styles.done}
                aria-pressed={isCooked}
                aria-label={isCooked ? "Mark as not done" : "Mark as done"}
                onClick={() => onToggleCooked(favorite.id)}
            >
                <i
                    className={`fa-solid fa-check ${isCooked ? "" : styles.checkHidden}`}
                    aria-hidden="true"
                ></i> Done
            </button>

            <button
                type="button"
                className={styles.heart}
                aria-pressed={isFavorite}
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                onClick={() => onToggleFavorite(favorite.id)}
            >
                <i
                    className={`${isFavorite ? "fa-solid" : "fa-regular"} fa-heart`}
                    aria-hidden="true"
                ></i>
            </button>
        </article>
    )
}

export default FavoriteCard