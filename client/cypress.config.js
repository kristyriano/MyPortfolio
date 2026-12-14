// Cypress configuration for the end-to-end (E2E) tests of the portfolio
// Run them with the app running (npm run dev) in another terminal:
//   npm run cy:open  -> opens the Cypress window to watch the tests
//   npm run cy:run   -> runs every test and records a video in cypress/videos
import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 800,
    // Render (free plan) can take a few seconds to answer the first request
    defaultCommandTimeout: 10000,
  },
  // Records an .mp4 video of every spec file (cypress/videos)
  video: true,
})