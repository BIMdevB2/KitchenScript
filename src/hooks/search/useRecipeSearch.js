import { useCallback, useState } from "react";
import {
    ALPHABET,
    getMealsByLetter,
    searchMealsByName,
    getMealRefsByCategory,
    getMealsByIds,
} from "../../api/searchApi.js";
import { useFetch } from "../../shared/hooks/useFetch.js";

const PAGE_SIZE = 9;
const NO_FILTERS = { text: "", category: "" };
const EMPTY_PAGE = { meals: [], cursor: null };

 /* Une "page" = { meals, cursor }. Le curseur dit où reprendre pour "search more" :
 - liste initiale : l'index de la prochaine lettre
 - catégorie seule : les références (id, titre) pas encore chargées
 - recherche par nom : null (tout est déjà en mémoire) */

 // Liste initiale : charge les lettres à partir de fromIndex jusqu'à avoir de quoi remplir une page
async function loadInitialPage(fromIndex = 0) {
    const meals = [];
    let index = fromIndex;

    while (index < ALPHABET.length && meals.length < PAGE_SIZE) {
        meals.push(...(await getMealsByLetter(ALPHABET[index])));
        index += 1;
    }

    return { meals, cursor: index < ALPHABET.length ? index : null };
}

// Catégorie seule : on ne récupère les détails que d'une page de références à la fois
async function loadCategoryPage(refs) {
    const meals = await getMealsByIds(refs.slice(0, PAGE_SIZE).map((ref) => ref.id));
    const rest = refs.slice(PAGE_SIZE);

    return { meals, cursor: rest.length > 0 ? rest : null };
}

async function loadFirstPage({ text, category }) {
    if (text) {
        const meals = await searchMealsByName(text);
        // Le filtre par catégorie se fait en local sur les résultats
        return {
            meals: category ? meals.filter((meal) => meal.category === category) : meals,
            cursor: null,
        };
    }

    if (category) {
        return loadCategoryPage(await getMealRefsByCategory(category));
    }

    return loadInitialPage();
}

function loadNextPage({ text, category }, cursor) {
    return category && !text ? loadCategoryPage(cursor) : loadInitialPage(cursor);
}

export function useRecipeSearch(initialText = "") {
    // Filtres appliqués au clic
    const [filters, setFilters] = useState(() => ({
        ...NO_FILTERS,
        text: initialText.trim(),
    }));
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

    // Pages ajoutées par "search more", rattachées aux filtres pour lesquels elles ont été chargées
    const [more, setMore] = useState({ filters: null, meals: [], cursor: null });
    const [loadingMore, setLoadingMore] = useState(false);
    const [moreError, setMoreError] = useState(null);

    const fetcher = useCallback(() => loadFirstPage(filters), [filters]);
    const { data, loading, error } = useFetch(fetcher, [filters]);

    // useFetch démarre avec [] avant la première réponse
    const firstPage = Array.isArray(data) ? EMPTY_PAGE : data;
    const extra = more.filters === filters ? more : null;

    const meals = [...firstPage.meals, ...(extra?.meals ?? [])];
    const cursor = extra ? extra.cursor : firstPage.cursor;
    const shownMeals = meals.slice(0, visibleCount);
    const hasMore = meals.length > visibleCount || cursor !== null;

    function applyFilters(next) {
        // Mêmes filtres : on garde l'objet, donc pas de nouvel appel API
        setFilters((previous) =>
            previous.text === next.text && previous.category === next.category ? previous : next
        );
        setVisibleCount(PAGE_SIZE);
        setMoreError(null);
    }

    function search(text, category) {
        applyFilters({ text: text.trim(), category });
    }

    function reset() {
        applyFilters(NO_FILTERS);
    }

    async function showMore() {
        if (loadingMore) return;

        const nextVisible = visibleCount + PAGE_SIZE;

        // Pas assez de recettes en mémoire : on charge la suite avant d'afficher
        if (meals.length < nextVisible && cursor !== null) {
            setLoadingMore(true);
            setMoreError(null);

            try {
                const nextPage = await loadNextPage(filters, cursor);
                setMore({
                    filters,
                    meals: [...(extra?.meals ?? []), ...nextPage.meals],
                    cursor: nextPage.cursor,
                });
            } catch (err) {
                setMoreError(err?.message || "Une erreur est survenue lors du chargement.");
                return;
            } finally {
                setLoadingMore(false);
            }
        }

        setVisibleCount(nextVisible);
    }

    return {
        meals: shownMeals,
        // 9+, 18+ … tant qu'il en reste, puis le nombre exact
        countLabel: `${shownMeals.length}${hasMore ? "+" : ""}`,
        hasMore,
        loading,
        error,
        loadingMore,
        moreError,
        search,
        reset,
        showMore,
    };
}