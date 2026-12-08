import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useRecipes } from '../../../src/hooks/recipes/useRecipes.js'
import RecipesPage from '../../../src/pages/recipes/RecipesPage.jsx'
import { recipes } from './mocks/recipes.js'

vi.mock('../../../src/hooks/recipes/useRecipes.js', () => ({
    useRecipes: vi.fn(),
}))

function renderPage() {
    return render(
        <MemoryRouter>
            <RecipesPage />
        </MemoryRouter>,
    )
}

describe('RecipesPage', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('shows a loading status while recipes are loading', () => {
        useRecipes.mockReturnValue({ loading: true, recipes: [], errors: null })

        renderPage()

        expect(screen.getByRole('status')).toHaveTextContent('Finding recipes')
    })

    it('shows an error when the recipe search fails', () => {
        useRecipes.mockReturnValue({
            loading: false,
            recipes: [],
            errors: 'Search unavailable',
        })

        renderPage()

        expect(screen.getByRole('alert')).toHaveTextContent('Search unavailable')
    })

    it('shows an empty state when no recipes match', () => {
        useRecipes.mockReturnValue({ loading: false, recipes: [], errors: null })

        renderPage()

        expect(screen.getByText('No recipes found. Try another search.')).toBeInTheDocument()
    })

    it('renders a recipe card for each result', () => {
        useRecipes.mockReturnValue({ loading: false, recipes, errors: null })

        renderPage()

        expect(screen.getByRole('heading', { name: 'Good food, shared often.' })).toBeInTheDocument()
        expect(screen.getAllByRole('link', { name: /Chicken Handi/ }).map((link) => link.getAttribute('href'))).toEqual([
            '/recipes/52795',
            '/recipes/52795',
        ])
        expect(screen.getAllByRole('link', { name: /Chicken Karaage/ }).map((link) => link.getAttribute('href'))).toEqual([
            '/recipes/52831',
            '/recipes/52831',
        ])
        expect(useRecipes).toHaveBeenCalledWith('chicken')
    })
})
