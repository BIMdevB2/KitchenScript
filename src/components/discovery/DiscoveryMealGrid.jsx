import { useEffect } from "react";
import { useDiscoveryMeals } from "../../hooks/discovery/useDicoveryMeals";
import RecipeCard from "./RecipeCard";
import styles from "../../assets/css/discovery/DiscoveryMealGrid.module.css";

function DiscoveryMealGrid({ selectedCategory = "", limit = 6, onSelectMeal, onServerError }) {
  const { meals, loading, error } = useDiscoveryMeals(selectedCategory, limit);

  useEffect(() => {
    if (error?.status >= 500) {
      onServerError?.();
    }
  }, [error, onServerError]);

  if (loading) {
    return <p>Chargement des recettes…</p>;
  }

  if (error) {
    if (error?.status >= 500) return null;
    return <p>Erreur : {typeof error === "string" ? error : error.message}</p>;
  }

    if (meals.length === 0) {
        return <p>No recipes found</p>;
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