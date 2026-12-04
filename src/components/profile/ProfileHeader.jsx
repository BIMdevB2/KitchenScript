function ProfileHeader({ user, favoriteCount, cookedCount }) {

    const firstname = user.name.split(" ")[0]

    return <header>
        <div>
            <h1>Hello, {firstname}.</h1>
            <p>{user.email}</p>
        </div>
        <div>
            <p>{favoriteCount}</p>
            <p>{cookedCount}</p>
        </div>
    </header>
}

export default ProfileHeader
