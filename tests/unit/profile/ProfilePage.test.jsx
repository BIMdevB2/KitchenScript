import { render, screen } from "@testing-library/react"
import { MemoryRouter, Route, Routes } from "react-router"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import useProfile from "../../../src/hooks/profile/useProfile"
import { useFavoriteMeals } from "../../../src/hooks/favorites/useFavoriteMeals"
import { useUserRecipeIds } from "../../../src/hooks/favorites/useUserRecipeIds"
import ProfilePage from "../../../src/pages/profile/ProfilePage"
import { user } from "./mock/user"

vi.mock("../../../src/hooks/profile/useProfile", () => ({
    default: vi.fn(),
}))

vi.mock("../../../src/hooks/favorites/useFavoriteMeals", () => ({
    useFavoriteMeals: vi.fn(),
}))

vi.mock("../../../src/hooks/favorites/useUserRecipeIds", () => ({
    useUserRecipeIds: vi.fn(),
}))

function renderProfilePage() {
    return render(
        <MemoryRouter initialEntries={["/profile"]}>
            <Routes>
                <Route path="/profile" element={<ProfilePage />} />
            </Routes>
        </MemoryRouter>,
    )
}

beforeEach(() => {
    vi.mocked(useUserRecipeIds).mockReturnValue({
        favoriteIds: [],
        cookedIds: [],
    })
    vi.mocked(useFavoriteMeals).mockReturnValue({
        meals: [],
        loading: false,
        error: null,
    })
})

afterEach(() => {
    vi.clearAllMocks()
})

describe("ProfilePage", () => {
    it("shows a loading message while the profile is loading", () => {
        vi.mocked(useProfile).mockReturnValue({
            loading: true,
            user: null,
            errors: null,
        })

        renderProfilePage()

        expect(screen.getByRole("alert")).toHaveTextContent("Loading")
    })

    it("shows the profile error when loading fails", () => {
        vi.mocked(useProfile).mockReturnValue({
            loading: false,
            user: null,
            errors: "Profile unavailable",
        })

        renderProfilePage()

        expect(screen.getByRole("status")).toHaveTextContent("Profile unavailable")
    })

    it("renders the not-found page when no user is returned", () => {
        vi.mocked(useProfile).mockReturnValue({
            loading: false,
            user: null,
            errors: null,
        })

        renderProfilePage()

        expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument()
    })

    it("loads the route user and renders the profile sections", () => {
        vi.mocked(useProfile).mockReturnValue({
            loading: false,
            user,
            errors: null,
        })

        renderProfilePage()

        expect(screen.getByRole("heading", { name: "Hello, Jane." })).toBeInTheDocument()
        expect(screen.getByRole("heading", { name: "Your favorites, on repeat." })).toBeInTheDocument()
        expect(screen.getByRole("heading", { name: "Your kitchen diary" })).toBeInTheDocument()
        expect(screen.getByText("No favorites yet. Save a recipe to see it here.")).toBeInTheDocument()
        expect(screen.getByText("No cooked recipes yet. Mark a recipe as cooked to see it here.")).toBeInTheDocument()
    })

    it("renders the user's saved and cooked recipes instead of sample cards", () => {
        vi.mocked(useProfile).mockReturnValue({
            loading: false,
            user,
            errors: null,
        })
        vi.mocked(useUserRecipeIds).mockReturnValue({
            favoriteIds: ["101"],
            cookedIds: ["202"],
        })
        vi.mocked(useFavoriteMeals).mockReturnValue({
            meals: [
                { id: "101", title: "Saved soup", image: "/soup.jpg", category: "Soup" },
                { id: "202", title: "Cooked curry", image: "/curry.jpg", instructions: "Simmer gently." },
            ],
            loading: false,
            error: null,
        })

        renderProfilePage()

        expect(screen.getByRole("heading", { name: "Saved soup" })).toBeInTheDocument()
        expect(screen.getByRole("heading", { name: "Cooked curry" })).toBeInTheDocument()
        expect(screen.getAllByText("01")).toHaveLength(2)
        expect(screen.getAllByRole("link", { name: /view recipe/i }).map((link) => link.getAttribute("href"))).toEqual([
            "/recipes/101",
            "/recipes/202",
        ])
    })

    it("shows at most three favorite cards while keeping the full favorite count", () => {
        const favoriteIds = ["101", "102", "103", "104"]
        const meals = favoriteIds.map((id) => ({
            id,
            title: `Recipe ${id}`,
            image: `/recipe-${id}.jpg`,
        }))

        vi.mocked(useProfile).mockReturnValue({
            loading: false,
            user,
            errors: null,
        })
        vi.mocked(useUserRecipeIds).mockReturnValue({
            favoriteIds,
            cookedIds: [],
        })
        vi.mocked(useFavoriteMeals).mockReturnValue({
            meals,
            loading: false,
            error: null,
        })

        renderProfilePage()

        expect(screen.getAllByRole("article")).toHaveLength(3)
        expect(screen.getByRole("heading", { name: "Recipe 103" })).toBeInTheDocument()
        expect(screen.queryByRole("heading", { name: "Recipe 104" })).not.toBeInTheDocument()
        expect(screen.getByText("04")).toBeInTheDocument()
    })

    it("renders ServerErrorPage when profile loading fails with a 500 error", () => {
        vi.mocked(useProfile).mockReturnValue({
            loading: false,
            user: null,
            errors: { status: 500, message: "Server error" },
        })

        renderProfilePage()

        expect(screen.getByRole("heading", { level: 1, name: "500" })).toBeInTheDocument()
        expect(screen.getByRole("button", { name: /try again/i })).toBeInTheDocument()
    })

    it("renders ServerErrorPage when loading favorite or cooked recipes fails with a 500 error", () => {
        vi.mocked(useProfile).mockReturnValue({
            loading: false,
            user,
            errors: null,
        })
        vi.mocked(useFavoriteMeals).mockReturnValue({
            meals: [],
            loading: false,
            error: { status: 500, message: "Server error" },
        })

        renderProfilePage()

        expect(screen.getByRole("heading", { level: 1, name: "500" })).toBeInTheDocument()
        expect(screen.getByRole("button", { name: /try again/i })).toBeInTheDocument()
    })
})
