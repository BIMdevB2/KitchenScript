import { useEffect, useMemo } from "react";
import { mockCookedIds, mockFavoriteIds } from "../../mocks/favorites.js";
import { useLocalStorage } from "../../shared/hooks/useLocalStorage.js";

const legacyFavoriteIds = new Set(mockFavoriteIds.map(String));
const legacyCookedIds = new Set(mockCookedIds.map(String));

function withoutLegacyIds(ids, legacyIds) {
    return ids.filter((id) => !legacyIds.has(String(id)));
}

export function useUserRecipeIds() {
    const [storedFavoriteIds, setStoredFavoriteIds] = useLocalStorage("favorites", []);
    const [storedCookedIds, setStoredCookedIds] = useLocalStorage("cooked", []);

    const favoriteIds = useMemo(
        () => withoutLegacyIds(storedFavoriteIds, legacyFavoriteIds),
        [storedFavoriteIds],
    );
    const cookedIds = useMemo(
        () => withoutLegacyIds(storedCookedIds, legacyCookedIds),
        [storedCookedIds],
    );

    useEffect(() => {
        if (favoriteIds.length !== storedFavoriteIds.length) {
            setStoredFavoriteIds(favoriteIds);
        }
    }, [favoriteIds, setStoredFavoriteIds, storedFavoriteIds]);

    useEffect(() => {
        if (cookedIds.length !== storedCookedIds.length) {
            setStoredCookedIds(cookedIds);
        }
    }, [cookedIds, setStoredCookedIds, storedCookedIds]);

    return {
        favoriteIds,
        setFavoriteIds: setStoredFavoriteIds,
        cookedIds,
        setCookedIds: setStoredCookedIds,
    };
}
