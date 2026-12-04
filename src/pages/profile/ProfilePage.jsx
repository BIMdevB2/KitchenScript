import ProfileFavoriteRecipes from "../../components/profile/ProfileFavoriteRecipes"
import ProfileHeader from "../../components/profile/ProfileHeader"
import ProfileRecipeList from "../../components/profile/ProfileRecipeList"
import useProfile from "../../hooks/profile/useProfile"
import PageNotFound from "../error/PageNotFound"
import { favoriteRecipes, cookingHistory } from "../../mocks/favorites"
import { useParams } from "react-router"

function ProfilePage() {

    const { id } = useParams()
    const { loading, user, errors } = useProfile(id)

    if (loading) return <p role="alert">Loading . . .</p>
    if (errors) return <p role="status">Error: {errors}</p>
    if (!user) return <PageNotFound />

    return (
        <section className="profile-page">
            <p className="profile-page__eyebrow">Your little corner of the kitchen</p>
            <ProfileHeader 
                user={user} 
                favoriteCount={favoriteRecipes.length} 
                cookedCount={cookingHistory.length} 
            />
            <ProfileFavoriteRecipes recipes={favoriteRecipes} />
            <ProfileRecipeList recipes={cookingHistory} />
        </section>
    )
}

export default ProfilePage