import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useRecipe } from '../../../src/hooks/recipes/useRecipe.js'
import RecipeDetailPage from '../../../src/pages/recipes/RecipeDetailPage.jsx'
import { recipe } from './mocks/recipes.js'

vi.mock('../../../src/hooks/recipes/useRecipe.js', () => ({
    useRecipe: vi.fn(),
}))

function renderPage() {
    return render(
        <MemoryRouter initialEntries={['/recipes/52795']}>
            <Routes>
                <Route path="/recipes/:recipeId" element={<RecipeDetailPage />} />
            </Routes>
        </MemoryRouter>,
    )
}

describe('RecipeDetailPage', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('shows a loading status while the recipe is loading', () => {
        useRecipe.mockReturnValue({ loading: true, recipe: null, errors: null })

        renderPage()

        expect(screen.getByRole('status')).toHaveTextContent('Loading recipe')
        expect(useRecipe).toHaveBeenCalledWith('52795')
    })

    it('shows the error when the recipe request fails', () => {
        useRecipe.mockReturnValue({
            loading: false,
            recipe: null,
            errors: 'Recipe unavailable',
        })

        renderPage()

        expect(screen.getByRole('alert')).toHaveTextContent('Recipe unavailable')
    })

    it('shows the not-found page when the requested recipe does not exist', () => {
        useRecipe.mockReturnValue({ loading: false, recipe: null, errors: null })

        renderPage()

        expect(screen.getByRole('heading', { name: 'This recipe flew out of the kitchen!' })).toBeInTheDocument()
    })

    it('renders the recipe and its ingredients and method', () => {
        useRecipe.mockReturnValue({ loading: false, recipe, errors: null })

        renderPage()

        expect(screen.getByRole('heading', { name: 'Chicken Handi' })).toBeInTheDocument()
        const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' })
        expect(breadcrumb).toHaveTextContent('Home/Recipes/Chicken Handi')
        expect(within(breadcrumb).getByText('Chicken Handi')).toHaveAttribute('aria-current', 'page')
        expect(screen.getByText('1 kg')).toBeInTheDocument()
        expect(screen.getByText('Chicken', { selector: 'label' })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Heat the oil.' })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Simmer until tender.' })).toBeInTheDocument()
    })
})
