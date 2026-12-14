// Runs before every unit test file (configured in vite.config.js -> test.setupFiles)
// Adds matchers like toBeInTheDocument() and cleans the page and the session after each test.
import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
  sessionStorage.clear()
})
