import ProfileFavoriteRecipes from "../../components/profile/ProfileFavoriteRecipes"
import ProfileHeader from "../../components/profile/ProfileHeader"
import ProfileRecipeList from "../../components/profile/ProfileRecipeList"
import useProfile from "../../hooks/profile/useProfile"
import { useUserRecipeIds } from "../../hooks/favorites/useUserRecipeIds.js"
import { useFavoriteMeals } from "../../hooks/favorites/useFavoriteMeals.js"
import NotFoundPage from "../error/NotFoundPage"
import { useParams } from "react-router"

function ProfilePage() {

    const { id } = useParams()
    const { loading, user, errors } = useProfile(id)
    const { favoriteIds, cookedIds } = useUserRecipeIds()
    const recipeIds = [...new Set([...favoriteIds, ...cookedIds].map(String))]
    const { meals, loading: recipesLoading, error: recipesError } = useFavoriteMeals(recipeIds)

    const favoriteRecipes = meals.filter((recipe) =>
        favoriteIds.some((favoriteId) => String(favoriteId) === String(recipe.id)),
    )
    const cookedRecipes = meals
        .filter((recipe) => cookedIds.some((cookedId) => String(cookedId) === String(recipe.id)))
        .map((recipe) => ({ ...recipe, cooked: true }))

    if (loading) return <p role="alert">Loading . . .</p>
    if (errors) return <p role="status">Error: {errors}</p>
    if (!user) return <NotFoundPage />

    return (
        <section className="profile-page">
            <p className="profile-page__eyebrow">Your little corner of the kitchen</p>
            <ProfileHeader 
                user={user} 
                favoriteCount={favoriteRecipes.length} 
                cookedCount={cookedRecipes.length} 
            />
            {recipesLoading ? (
                <p role="status">Loading your recipes . . .</p>
            ) : recipesError ? (
                <p role="alert">Error loading your recipes: {recipesError}</p>
            ) : (
                <>
                    <ProfileFavoriteRecipes recipes={favoriteRecipes.slice(0, 3)} />
                    <ProfileRecipeList recipes={cookedRecipes} />
                </>
            )}
        </section>
    )
}

export default ProfilePage