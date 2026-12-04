// src/components/discovery/DiscoveryMealGrid.jsx
import { useDiscoveryMeals } from "../../hooks/discovery/useDicoveryMeals";
import RecipeCard from "./RecipeCard";

function DiscoveryMealGrid({ selectedCategory = "", limit = 6, onSelectMeal }) {
  const { meals, loading, error } = useDiscoveryMeals(selectedCategory, limit);

  if (loading) {
    return <p>Chargement des recettes…</p>;
  }

  if (error) {
    return <p role="alert">Erreur : {error}</p>;
  }

  if (meals.length === 0) {
    return <p>Aucune recette trouvée.</p>;
  }

  return (
    <section aria-label={selectedCategory ? `Recettes ${selectedCategory}` : "Recettes aléatoires"}>
      <div className="meals-grid">
        {meals.map((meal) => (
          <RecipeCard
            key={meal.id}
            meal={meal}
            onSelectMeal={onSelectMeal}
          />
        ))}
      </div>
    </section>
  );
}

export default DiscoveryMealGrid;