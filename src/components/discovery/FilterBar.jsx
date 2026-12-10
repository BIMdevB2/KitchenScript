import { useState, useRef, useLayoutEffect, useEffect } from "react";
import { useCategories } from "../../hooks/discovery/useCategories";
import styles from "../../assets/css/discovery/FilterBar.module.css";

function FilterBar({ selectedCategory, onSelectCategory, onServerError }) {
    const { categories, loading, error } = useCategories();
    const listRef = useRef(null);
    const [expanded, setExpanded] = useState(false);
    const [rowHeight, setRowHeight] = useState(0);
    const [hasOverflow, setHasOverflow] = useState(false);

    useEffect(() => {
        if (error?.status >= 500) {
            onServerError?.();
        }
    }, [error, onServerError]);

    // Mesure la hauteur d'une ligne et vérifie s'il y a une 2e ligne
    useLayoutEffect(() => {
        const el = listRef.current;
        if (!el) return;

        function measure() {
            const first = el.firstElementChild;
            if (!first) return;
            const h = first.offsetHeight;
            setRowHeight(h);
            setHasOverflow(el.scrollHeight > h + 1);
        }

        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, [categories, loading, error]);

    if (loading) {
        return <p>Categories are charging ...</p>;
    }
    if (error) {
        if (error?.status >= 500) return null;
        return <p>Erreur : {typeof error === "string" ? error : error.message}</p>;
    }

    return (
        <div className={` ${styles.buttonsDiv}`}>
            <div
            ref={listRef}
            className={!expanded ? styles.collapsed : ""}
            style={!expanded && rowHeight ? { maxHeight: rowHeight, overflow: "hidden" } : undefined}
            >
                <button
                    type="button"
                    onClick={() => onSelectCategory("")}
                    aria-pressed={!selectedCategory}
                >
                    All recipes
                </button>
                {categories.map((category) => (
                    <button
                        key={category.id}
                        type="button"
                        onClick={() => onSelectCategory(category.name)}
                        aria-pressed={selectedCategory === category.name}
                    >
                        {category.name}
                    </button>
                ))}

                {hasOverflow && (
                    <button
                    type="button"
                    className={styles.toggle}
                    style={!expanded ? { position: "absolute", top: 0, right: 0, height: rowHeight } : undefined}
                    onClick={() => setExpanded((prev) => !prev)}
                    aria-expanded={expanded}
                    >
                    {expanded ? "Less" : "More"}
                    </button>
                )}
            </div>
        </div>
    );
}

export default FilterBar;