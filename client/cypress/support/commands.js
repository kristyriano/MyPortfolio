// Custom Cypress commands used by the portfolio E2E tests
const admin = { email: 'admin@portfolio.com', password: 'Admin123!' }

Cypress.Commands.add('signInUI', (email, password) => {
  cy.visit('/signin')
  cy.get('#email').type(email)
  cy.get('#password').type(password, { log: false })
  cy.contains('button', 'Sign In').click()
  cy.location('pathname').should('eq', '/')
})

Cypress.Commands.add('signInAdmin', () => cy.signInUI(admin.email, admin.password))

Cypress.Commands.add('adminToken', () =>
  cy.request('POST', '/auth/signin', admin).its('body.token'),
)
