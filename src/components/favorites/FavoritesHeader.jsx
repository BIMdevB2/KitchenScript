import styles from "./FavoritesHeader.module.css"

function FavoritesHeader({ savedCount }) {
    return (
        <header className={styles.header}>
            <div className={styles.intro}>
                <p className={styles.eyebrow}>Your personal cookbook</p>
                <h1 className={styles.title}>Keep the good ones close.</h1>
                <p className={styles.text}>The recipes you love, saved for another delicious day.</p>
            </div>
            <p className={styles.count}>
                <strong className={styles.countNumber}>{String(savedCount).padStart(2, "0")}</strong>
                <span className={styles.countLabel}>recipes saved</span>
            </p>
        </header>
    )
}

export default FavoritesHeader