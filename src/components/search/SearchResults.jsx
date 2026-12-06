import SearchCard from "./SearchCard.jsx"

function SearchResults({
    meals,
    countLabel,
    hasMore,
    loading,
    error,
    loadingMore,
    moreError,
    onShowMore,
}) {
    if (loading) {
        return <p role="status">Loading recipes . . .</p>
    }

    if (error) {
        return <p role="alert">{error}</p>
    }

    if (meals.length === 0) {
        return <p>No recipes found.</p>
    }

    return (
        <section>
            <h2>The whole recipe book</h2>
            <p>{countLabel} recipes · A little of everything</p>

            <div>
                {meals.map((meal) => (
                    <SearchCard key={meal.id} meal={meal} />
                ))}
            </div>

            {moreError && <p role="alert">{moreError}</p>}

            {hasMore && (
                <button type="button" disabled={loadingMore} onClick={onShowMore}>
                    {loadingMore ? "Loading . . ." : "Search more"}
                </button>
            )}
        </section>
    )
}

export default SearchResults