import { useCallback } from "react";
import { getCategories } from "../../api/discoveryApi.js";
import { useFetch } from "../../shared/hooks/useFetch.js";

export function useCategories() {
    const fetcher = useCallback(() => getCategories(), []);
    const { data: categories, loading, error } = useFetch(fetcher, []);

    return { categories, loading, error };
}