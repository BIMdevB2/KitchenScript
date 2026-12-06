import SearchHeader from "../../components/search/SearchHeader.jsx"
import SearchFilters from "../../components/search/SearchFilters.jsx"
import SearchResults from "../../components/search/SearchResults.jsx"

function SearchPage() {
    return (
        <section>
            <SearchHeader />
            <SearchFilters />
            <SearchResults />
        </section>
    )
}

export default SearchPage