import { useCallback, useState } from "react";
import { getFavoriteMeals } from "../../api/favoritesApi.js";
import { useFetch } from "../../shared/hooks/useFetch.js";

export function useFavoriteMeals(ids) {
    // Ids au moment où la page s'ouvre : c'est avec eux qu'on charge, une seule fois
    const [initialIds] = useState(ids);

    const fetcher = useCallback(() => getFavoriteMeals(initialIds), [initialIds]);
    const { data, loading, error } = useFetch(fetcher, [initialIds]);

    // Retirer un favori filtre la liste déjà chargée, sans nouvel appel API
    const meals = data.filter((meal) => ids.includes(meal.id));

    return { meals, loading, error };
}