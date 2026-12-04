// src/components/discovery/RecipeCard.jsx
function RecipeCard({ meal, onSelectMeal }) {
  if (!meal) return null;

  return (
    <article
      className="meal-card"
      onClick={() => onSelectMeal?.(meal.id)}
    >
      <img src={meal.image} alt={meal.name} />
      <h3>{meal.name}</h3>
      <p>{meal.description}</p>
    </article>
  );
}

export default RecipeCard;