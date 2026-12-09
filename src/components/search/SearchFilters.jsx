import { useState } from "react"
import styles from "../../assets/css/search/SearchFilters.module.css"

function SearchFilters({ categories, onSearch, onReset, initialText = "" }) {
    // Valeurs en cours de saisie, non appliquée jusqu'au clic sur "Search recipes"
    const [text, setText] = useState(initialText)
    const [category, setCategory] = useState("")

    function handleSubmit(event) {
        event.preventDefault()
        onSearch(text, category)
    }

    function handleSearchText(event) {
        event.preventDefault()
        setText(event.target.value)
        onSearch(text, category)
    }

    function handleReset() {
        setText("")
        setCategory("")
        onReset()
    }

    return (
        <form
            className={`${styles.filters} d-flex flex-wrap align-items-center gap-3 p-3 rounded-4 mb-4`}
            onSubmit={handleSubmit}
        >
            <div className={`${styles.field} position-relative`}>
                <i
                    className={`${styles.icon} fa-solid fa-magnifying-glass position-absolute top-50 start-0 translate-middle-y ms-3 pe-none`}
                    aria-hidden="true"
                ></i>
                <input
                    className="form-control border-0 ps-5"
                    type="search"
                    aria-label="Search recipes"
                    placeholder="Search recipes, ingredients, or a little inspiration…"
                    value={text}
                    onChange={handleSearchText}
                />
            </div>

            <select
                className="form-select w-auto border-0"
                aria-label="Category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
            >
                <option value="">All categories</option>
                {categories.map((name) => (
                    <option key={name} value={name}>{name}</option>
                ))}
            </select>

            <button className={`${styles.search} border-0 rounded-3 px-4 py-2`} type="submit">
                Search recipes
            </button>
            <button className={`${styles.reset} border-0 rounded-3 px-4 py-2`} type="button" onClick={handleReset}>
                Reset
            </button>
        </form>
    )
}

export default SearchFilters