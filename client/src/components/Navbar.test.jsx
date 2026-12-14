// Unit tests for the Navbar: the links change with the role of the signed-in person
import { describe, it, expect, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import { renderWithProviders, adminSession, userSession } from '../test/renderWithProviders.jsx'

// Sign out calls the backend; here it is replaced by a mock
vi.mock('../auth/api-auth.js', () => ({ signout: vi.fn(async () => ({ message: 'signed out' })) }))

describe('Navbar', () => {
  it('shows Sign In and Sign Up to a visitor', () => {
    renderWithProviders(<Navbar />)

    expect(screen.getByRole('link', { name: 'Sign In' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Sign Up' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Contacts' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Users' })).not.toBeInTheDocument()
  })

  it('shows Contacts but not Users to a signed-in user', () => {
    renderWithProviders(<Navbar />, { session: userSession })

    expect(screen.getByText('Hi, Maria Lopez')).toBeInTheDocument()
    expect(screen.getByText('user')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Contacts' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Users' })).not.toBeInTheDocument()
  })

  it('shows Contacts, Users and the admin badge to the admin', () => {
    renderWithProviders(<Navbar />, { session: adminSession })

    expect(screen.getByText('admin')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Users' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign Out' })).toBeInTheDocument()
  })

  it('signs out and goes to the Home page', async () => {
    renderWithProviders(
      <>
        <Navbar />
        <Routes>
          <Route path="/" element={<p>Home page</p>} />
          <Route path="/projects" element={<p>Projects page</p>} />
        </Routes>
      </>,
      { session: adminSession, route: '/projects' },
    )

    await userEvent.click(screen.getByRole('button', { name: 'Sign Out' }))

    expect(await screen.findByText('Home page')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Sign In' })).toBeInTheDocument()
    expect(sessionStorage.getItem('jwt')).toBeNull()
  })
})
