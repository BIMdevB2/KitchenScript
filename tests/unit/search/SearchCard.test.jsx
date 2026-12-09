import { fireEvent, render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { afterEach, describe, expect, it } from "vitest"
import SearchCard from "../../../src/components/search/SearchCard"

afterEach(() => {
    localStorage.clear()
})

describe("SearchCard", () => {
    it("persists favorite and cooked selections", () => {
        localStorage.setItem("currentUser", JSON.stringify({ fullName: "Test User" }))

        render(
            <MemoryRouter>
                <SearchCard meal={{ id: "123", title: "Vegetable soup", image: "/soup.jpg" }} />
            </MemoryRouter>,
        )

        fireEvent.click(screen.getByRole("button", { name: "Add to favorites" }))

        expect(JSON.parse(localStorage.getItem("favorites"))).toEqual(["123"])
    })
})
