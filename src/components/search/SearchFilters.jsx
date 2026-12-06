import { useState } from "react"

function SearchFilters({ categories, onSearch, onReset }) {
    // Valeurs en cours de saisie : elles ne sont appliquées qu'au clic sur "Search recipes"
    const [text, setText] = useState("")
    const [category, setCategory] = useState("")

    function handleSubmit(event) {
        event.preventDefault()
        onSearch(text, category)
    }

    function handleReset() {
        setText("")
        setCategory("")
        onReset()
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                <input
                    type="search"
                    aria-label="Search recipes"
                    placeholder="Search recipes, ingredients, or a little inspiration…"
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                />
            </div>

            <select
                aria-label="Category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
            >
                <option value="">All categories</option>
                {categories.map((name) => (
                    <option key={name} value={name}>{name}</option>
                ))}
            </select>

            <button type="submit">Search recipes</button>
            <button type="button" onClick={handleReset}>Reset</button>
        </form>
    )
}

export default SearchFilters