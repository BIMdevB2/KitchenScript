function ProfileHeader({ user, favoriteCount, cookedCount }) {

    const firstname = user.name.split(" ")[0]

    return (
        <header className="profile-header">
            <div className="profile-header__intro">
                <p className="profile-header__eyebrow">Your little corner of the kitchen</p>
                <h1>Hello, {firstname}.</h1>
                <p className="profile-header__email">{user.email}</p>
                <p className="profile-header__note">Your recipes, favorites and kitchen diary.</p>
            </div>
            <dl className="profile-header__stats">
                <div>
                    <dd>{String(favoriteCount).padStart(2, "0")}</dd>
                    <dt>Favorites</dt>
                </div>
                <div>
                    <dd>{String(cookedCount).padStart(2, "0")}</dd>
                    <dt>Recipes cooked</dt>
                </div>
            </dl>
        </header>
    )
}

export default ProfileHeader
