import { useCategories } from "../../hooks/search/useCategories.js"
import { useRecipeSearch } from "../../hooks/search/useRecipeSearch.js"
import SearchHeader from "../../components/search/SearchHeader.jsx"
import SearchFilters from "../../components/search/SearchFilters.jsx"
import SearchResults from "../../components/search/SearchResults.jsx"

function SearchPage() {
    const { categories } = useCategories()
    const {
        meals,
        countLabel,
        hasMore,
        loading,
        error,
        loadingMore,
        moreError,
        search,
        reset,
        showMore,
    } = useRecipeSearch()

    return (
        <section>
            <SearchHeader />
            <SearchFilters
                categories={categories}
                onSearch={search}
                onReset={reset}
            />
            <SearchResults
                meals={meals}
                countLabel={countLabel}
                hasMore={hasMore}
                loading={loading}
                error={error}
                loadingMore={loadingMore}
                moreError={moreError}
                onShowMore={showMore}
            />
            <p>You've reached the end. Your next favorite is up there.</p>
        </section>
    )
}

export default SearchPage