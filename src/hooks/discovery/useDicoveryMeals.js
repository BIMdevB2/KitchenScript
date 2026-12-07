// src/hooks/discovery/useDiscoveryMeals.js
import { useCallback } from "react";
import {
    getMealCardsByCategory,
    getRandomMealCards,
} from "../../api/discoveryApi";
import { useFetch } from "../../shared/hooks/useFetch";

export function useDiscoveryMeals(selectedCategory = "", limit = 6) {
    const fetcher = useCallback(() => {
        if (selectedCategory) {
            return getMealCardsByCategory(selectedCategory, limit);
        }
        return getRandomMealCards(limit);
    }, [selectedCategory, limit]);

    const { data: meals, loading, error } = useFetch(fetcher, [
        selectedCategory,
        limit,
    ]);

    return { meals, loading, error };
}