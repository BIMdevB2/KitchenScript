import { useCallback } from "react";
import { getRandomMealCards } from "../../api/discoveryApi.js";
import { useFetch } from "../../shared/hooks/useFetch.js";

export function useRandomMeals(count = 6) {
  const fetcher = useCallback(() => getRandomMealCards(count), [count]);
  const { data: meals, loading, error } = useFetch(fetcher, [count]);

  return { meals, loading, error };
}