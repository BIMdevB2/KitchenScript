import { renderHook, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import { useUserRecipeIds } from "../../../src/hooks/favorites/useUserRecipeIds"

afterEach(() => {
    localStorage.clear()
})

describe("useUserRecipeIds", () => {
    it("starts with empty collections for a new user", () => {
        const { result } = renderHook(() => useUserRecipeIds())

        expect(result.current.favoriteIds).toEqual([])
        expect(result.current.cookedIds).toEqual([])
    })

    it("removes legacy sample ids but keeps the user's saved ids", async () => {
        localStorage.setItem("favorites", JSON.stringify(["52772", "user-favorite"]))
        localStorage.setItem("cooked", JSON.stringify(["52977", "user-cooked"]))

        const { result } = renderHook(() => useUserRecipeIds())

        expect(result.current.favoriteIds).toEqual(["user-favorite"])
        expect(result.current.cookedIds).toEqual(["user-cooked"])
        await waitFor(() => {
            expect(JSON.parse(localStorage.getItem("favorites"))).toEqual(["user-favorite"])
            expect(JSON.parse(localStorage.getItem("cooked"))).toEqual(["user-cooked"])
        })
    })
})
