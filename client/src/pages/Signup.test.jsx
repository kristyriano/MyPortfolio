// Unit tests for the Sign Up page (the API call is replaced by a mock)
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Routes, Route } from 'react-router-dom'
import Signup from './Signup.jsx'
import { create } from '../user/api-user.js'
import { renderWithProviders } from '../test/renderWithProviders.jsx'

vi.mock('../user/api-user.js', () => ({ create: vi.fn() }))

const renderSignup = () =>
  renderWithProviders(
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<p>Sign In page</p>} />
    </Routes>,
    { route: '/signup' },
  )

const fillForm = async (password, confirmPassword) => {
  await userEvent.type(screen.getByLabelText(/^name/i), 'Maria Lopez')
  await userEvent.type(screen.getByLabelText(/email/i), 'maria@test.com')
  await userEvent.type(screen.getByLabelText(/^password/i), password)
  await userEvent.type(screen.getByLabelText(/confirm password/i), confirmPassword)
  await userEvent.click(screen.getByRole('button', { name: /sign up/i }))
}

describe('Signup page', () => {
  beforeEach(() => {
    vi.mocked(create).mockReset()
  })

  it('does not create the account when the passwords do not match', async () => {
    renderSignup()
    await fillForm('maria123', 'other123')

    expect(await screen.findByText('Passwords do not match')).toBeInTheDocument()
    expect(create).not.toHaveBeenCalled()
  })

  it('creates the account without a role and goes to Sign In', async () => {
    vi.mocked(create).mockResolvedValue({ message: 'Successfully signed up!' })
    renderSignup()
    await fillForm('maria123', 'maria123')

    await waitFor(() =>
      expect(create).toHaveBeenCalledWith({ name: 'Maria Lopez', email: 'maria@test.com', password: 'maria123' }),
    )
    expect(await screen.findByText('Sign In page')).toBeInTheDocument()
  })

  it('shows the error message from the backend', async () => {
    vi.mocked(create).mockImplementation(async () => {
      throw new Error('Email already exists')
    })
    renderSignup()
    await fillForm('maria123', 'maria123')

    expect(await screen.findByText('Email already exists')).toBeInTheDocument()
  })
})
