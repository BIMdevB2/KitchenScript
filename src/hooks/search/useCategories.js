import { getCategories } from "../../api/searchApi.js";
import { useFetch } from "../../shared/hooks/useFetch.js";

export function useCategories() {
    // getCategories est stable : un seul chargement, à l'ouverture de la page
    const { data, loading, error } = useFetch(getCategories);

    return { categories: data, loading, error };
}