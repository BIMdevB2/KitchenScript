import { Link } from "react-router";
import { useUserRecipeIds } from "../../hooks/favorites/useUserRecipeIds.js";
import { useRequireLogin } from "../../hooks/auth/useRequireLogin.js";
import styles from "../../assets/css/discovery/RecipeCard.module.css";

function RecipeCard({ meal, onSelectMeal }) {
  const { favoriteIds, setFavoriteIds, cookedIds } = useUserRecipeIds();
  const requireLogin = useRequireLogin();

  if (!meal) return null;

  const liked = favoriteIds.includes(meal.id);
  const isCooked = cookedIds.includes(meal.id);

  function handleToggleLike(e) {
    e.stopPropagation();
    if (!liked && !requireLogin()) return;

    const updatedFavoriteIds = liked
      ? favoriteIds.filter((id) => id !== meal.id)
      : [...favoriteIds, meal.id];

    localStorage.setItem("favorites", JSON.stringify(updatedFavoriteIds));
    setFavoriteIds(updatedFavoriteIds);
  }

  return (
    <article className={`${styles.card} recipe-card-hover`} onClick={() => onSelectMeal?.(meal.id)}>
      <div className={styles.imageWrap}>
        <img src={meal.image} alt={meal.name} />
        {isCooked && <span className={styles.cookedBadge}>✓ Done</span>}
        <button
          type="button"
          className={styles.heart}
          aria-label={liked ? "Retirer des favoris" : "Ajouter aux favoris"}
          aria-pressed={liked}
          onClick={handleToggleLike}
        >
          <i className={liked ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
        </button>
      </div>

      <div className={styles.body}>
        <div className={styles.tags}>
          {meal.category && <span className={styles.tagCategory}>{meal.category}</span>}
          {meal.time && <span className={styles.tagTime}>{meal.time} min</span>}
        </div>
        <h3>{meal.name}</h3>
        <p>{meal.description}</p>
        <Link to={`/recipes/${meal.id}`} className={styles.cta}>
          View Recipe
        </Link>
      </div>
    </article>
  );
}

export default RecipeCard;