import ProfileFavoriteRecipes from "../../components/profile/ProfileFavoriteRecipes"
import ProfileHeader from "../../components/profile/ProfileHeader"
import ProfileRecipeList from "../../components/profile/ProfileRecipeList"

function ProfilePage() {
    return (
        <section>
            <h1>Profil</h1>
            <ProfileHeader />
            <ProfileFavoriteRecipes />
            <ProfileRecipeList />
        </section>
    )
}

export default ProfilePage