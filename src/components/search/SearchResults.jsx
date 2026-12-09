import SearchCard from "./SearchCard.jsx"
import styles from "../../assets/css/search/SearchResults.module.css"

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
        return <p className={`${styles.status} text-center py-5 mb-0`} role="status">Loading recipes . . .</p>
    }

    if (error) {
        const message = typeof error === "string" ? error : error.message;
        return <p className={`${styles.error} text-center py-5 mb-0`} role="alert">{message}</p>
    }

    if (meals.length === 0) {
        return <p className={`${styles.status} text-center py-5 mb-0`}>No recipes found.</p>
    }

    return (
        <section>
            <h2 className={`${styles.title} fs-4 mb-1`}>The whole recipe book</h2>
            <p className={`${styles.count} mb-4`}>{countLabel} recipes · A little of everything</p>

            <div className={styles.grid}>
                {meals.map((meal) => (
                    <SearchCard key={meal.id} meal={meal} />
                ))}
            </div>

            {moreError && <p className={`${styles.error} text-center mt-3 mb-0`} role="alert">{moreError}</p>}

            {hasMore && (
                <button
                    className={`${styles.more} d-block mx-auto mt-4 border-0 rounded-3 px-4 py-2`}
                    type="button"
                    disabled={loadingMore}
                    onClick={onShowMore}
                >
                    {loadingMore ? "Loading . . ." : "Search more"}
                </button>
            )}
        </section>
    )
}

export default SearchResults