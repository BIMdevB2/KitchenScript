import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import IngredientList from '../../../src/components/recipes/IngredientList.jsx'
import PreparationSteps from '../../../src/components/recipes/PreparationSteps.jsx'
import RecipeCard from '../../../src/components/recipes/RecipeCard.jsx'
import RecipeHeader from '../../../src/components/recipes/RecipeHeader.jsx'
import DiscoveryRecipeCard from '../../../src/components/discovery/RecipeCard.jsx'
import SearchCard from '../../../src/components/search/SearchCard.jsx'
import { recipe } from './mocks/recipes.js'

describe('recipe components', () => {
    it('renders a recipe card linking to its detail page', () => {
        render(
            <MemoryRouter>
                <RecipeCard recipe={recipe} />
            </MemoryRouter>,
        )

        expect(screen.getByRole('img', { name: 'Chicken Handi' })).toHaveAttribute('src', recipe.image)
        expect(screen.getByRole('heading', { name: 'Chicken Handi' })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: /Chicken Handi/ })).toHaveAttribute(
            'href',
            '/recipes/52795',
        )
        expect(screen.getByText('Indian')).toBeInTheDocument()
    })

    it('saves and removes a recipe from favorites using its card button', () => {
        localStorage.removeItem('favorites')
        localStorage.setItem('currentUser', JSON.stringify({ fullName: 'Test User' }))

        render(
            <MemoryRouter>
                <RecipeCard recipe={recipe} />
            </MemoryRouter>,
        )

        fireEvent.click(screen.getByRole('button', { name: 'Add to favorites' }))
        expect(JSON.parse(localStorage.getItem('favorites'))).toContain(recipe.id)
        expect(screen.getByRole('button', { name: 'Remove from favorites' })).toHaveAttribute(
            'aria-pressed',
            'true',
        )

        fireEvent.click(screen.getByRole('button', { name: 'Remove from favorites' }))
        expect(JSON.parse(localStorage.getItem('favorites'))).not.toContain(recipe.id)
    })

    it('links discovery and search recipe actions to the detail page', () => {
        render(
            <MemoryRouter>
                <DiscoveryRecipeCard
                    meal={{ id: '52795', name: 'Chicken Handi', image: '/chicken.jpg' }}
                />
                <SearchCard meal={{ id: '52795', title: 'Chicken Handi', image: '/chicken.jpg' }} />
            </MemoryRouter>,
        )

        const recipeLinks = screen.getAllByRole('link', { name: /View Recipe/i })
        expect(recipeLinks).toHaveLength(2)
        recipeLinks.forEach((link) => {
            expect(link).toHaveAttribute('href', '/recipes/52795')
        })
    })

    it('saves and removes discovery recipes from favorites', () => {
        localStorage.removeItem('favorites')
        localStorage.setItem('currentUser', JSON.stringify({ fullName: 'Test User' }))

        render(
            <MemoryRouter>
                <DiscoveryRecipeCard
                    meal={{ id: '52795', name: 'Chicken Handi', image: '/chicken.jpg' }}
                />
            </MemoryRouter>,
        )

        fireEvent.click(screen.getByRole('button', { name: 'Ajouter aux favoris' }))
        expect(JSON.parse(localStorage.getItem('favorites'))).toContain('52795')

        fireEvent.click(screen.getByRole('button', { name: 'Retirer des favoris' }))
        expect(JSON.parse(localStorage.getItem('favorites'))).not.toContain('52795')
    })

    it('renders recipe details and the visual action controls in the header', () => {
        render(
            <MemoryRouter>
                <RecipeHeader recipe={recipe} />
            </MemoryRouter>,
        )

        expect(screen.getByRole('img', { name: 'Chicken Handi' })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Chicken Handi' })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: /Add to Favorite/ })).toHaveAttribute(
            'href',
            '/favorites',
        )
        expect(screen.getByRole('button', { name: 'Mark as cooked' })).toHaveAttribute(
            'aria-pressed',
            'false',
        )
    })

    it('marks a recipe as cooked and allows undoing that state', () => {
        localStorage.removeItem('cooked')
        localStorage.setItem('currentUser', JSON.stringify({ fullName: 'Test User' }))

        render(
            <MemoryRouter>
                <RecipeHeader recipe={recipe} />
            </MemoryRouter>,
        )

        fireEvent.click(screen.getByRole('button', { name: 'Mark as cooked' }))
        expect(JSON.parse(localStorage.getItem('cooked'))).toContain(recipe.id)
        expect(screen.getByRole('button', { name: 'Mark as not cooked' })).toHaveAttribute(
            'aria-pressed',
            'true',
        )
        expect(screen.getByText('You cooked this. Make it again anytime.')).toBeInTheDocument()

        fireEvent.click(screen.getByRole('button', { name: 'Mark as not cooked' }))
        expect(JSON.parse(localStorage.getItem('cooked'))).not.toContain(recipe.id)
    })

    it('requires login before marking a recipe as cooked', () => {
        localStorage.clear()

        render(
            <MemoryRouter initialEntries={['/recipes/52795']}>
                <Routes>
                    <Route path="/recipes/52795" element={<RecipeHeader recipe={recipe} />} />
                    <Route path="/login" element={<p>Login required</p>} />
                </Routes>
            </MemoryRouter>,
        )

        fireEvent.click(screen.getByRole('button', { name: 'Mark as cooked' }))

        expect(screen.getByText('Login required')).toBeInTheDocument()
        expect(JSON.parse(localStorage.getItem('cooked'))).not.toContain(recipe.id)
    })

    it('saves the recipe to favorites before opening the favorites page', () => {
        localStorage.removeItem('favorites')
        localStorage.setItem('currentUser', JSON.stringify({ fullName: 'Test User' }))

        render(
            <MemoryRouter>
                <RecipeHeader recipe={recipe} />
            </MemoryRouter>,
        )

        fireEvent.click(screen.getByRole('link', { name: 'Add to Favorite' }))

        expect(JSON.parse(localStorage.getItem('favorites'))).toContain(recipe.id)
    })

    it.each([
        [
            'recipe card',
            <RecipeCard recipe={recipe} />,
            'Add to favorites',
        ],
        [
            'discovery card',
            <DiscoveryRecipeCard meal={{ id: '52795', name: 'Chicken Handi', image: '/chicken.jpg' }} />,
            'Ajouter aux favoris',
        ],
        [
            'search card',
            <SearchCard meal={{ id: '52795', title: 'Chicken Handi', image: '/chicken.jpg' }} />,
            'Add to favorites',
        ],
    ])('requires login to add a favorite from the %s', (_name, card, buttonLabel) => {
        localStorage.clear()

        render(
            <MemoryRouter initialEntries={['/recipes']}>
                <Routes>
                    <Route path="/recipes" element={card} />
                    <Route path="/login" element={<p>Login required</p>} />
                </Routes>
            </MemoryRouter>,
        )

        fireEvent.click(screen.getByRole('button', { name: buttonLabel }))

        expect(screen.getByText('Login required')).toBeInTheDocument()
        expect(JSON.parse(localStorage.getItem('favorites'))).not.toContain('52795')
    })

    it('requires login before adding a favorite from the recipe page', () => {
        localStorage.clear()

        render(
            <MemoryRouter initialEntries={['/recipes/52795']}>
                <Routes>
                    <Route path="/recipes/52795" element={<RecipeHeader recipe={recipe} />} />
                    <Route path="/login" element={<p>Login required</p>} />
                    <Route path="/favorites" element={<p>Favorites</p>} />
                </Routes>
            </MemoryRouter>,
        )

        fireEvent.click(screen.getByRole('link', { name: 'Add to Favorite' }))

        expect(screen.getByText('Login required')).toBeInTheDocument()
        expect(JSON.parse(localStorage.getItem('favorites'))).not.toContain(recipe.id)
    })

    it('renders measured ingredients as labeled checkboxes', () => {
        const ingredients = [
            { name: 'Chicken', quantity: '1 kg' },
            { name: 'Onion', quantity: '2' },
        ]
        render(<IngredientList ingredients={ingredients} />)

        const list = screen.getByRole('list')
        expect(within(list).getAllByRole('listitem')).toHaveLength(2)
        expect(screen.getByText('2 ingredients')).toBeInTheDocument()
        expect(screen.getByRole('checkbox', { name: '1 kg Chicken' })).toBeInTheDocument()
        expect(screen.getByRole('checkbox', { name: '2 Onion' })).toBeInTheDocument()
    })

    it('splits the preparation text into numbered steps', () => {
        render(
            <PreparationSteps instructions={'Heat the oil. Add the chicken.\n\nSimmer until tender.'} />,
        )

        expect(screen.getByRole('heading', { name: "Let's make something good." })).toBeInTheDocument()
        expect(screen.getAllByRole('listitem')).toHaveLength(2)
        expect(screen.getByRole('heading', { name: 'Heat the oil.' })).toBeInTheDocument()
        expect(screen.getByText('Add the chicken.')).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Simmer until tender.' })).toBeInTheDocument()
    })
})
