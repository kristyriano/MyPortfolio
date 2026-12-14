// Unit tests for PrivateRoute: protected pages for signed-in users and for the admin
import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { Routes, Route } from 'react-router-dom'
import PrivateRoute from './PrivateRoute.jsx'
import { renderWithProviders, adminSession, userSession } from '../test/renderWithProviders.jsx'

const renderAdminPage = (session) =>
  renderWithProviders(
    <Routes>
      <Route path="/signin" element={<p>Sign In page</p>} />
      <Route
        path="/projects/new"
        element={
          <PrivateRoute adminOnly>
            <p>Add Project form</p>
          </PrivateRoute>
        }
      />
    </Routes>,
    { route: '/projects/new', session },
  )

describe('PrivateRoute', () => {
  it('sends a visitor to the Sign In page', () => {
    renderAdminPage(null)
    expect(screen.getByText('Sign In page')).toBeInTheDocument()
  })

  it('blocks a user from an admin-only page', () => {
    renderAdminPage(userSession)
    expect(screen.getByText(/only the admin can create, update or delete/i)).toBeInTheDocument()
    expect(screen.queryByText('Add Project form')).not.toBeInTheDocument()
  })

  it('lets the admin open an admin-only page', () => {
    renderAdminPage(adminSession)
    expect(screen.getByText('Add Project form')).toBeInTheDocument()
  })
})
