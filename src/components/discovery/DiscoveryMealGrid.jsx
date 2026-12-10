import { useDiscoveryMeals } from "../../hooks/discovery/useDicoveryMeals";
import RecipeCard from "./RecipeCard";
import styles from "../../assets/css/discovery/DiscoveryMealGrid.module.css";

function DiscoveryMealGrid({ selectedCategory = "", limit = 6, onSelectMeal }) {
    const { meals, loading, error } = useDiscoveryMeals(selectedCategory, limit);

    if (loading) {
        return <p>Recipes are being prepared . . .</p>;
    }

    if (error) {
        return <p>Error : {error}</p>;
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
