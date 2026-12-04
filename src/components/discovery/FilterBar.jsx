// src/components/discovery/FilterBar.jsx
import { useCategories } from "../../hooks/discovery/useCategories";

function FilterBar({ selectedCategory, onSelectCategory }) {
    const { categories, loading, error } = useCategories();

    if (loading) {
        return <p>Chargement des catégories…</p>;
    }

    if (error) {
        return <p role="alert">Erreur : {error}</p>;
    }

    return (
        <div role="group" aria-label="Filtres par catégorie">
            <button
                type="button"
                onClick={() => onSelectCategory("")}
                aria-pressed={selectedCategory === ""}
            >
                Toutes (aléatoire)
            </button>

            {categories.map((category) => (
                <button
                    key={category.id}
                    type="button"
                    onClick={() => onSelectCategory(category.name)}
                    aria-pressed={selectedCategory === category.name}
                >
                    {category.name}
                </button>
            ))}
        </div>
    );
}

export default FilterBar;