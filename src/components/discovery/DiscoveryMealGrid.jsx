// src/components/discovery/DiscoveryMealGrid.jsx
import { useDiscoveryMeals } from "../../hooks/discovery/useDicoveryMeals";
import RecipeCard from "./RecipeCard";
import styles from "./DiscoveryMealGrid.module.css";

function DiscoveryMealGrid({ selectedCategory = "", limit = 6, onSelectMeal }) {
  const { meals, loading, error } = useDiscoveryMeals(selectedCategory, limit);

  if (loading) {
    return <p>Chargement des recettes…</p>;
  }

  if (error) {
    return <p>Erreur : {error}</p>;
  }

  if (meals.length === 0) {
    return <p>Aucune recette trouvée.</p>;
  }

  return (
    <section>
      <div className={styles.grid}>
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