import { useState } from "react"
import { useLocalStorage } from "../../shared/hooks/useLocalStorage.js"
import { useFavoriteMeals } from "../../hooks/favorites/useFavoriteMeals.js"
import { mockFavoriteIds, mockCookedIds } from "../../mocks/favorites.js"
import FavoritesHeader from "../../components/favorites/FavoritesHeader.jsx"
import FavoritesTabs from "../../components/favorites/FavoritesTabs.jsx"
import FavoritesGrid from "../../components/favorites/FavoritesGrid.jsx"

function FavoritesPage() {
    const [favoriteIds, setFavoriteIds] = useLocalStorage("favorites", mockFavoriteIds)
    const [cookedIds] = useLocalStorage("cooked", mockCookedIds)
    const [activeTab, setActiveTab] = useState("all")
    const { meals, loading, error } = useFavoriteMeals(favoriteIds)

    function removeFavorite(id) {
        setFavoriteIds((previous) => previous.filter((favoriteId) => favoriteId !== id))
    }

    const cookedMeals = meals.filter((meal) => cookedIds.includes(meal.id))
    const shownMeals = activeTab === "cooked" ? cookedMeals : meals
    const emptyMessage = activeTab === "cooked"
        ? "You haven't cooked any of your favorites yet."
        : "No favorites yet. Tap the heart on a recipe to save it."

    return (
        <section className="favorites-page">
            <FavoritesHeader savedCount={meals.length} />
            <FavoritesTabs
                activeTab={activeTab}
                allCount={meals.length}
                cookedCount={cookedMeals.length}
                onChangeTab={setActiveTab}
            />
            <FavoritesGrid
                favorites={shownMeals}
                cookedIds={cookedIds}
                loading={loading}
                error={error}
                emptyMessage={emptyMessage}
                onRemoveFavorite={removeFavorite}
            />
            <p className="favorites-page__footer">A good recipe is always worth coming back to.</p>
        </section>
    )
}

export default FavoritesPage