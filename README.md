# MyPortfolio – COMP229 Assignment 4

**Kristy Riano – 301557855**
Centennial College – COMP229 Web Application Development

Full stack portfolio application: React (Vite) frontend with Material UI and React Hook Form,
Node.js + Express REST APIs, MongoDB (Mongoose), JWT authentication and user roles (admin and user).

## Project structure

```
MyPortfolio/
├── server.js                 # Entry point: connects to MongoDB and starts Express
├── config/config.js          # Port, MongoDB URI and JWT secret (read from .env)
├── server/
│   ├── express.js            # Express app, middleware and routes
│   ├── models/               # Mongoose models: contact, project, qualification, user (with role)
│   ├── controllers/          # CRUD logic + auth (signin, signout, requireSignin, isAdmin)
│   ├── routes/               # REST API routes, protected by role
│   ├── seed/                 # createAdmin.js (hardcodes the admin) and seedPortfolio.js
│   └── helpers/              # MongoDB error messages
├── client/                   # React (Vite) frontend
│   └── src/
│       ├── auth/             # AuthContext (state), auth-helper, api-auth, PrivateRoute
│       ├── contact/ project/ qualification/ user/   # api-*.js: calls to the backend
│       ├── components/forms/ # Contact, Project, Qualification forms (MUI + react-hook-form)
│       └── pages/            # Signin, Signup, Contact, Contacts, Projects, Education, Users...
└── postman/                  # Postman collection (includes the Assignment 3 role tests)
```

## Setup

1. Install the backend packages (project root): `npm install`
2. Install the frontend packages: `cd client` then `npm install`
3. Copy `.env.example`, rename the copy to `.env` and add your MongoDB connection string,
   the JWT secret and the admin credentials.
4. Create the admin account in MongoDB (once): `npm run create-admin`
5. Optional, load my Assignment 1 projects and education into MongoDB: `npm run seed-portfolio`
6. Run frontend and backend at the same time: `cd client` then `npm run dev`
   - Frontend: http://localhost:5173
   - Backend: http://localhost:3000

## User roles

| Role | How it is created | What it can do |
|---|---|---|
| admin | Hardcoded in MongoDB with `npm run create-admin` | Create, read, update and delete contacts, projects, qualifications and users |
| user | Sign Up page (`POST /api/users`) | View/read the records only |

Visitors without an account can view the projects and the education, and send the Contact form.

## REST APIs

| Resource | Public | Signed in (user or admin) | Admin only |
|---|---|---|---|
| contacts | `POST /api/contacts` (Contact form) | `GET /api/contacts`, `GET /api/contacts/:id` | `PUT`, `DELETE /api/contacts/:id`, `DELETE /api/contacts` |
| projects | `GET /api/projects`, `GET /api/projects/:id` | | `POST`, `PUT`, `DELETE /api/projects/:id`, `DELETE /api/projects` |
| qualifications | `GET /api/qualifications`, `GET /api/qualifications/:id` | | `POST`, `PUT`, `DELETE /api/qualifications/:id`, `DELETE /api/qualifications` |
| users | `POST /api/users` (sign up) | `GET`, `PUT`, `DELETE /api/users/:id` (own account) | `GET /api/users`, `DELETE /api/users` |
| auth | `POST /auth/signin`, `GET /auth/signout` | | |

Protected routes need the header `Authorization: Bearer <token>`. The token comes from `POST /auth/signin`
and carries the user id and role. Without a token the API answers 401; with a "user" token on an
admin route it answers 403.

## Frontend

- **Sign Up / Sign In** forms: controlled React Hook Form + Material UI, with validation.
- **Contact** form: saves first name, last name, contact number, email and message in MongoDB.
- **Projects** and **Education** pages read from MongoDB. The admin sees Add, Edit, Delete and Delete all.
- **Project** and **Qualification** forms (admin): create and update records.
- **Contacts** page (signed in): users view the messages, the admin can edit and delete them.
- **Users** page (admin): accounts and roles.
- State management: `useState`, a custom `useRecords` hook, React Hook Form state and an `AuthContext`
  for the signed-in user (saved in sessionStorage).

## Assignment 4 – Testing, performance and CI/CD

**Live app:** https://myportfolio-kristy.vercel.app (frontend on Vercel, backend on Render, database on MongoDB Atlas)

### Unit tests (Vitest + React Testing Library)

```
cd client
npm test
```

20 tests in 6 files: Contact form validation, Sign Up page, Navbar by role, PrivateRoute,
Projects page (API mocked) and the date helpers.

### End-to-end tests (Cypress)

With the app running (`cd client` then `npm run dev`), in a second terminal:

```
cd client
npm run cy:open   # watch the tests in the Cypress window
npm run cy:run    # run them and record a video in client/cypress/videos
```

The spec `client/cypress/e2e/portfolio.cy.js` tests the visitor (all pages, Contact form),
the user role (sign up, sign in, read only) and the admin role (create, update and delete a
project). It removes the data it creates.

### Performance optimization

- Every page except Home is lazy loaded (`React.lazy` + `Suspense`): the first JavaScript file
  went from 579 KB to 23 KB of my code + 258 KB of React (cached between deployments).
- The navbar uses plain CSS instead of Material UI, so Home does not load Material UI.
- Images converted to WebP and resized: 1.2 MB → 428 KB, with `loading="lazy"`, `width` and `height`.
- No layout shift (CLS 0): the footer starts below the screen while the API answers.
- Long cache for built files on Vercel (`client/vercel.json`) and gzip on the API (`compression`).
- The free Render server is woken up in the background from the Home page.

### CI/CD

`.github/workflows/ci.yml` runs lint, the unit tests and the build on every push and Pull Request.
After a merge into `main`, Vercel and Render deploy the new version automatically.
