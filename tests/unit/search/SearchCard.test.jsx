import { fireEvent, render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { afterEach, describe, expect, it } from "vitest"
import SearchCard from "../../../src/components/search/SearchCard"

afterEach(() => {
    localStorage.clear()
})

describe("SearchCard", () => {
    it("persists favorite and cooked selections", () => {
        render(
            <MemoryRouter>
                <SearchCard meal={{ id: "123", title: "Vegetable soup", image: "/soup.jpg" }} />
            </MemoryRouter>,
        )

        fireEvent.click(screen.getByRole("button", { name: "Add to favorites" }))
        fireEvent.click(screen.getByRole("button", { name: "Mark as done" }))

        expect(JSON.parse(localStorage.getItem("favorites"))).toEqual(["123"])
        expect(JSON.parse(localStorage.getItem("cooked"))).toEqual(["123"])
    })
})
