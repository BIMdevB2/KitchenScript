import { useSearchParams } from "react-router"
import { useCategories } from "../../hooks/search/useCategories.js"
import { useRecipeSearch } from "../../hooks/search/useRecipeSearch.js"
import SearchHeader from "../../components/search/SearchHeader.jsx"
import SearchFilters from "../../components/search/SearchFilters.jsx"
import SearchResults from "../../components/search/SearchResults.jsx"
import ServerErrorPage from "../error/ServerErrorPage.jsx"
import styles from "../../assets/css/search/SearchPage.module.css"

function SearchPage() {
    const [searchParams] = useSearchParams()
    const initialText = (searchParams.get("q") ?? "").trim()
    const { categories, error: categoriesError } = useCategories()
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
    } = useRecipeSearch(initialText)

    if (error?.status >= 500 || categoriesError?.status >= 500) {
        return <ServerErrorPage />
    }

    return (
        <section className={styles.page}>
            <SearchHeader />
            <SearchFilters
                categories={categories}
                initialText={initialText}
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
            <p className={`${styles.footer} text-center text-uppercase mt-5 mb-0`}>
                You've reached the end. Your next favorite is up there.
            </p>
        </section>
    )
}

export default SearchPage