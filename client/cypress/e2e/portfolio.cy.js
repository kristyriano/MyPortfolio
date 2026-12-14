// End-to-end tests of the portfolio: the React frontend, the Express API and MongoDB together.
// Every test uses unique names (Date.now) and removes the data it creates at the end.
describe('Portfolio App – end-to-end', () => {
  const stamp = Date.now()
  const testUser = { name: 'Cypress User', email: `cypress.user.${stamp}@test.com`, password: 'cypress123' }
  const contactEmail = `cypress.contact.${stamp}@test.com`
  const projectTitle = `Cypress Test Project ${stamp}`

  context('Visitor (no account)', () => {
    it('navigates every page of the portfolio', () => {
      cy.visit('/')
      cy.contains('h1', 'Everything you dream of is possible.')
      cy.screenshot('01-home')

      cy.contains('nav a', 'About Me').click()
      cy.contains('h1', 'About me')

      cy.intercept('GET', '/api/projects').as('getProjects')
      cy.contains('nav a', 'Projects').click()
      cy.wait('@getProjects').its('response.statusCode').should('be.oneOf', [200, 304])
      cy.get('.project').its('length').should('be.gte', 1)
      cy.contains('Add project').should('not.exist')
      cy.screenshot('02-projects-from-api')

      cy.contains('nav a', 'Education').click()
      cy.get('.timeline-item').its('length').should('be.gte', 1)

      cy.contains('nav a', 'Services').click()
      cy.contains('h1', 'How can I help you?')
    })

    it('sends the Contact form and saves it in the database', () => {
      cy.visit('/contact')
      cy.get('#firstname').type('Cypress')
      cy.get('#lastname').type('Tester')
      cy.get('#contactNumber').type('4165550000')
      cy.get('#email').type(contactEmail)
      cy.get('#message').type('Message sent by the Cypress E2E test.')
      cy.screenshot('03-contact-form')

      cy.intercept('POST', '/api/contacts').as('postContact')
      cy.contains('button', 'Send message').click()
      cy.wait('@postContact').its('response.statusCode').should('eq', 200)

      cy.location('pathname').should('eq', '/')
      cy.contains('Thank you, Cypress. Your message was received.')
    })

    it('shows validation messages on an empty Contact form', () => {
      cy.visit('/contact')
      cy.contains('button', 'Send message').click()
      cy.contains('First name is required')
      cy.contains('Email is required')
    })
  })

  context('User role (view/read only)', () => {
    it('signs up, signs in and can only view the records', () => {
      cy.visit('/signup')
      cy.get('#name').type(testUser.name)
      cy.get('#email').type(testUser.email)
      cy.get('#password').type(testUser.password)
      cy.get('#confirmPassword').type(testUser.password)
      cy.contains('button', 'Sign Up').click()

      cy.location('pathname').should('eq', '/signin')
      cy.contains('Account created. You can sign in now.')

      cy.signInUI(testUser.email, testUser.password)
      cy.contains(`Hi, ${testUser.name}`)
      cy.contains('.role-badge', 'user')

      cy.visit('/projects')
      cy.contains('Signed in as user')
      cy.get('.project').its('length').should('be.gte', 1)
      cy.contains('Add project').should('not.exist')
      cy.contains('button', 'Delete').should('not.exist')
      cy.screenshot('04-user-read-only')

      // An admin page is blocked for a user
      cy.visit('/projects/new')
      cy.contains('Only the admin can create, update or delete records.')

      cy.contains('button', 'Sign Out').click()
      cy.contains('a', 'Sign In')
    })
  })

  context('Admin role (full CRUD)', () => {
    it('creates, updates and deletes a project', () => {
      cy.signInAdmin()
      cy.contains('.role-badge', 'admin')

      // CREATE
      cy.visit('/projects')
      cy.contains('a', 'Add project').click()
      cy.get('#title').type(projectTitle)
      cy.get('#firstname').type('Kristy')
      cy.get('#lastname').type('Riano')
      cy.get('#email').type('nataripa@gmail.com')
      cy.get('#completion').type('2026-12-14')
      cy.get('#description').type('Project created by the Cypress E2E test.')
      cy.screenshot('05-admin-create-project')
      cy.contains('button', 'Create').click()

      cy.contains('Project created successfully.')
      cy.contains('.project', projectTitle).should('contain', 'Completed Dec 2026')

      // UPDATE
      cy.contains('.project', projectTitle).contains('a', 'Edit').click()
      cy.get('#title').should('have.value', projectTitle)
      cy.get('#description').clear().type('Project updated by the Cypress E2E test.')
      cy.contains('button', 'Update').click()
      cy.contains('Project updated successfully.')
      cy.contains('.project', projectTitle).should('contain', 'Project updated by the Cypress E2E test.')
      cy.screenshot('06-admin-updated-project')

      // DELETE
      cy.contains('.project', projectTitle).contains('button', 'Delete').click()
      cy.get('[role="dialog"]').contains('button', 'Delete').click()
      cy.contains('.project', projectTitle).should('not.exist')
      cy.screenshot('07-admin-deleted-project')

      cy.contains('button', 'Sign Out').click()
    })
  })

  // Removes the user and the contact created by the tests (admin token through the API)
  after(() => {
    cy.adminToken().then((token) => {
      const auth = { Authorization: `Bearer ${token}` }
      cy.request({ url: '/api/users', headers: auth }).then(({ body }) => {
        body
          .filter((user) => user.email === testUser.email)
          .forEach((user) => cy.request({ method: 'DELETE', url: `/api/users/${user._id}`, headers: auth }))
      })
      cy.request({ url: '/api/contacts', headers: auth }).then(({ body }) => {
        body
          .filter((contact) => contact.email === contactEmail)
          .forEach((contact) => cy.request({ method: 'DELETE', url: `/api/contacts/${contact._id}`, headers: auth }))
      })
    })
  })
})
