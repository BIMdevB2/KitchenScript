function FavoritesTabs({ activeTab, allCount, cookedCount, onChangeTab }) {
    return (
        <div className="favorites-tabs">
            <button
                type="button"
                className={`favorites-tabs__tab ${activeTab === "all" ? "is-active" : ""}`}
                aria-pressed={activeTab === "all"}
                onClick={() => onChangeTab("all")}
            >
                All favorites ({allCount})
            </button>
            <button
                type="button"
                className={`favorites-tabs__tab ${activeTab === "cooked" ? "is-active" : ""}`}
                aria-pressed={activeTab === "cooked"}
                onClick={() => onChangeTab("cooked")}
            >
                Cooked ({cookedCount})
            </button>
        </div>
    )
}

export default FavoritesTabs