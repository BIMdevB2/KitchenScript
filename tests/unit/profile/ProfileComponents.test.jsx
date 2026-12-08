import { render, screen, within } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { describe, expect, it } from "vitest"
import ProfileFavoriteRecipes from "../../../src/components/profile/ProfileFavoriteRecipes"
import ProfileHeader from "../../../src/components/profile/ProfileHeader"
import ProfileRecipeList from "../../../src/components/profile/ProfileRecipeList"
import { recipes } from "./mock/recipes"

describe("ProfileHeader", () => {
    it("shows the user's first name, email and profile counts", () => {
        render(
            <ProfileHeader
                user={{ name: "Jane Doe", email: "jane@example.com" }}
                favoriteCount={6}
                cookedCount={4}
            />,
        )

        expect(screen.getByRole("heading", { name: "Hello, Jane." })).toBeInTheDocument()
        expect(screen.getByText("jane@example.com")).toBeInTheDocument()
        expect(screen.getByText("06")).toBeInTheDocument()
        expect(screen.getByText("04")).toBeInTheDocument()
    })
})

describe("ProfileFavoriteRecipes", () => {
    it("renders recipe cards, tags and navigation links", () => {
        render(
            <MemoryRouter>
                <ProfileFavoriteRecipes recipes={recipes} />
            </MemoryRouter>,
        )

        expect(screen.getAllByRole("article")).toHaveLength(2)
        expect(screen.getByRole("heading", { name: "Tomato toast" })).toBeInTheDocument()
        expect(screen.getByText("Breakfast")).toBeInTheDocument()
        expect(screen.getByRole("link", { name: /view all/i })).toHaveAttribute("href", "/favorites")
        expect(screen.getAllByRole("link", { name: /view recipe/i })).toHaveLength(2)
    })
})

describe("ProfileRecipeList", () => {
    it("marks cooked recipes as done and leaves viewed recipes unmarked", () => {
        const history = [
            { ...recipes[0], note: "Cooked today", cooked: true },
            { ...recipes[1], note: "Viewed yesterday", cooked: false },
        ]

        render(
            <MemoryRouter>
                <ProfileRecipeList recipes={history} />
            </MemoryRouter>,
        )

        const entries = screen.getAllByRole("listitem")

        expect(entries).toHaveLength(2)
        expect(within(entries[0]).getByText("✓ Done")).toBeInTheDocument()
        expect(within(entries[1]).queryByText("✓ Done")).not.toBeInTheDocument()
        expect(within(entries[1]).getByText("Viewed yesterday")).toBeInTheDocument()
    })
})
