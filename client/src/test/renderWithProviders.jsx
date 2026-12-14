// Test helper: renders a component inside the same providers as the real app
// (router, Material UI theme and the AuthContext with the signed-in user).
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import theme from '../theme.js'
import { AuthProvider } from '../auth/AuthContext.jsx'

// Fake sessions used by the tests (the token is not checked in unit tests)
export const adminSession = {
  token: 'test-admin-token',
  user: { _id: 'a1', name: 'Kristy Riano', email: 'admin@portfolio.com', role: 'admin' },
}
export const userSession = {
  token: 'test-user-token',
  user: { _id: 'u1', name: 'Maria Lopez', email: 'maria@test.com', role: 'user' },
}

export function renderWithProviders(ui, { route = '/', session = null } = {}) {
  // The AuthProvider reads the session from sessionStorage, like after a real sign in
  if (session) sessionStorage.setItem('jwt', JSON.stringify(session))

  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider theme={theme}>
        <AuthProvider>{ui}</AuthProvider>
      </ThemeProvider>
    </MemoryRouter>,
  )
}
