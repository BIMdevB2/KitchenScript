import styles from "../../assets/css/search/SearchHeader.module.css"

function SearchHeader() {
    return (
        <header className="mb-4">
            <p className={`${styles.eyebrow} text-uppercase mb-0`}>Find your next favorite</p>
            <h1 className={`${styles.title} my-2`}>What sounds good?</h1>
            <p className={`${styles.text} mb-0`}>A craving, an ingredient, a little inspiration. Start anywhere.</p>
        </header>
    )
}

export default SearchHeader