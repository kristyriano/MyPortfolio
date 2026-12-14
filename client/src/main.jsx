// Entry point: mounts the React app into the #root element of index.html
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import App from './App.jsx'
import theme from './theme.js'
import { AuthProvider } from './auth/AuthContext.jsx'
import './index.css'

// Assignment 4 (performance): the free Render server sleeps when nobody uses it. While the
// visitor reads the Home page, this small request wakes it up in the background, so the
// Projects and Education pages answer faster later.
const warmUpBackend = () => fetch('/api/qualifications').catch(() => {})
if ('requestIdleCallback' in window) requestIdleCallback(warmUpBackend)
else setTimeout(warmUpBackend, 2000)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter enables navigation between pages without reloading the site */}
    <BrowserRouter>
      {/* ThemeProvider: Material UI styling. AuthProvider: signed-in user state for the whole app */}
      <ThemeProvider theme={theme}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
