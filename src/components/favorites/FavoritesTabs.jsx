import styles from "../../assets/css/favorites/FavoritesTabs.module.css"

function FavoritesTabs({ activeTab, allCount, cookedCount, onChangeTab }) {
    return (
        <div className={styles.tabs}>
            <button
                type="button"
                className={`${styles.tab} ${activeTab === "all" ? styles.active : ""}`}
                aria-pressed={activeTab === "all"}
                onClick={() => onChangeTab("all")}
            >
                All favorites ({allCount})
            </button>
            <button
                type="button"
                className={`${styles.tab} ${activeTab === "cooked" ? styles.active : ""}`}
                aria-pressed={activeTab === "cooked"}
                onClick={() => onChangeTab("cooked")}
            >
                Cooked ({cookedCount})
            </button>
        </div>
    )
}

export default FavoritesTabs