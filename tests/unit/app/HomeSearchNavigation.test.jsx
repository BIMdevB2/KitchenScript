import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { searchMealsByName } from '../../../src/api/searchApi.js'
import HeroSection from '../../../src/components/discovery/HeroSection.jsx'
import SearchPage from '../../../src/pages/search/SearchPage.jsx'

vi.mock('../../../src/api/searchApi.js', () => ({
    ALPHABET: 'abcdefghijklmnopqrstuvwxyz'.split(''),
    getCategories: vi.fn().mockResolvedValue([]),
    getMealsByLetter: vi.fn().mockResolvedValue([]),
    searchMealsByName: vi.fn().mockResolvedValue([]),
    getMealRefsByCategory: vi.fn().mockResolvedValue([]),
    getMealsByIds: vi.fn().mockResolvedValue([]),
}))

describe('home search navigation', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('opens Search and runs the query entered in the Home hero', async () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <Routes>
                    <Route path="/" element={<HeroSection />} />
                    <Route path="/search" element={<SearchPage />} />
                </Routes>
            </MemoryRouter>,
        )

        fireEvent.change(screen.getByPlaceholderText('What are you craving today ?'), {
            target: { value: '  chicken soup  ' },
        })
        fireEvent.click(screen.getByRole('button', { name: /Explore/ }))

        expect(await screen.findByRole('searchbox', { name: 'Search recipes' })).toHaveValue('chicken soup')
        await waitFor(() => {
            expect(searchMealsByName).toHaveBeenCalledWith('chicken soup')
        })
    })
})
