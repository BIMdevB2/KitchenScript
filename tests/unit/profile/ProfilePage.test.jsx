import { render, screen } from "@testing-library/react"
import { MemoryRouter, Route, Routes } from "react-router"
import { afterEach, describe, expect, it, vi } from "vitest"
import useProfile from "../../../src/hooks/profile/useProfile"
import ProfilePage from "../../../src/pages/profile/ProfilePage"
import { user } from "./mock/user"

vi.mock("../../../src/hooks/profile/useProfile", () => ({
    default: vi.fn(),
}))

function renderProfilePage() {
    return render(
        <MemoryRouter initialEntries={["/profile/7"]}>
            <Routes>
                <Route path="/profile/:id" element={<ProfilePage />} />
            </Routes>
        </MemoryRouter>,
    )
}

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

        expect(screen.getByRole("heading", { name: "Page introuvable" })).toBeInTheDocument()
    })

    it("loads the route user and renders the profile sections", () => {
        vi.mocked(useProfile).mockReturnValue({
            loading: false,
            user,
            errors: null,
        })

        renderProfilePage()

        expect(useProfile).toHaveBeenCalledWith("7")
        expect(screen.getByRole("heading", { name: "Hello, Jane." })).toBeInTheDocument()
        expect(screen.getByRole("heading", { name: "Your favorites, on repeat." })).toBeInTheDocument()
        expect(screen.getByRole("heading", { name: "Your kitchen diary" })).toBeInTheDocument()
    })
})
