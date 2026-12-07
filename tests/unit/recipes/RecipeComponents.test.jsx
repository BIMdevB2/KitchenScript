import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import IngredientList from '../../../src/components/recipes/IngredientList.jsx'
import PreparationSteps from '../../../src/components/recipes/PreparationSteps.jsx'
import RecipeCard from '../../../src/components/recipes/RecipeCard.jsx'
import RecipeHeader from '../../../src/components/recipes/RecipeHeader.jsx'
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
        expect(screen.getByRole('button', { name: /Cooked/ })).toBeDisabled()
        expect(screen.getByText('You cooked this. Make it again anytime.')).toBeInTheDocument()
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
