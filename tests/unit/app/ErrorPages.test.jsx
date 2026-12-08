import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import NotFoundPage from '../../../src/pages/error/NotFoundPage.jsx'
import ForbiddenPage from '../../../src/pages/error/ForbiddenPage.jsx'
import ServerErrorPage from '../../../src/pages/error/ServerErrorPage.jsx'
import AdminPage from '../../../src/pages/admin/AdminPage.jsx'
import ErrorAlert from '../../../src/shared/ui/ErrorAlert.jsx'

describe('Error pages', () => {
    beforeEach(() => {
        localStorage.clear()
    })

    it('renders the 404 NotFoundPage with accessible heading and home link', () => {
        render(
            <MemoryRouter>
                <NotFoundPage />
            </MemoryRouter>,
        )

        expect(screen.getByRole('heading', { level: 1, name: '404' })).toBeTruthy()
        expect(screen.getByRole('heading', { level: 2, name: /this recipe flew out of the kitchen/i })).toBeTruthy()
        expect(screen.getByRole('link', { name: /back to home/i })).toBeTruthy()
    })

    it('renders the 403 ForbiddenPage when accessing AdminPage unauthenticated', () => {
        render(
            <MemoryRouter>
                <AdminPage />
            </MemoryRouter>,
        )

        expect(screen.getByRole('heading', { level: 1, name: '403' })).toBeTruthy()
        expect(screen.getByRole('heading', { level: 2, name: /this kitchen is off-limits/i })).toBeTruthy()
        expect(screen.getByRole('link', { name: /log in/i })).toBeTruthy()
    })

    it('renders the 500 ServerErrorPage with retry action and home link', () => {
        render(
            <MemoryRouter>
                <ServerErrorPage />
            </MemoryRouter>,
        )

        expect(screen.getByRole('heading', { level: 1, name: '500' })).toBeTruthy()
        expect(screen.getByRole('heading', { level: 2, name: /something burned in the kitchen/i })).toBeTruthy()
        expect(screen.getByRole('button', { name: /try again/i })).toBeTruthy()
        expect(screen.getByRole('link', { name: /back to home/i })).toBeTruthy()
    })

    it('renders ErrorAlert with alert role and retry button for 500 errors', () => {
        const onRetry = vi.fn()
        render(<ErrorAlert error={{ status: 500, message: 'Server error' }} onRetry={onRetry} />)

        expect(screen.getByRole('alert')).toHaveTextContent('Server error')
        expect(screen.getByRole('button', { name: /try again/i })).toBeTruthy()
    })
})