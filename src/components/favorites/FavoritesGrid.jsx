import FavoriteCard from "./FavoriteCard.jsx"

function FavoritesGrid({ favorites, cookedIds, loading, error, emptyMessage, onRemoveFavorite }) {
    if (loading) {
        return <p className="recipes-status" role="status">Loading your favorites . . .</p>
    }

    if (error) {
        return <p className="recipes-status recipes-status--error" role="alert">{error}</p>
    }

    if (favorites.length === 0) {
        return <p className="recipes-status">{emptyMessage}</p>
    }

    return (
        <section className="favorites-grid">
            <h2>Your saved recipes</h2>
            <p>A collection with very good taste.</p>
            <div className="recipes-grid">
                {favorites.map((favorite) => (
                    <FavoriteCard
                        key={favorite.id}
                        favorite={favorite}
                        isCooked={cookedIds.includes(favorite.id)}
                        onRemoveFavorite={onRemoveFavorite}
                    />
                ))}
            </div>
        </section>
    )
}

export default FavoritesGrid