import FavoriteCard from "./FavoriteCard.jsx"
import styles from "../../assets/css/favorites/FavoritesGrid.module.css"

function FavoritesGrid({
    favorites,
    favoriteIds,
    cookedIds,
    loading,
    error,
    emptyMessage,
    onToggleFavorite,
    onToggleCooked,
}) {
    if (loading) {
        return <p className={styles.status} role="status">Loading your favorites . . .</p>
    }

    if (error) {
        const message = typeof error === "string" ? error : error.message;
        return <p className={`${styles.status} ${styles.error}`} role="alert">{message}</p>
    }

    if (favorites.length === 0) {
        return <p className={styles.status}>{emptyMessage}</p>
    }

    return (
        <section>
            <h2 className={styles.title}>Your saved recipes</h2>
            <p className={styles.subtitle}>A collection with very good taste.</p>
            <div className={styles.grid}>
                {favorites.map((favorite) => (
                    <FavoriteCard
                        key={favorite.id}
                        favorite={favorite}
                        isFavorite={favoriteIds.includes(favorite.id)}
                        isCooked={cookedIds.includes(favorite.id)}
                        onToggleFavorite={onToggleFavorite}
                        onToggleCooked={onToggleCooked}
                    />
                ))}
            </div>
        </section>
    )
}

export default FavoritesGrid