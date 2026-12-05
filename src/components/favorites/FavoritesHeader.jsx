function FavoritesHeader({ savedCount }) {
    return (
        <header className="recipes-page__header favorites-header">
            <div>
                <p className="recipes-eyebrow">Your personal cookbook</p>
                <h1>Keep the good ones close.</h1>
                <p>The recipes you love, saved for another delicious day.</p>
            </div>
            <p className="favorites-header__count">
                <strong>{String(savedCount).padStart(2, "0")}</strong>
                <span>recipes saved</span>
            </p>
        </header>
    )
}

export default FavoritesHeader