import { useState } from "react"
import { useLocalStorage } from "../../shared/hooks/useLocalStorage.js"
import { useFavoriteMeals } from "../../hooks/favorites/useFavoriteMeals.js"
import { mockFavoriteIds, mockCookedIds } from "../../mocks/favorites.js"
import FavoritesHeader from "../../components/favorites/FavoritesHeader.jsx"
import FavoritesTabs from "../../components/favorites/FavoritesTabs.jsx"
import FavoritesGrid from "../../components/favorites/FavoritesGrid.jsx"
import styles from "../../assets/css/favorites/FavoritesPage.module.css"

function toggleId(list, id) {
    return list.includes(id) ? list.filter((item) => item !== id) : [...list, id]
}

function FavoritesPage() {
    const [favoriteIds, setFavoriteIds] = useLocalStorage("favorites", mockFavoriteIds)
    const [cookedIds, setCookedIds] = useLocalStorage("cooked", mockCookedIds)
    const [activeTab, setActiveTab] = useState("all")

    // Listes figées à l'ouverture : une carte reste visible après un clic sur son cœur ou son "Done"
    const [initialFavoriteIds] = useState(favoriteIds)
    const [initialCookedIds] = useState(cookedIds)

    const { meals, loading, error } = useFavoriteMeals(
        [...new Set([...initialFavoriteIds, ...initialCookedIds])]
    )

    function toggleFavorite(id) {
        setFavoriteIds((previous) => toggleId(previous, id))
    }

    function toggleCooked(id) {
        setCookedIds((previous) => toggleId(previous, id))
    }

    const shownMeals = meals.filter((meal) =>
        (activeTab === "cooked" ? initialCookedIds : initialFavoriteIds).includes(meal.id)
    )
    const favoriteCount = meals.filter((meal) => favoriteIds.includes(meal.id)).length
    const cookedCount = meals.filter((meal) => cookedIds.includes(meal.id)).length
    const emptyMessage = activeTab === "cooked"
        ? "You haven't cooked any of your favorites yet."
        : "No favorites yet. Tap the heart on a recipe to save it."

    return (
        <section className={styles.page}>
            <FavoritesHeader savedCount={favoriteCount} />
            <FavoritesTabs
                activeTab={activeTab}
                allCount={favoriteCount}
                cookedCount={cookedCount}
                onChangeTab={setActiveTab}
            />
            <FavoritesGrid
                favorites={shownMeals}
                favoriteIds={favoriteIds}
                cookedIds={cookedIds}
                loading={loading}
                error={error}
                emptyMessage={emptyMessage}
                onToggleFavorite={toggleFavorite}
                onToggleCooked={toggleCooked}
            />
            <p className={styles.footer}>A good recipe is always worth coming back to.</p>
        </section>
    )
}

export default FavoritesPage