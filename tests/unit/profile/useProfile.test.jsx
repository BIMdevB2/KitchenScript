import { renderHook, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { getCurrentUser } from "../../../src/api/authApi.js"
import { getProfileById } from "../../../src/api/profileApi"
import useProfile from "../../../src/hooks/profile/useProfile"

vi.mock("../../../src/api/authApi.js", () => ({
    getCurrentUser: vi.fn(),
}))

vi.mock("../../../src/api/profileApi", () => ({
    getProfileById: vi.fn(),
}))

afterEach(() => {
    vi.clearAllMocks()
})

describe("useProfile", () => {
    it("loads the current account when there is no route id", async () => {
        vi.mocked(getCurrentUser).mockReturnValue({
            id: 123,
            fullName: "Jane Doe",
            email: "jane@example.com",
        })

        const { result } = renderHook(() => useProfile(undefined))

        await waitFor(() => expect(result.current.loading).toBe(false))

        expect(result.current.user).toEqual({
            id: 123,
            fullName: "Jane Doe",
            name: "Jane Doe",
            email: "jane@example.com",
        })
        expect(getProfileById).not.toHaveBeenCalled()
    })

    it("finishes loading when no current account exists", async () => {
        vi.mocked(getCurrentUser).mockReturnValue(null)

        const { result } = renderHook(() => useProfile(undefined))

        await waitFor(() => expect(result.current.loading).toBe(false))

        expect(result.current.user).toBeNull()
        expect(result.current.errors).toBeNull()
    })

    it("continues loading a profile by route id", async () => {
        vi.mocked(getProfileById).mockResolvedValue({
            id: 7,
            name: "Jane Doe",
        })

        const { result } = renderHook(() => useProfile("7"))

        await waitFor(() => expect(result.current.loading).toBe(false))

        expect(getProfileById).toHaveBeenCalledWith("7")
        expect(result.current.user).toEqual({ id: 7, name: "Jane Doe" })
        expect(getCurrentUser).not.toHaveBeenCalled()
    })
    
    it("preserves structured 500 API errors when profile loading fails", async () => {
        vi.mocked(getProfileById).mockRejectedValue({
            status: 500,
            message: "Server error",
        })

        const { result } = renderHook(() => useProfile("7"))

        await waitFor(() => expect(result.current.loading).toBe(false))

        expect(result.current.user).toBeNull()
        expect(result.current.errors).toEqual({
            status: 500,
            message: "Server error",
        })
    })
})
