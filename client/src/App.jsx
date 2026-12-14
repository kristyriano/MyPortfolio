// App: defines the shared layout (navbar and footer) and the route of each page
// Assignment 3: Sign In / Sign Up pages and protected pages for signed-in users and the admin
// Assignment 4 (performance): every page except Home is lazy loaded with React.lazy,
// so the browser downloads the code of a page only when the visitor opens it.
import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import PageLoader from './components/PageLoader.jsx'
import PrivateRoute from './auth/PrivateRoute.jsx'
import Home from './pages/Home.jsx'

const About = lazy(() => import('./pages/About.jsx'))
const Projects = lazy(() => import('./pages/Projects.jsx'))
const Education = lazy(() => import('./pages/Education.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const Signin = lazy(() => import('./pages/Signin.jsx'))
const Signup = lazy(() => import('./pages/Signup.jsx'))
const Contacts = lazy(() => import('./pages/Contacts.jsx'))
const Users = lazy(() => import('./pages/Users.jsx'))
const ContactEditor = lazy(() => import('./pages/editors.jsx').then((m) => ({ default: m.ContactEditor })))
const ProjectEditor = lazy(() => import('./pages/editors.jsx').then((m) => ({ default: m.ProjectEditor })))
const QualificationEditor = lazy(() =>
  import('./pages/editors.jsx').then((m) => ({ default: m.QualificationEditor })),
)

function App() {
  return (
    <div className="site">
      <Navbar />

      <main className="site-main">
        {/* Suspense shows a small loader while the code of a lazy page is downloading */}
        <Suspense fallback={<PageLoader />}>
        {/* Each Route connects a URL path with the page component it shows */}
        <Routes>
          {/* Public pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />

          {/* Signed-in users (user or admin): view the contacts */}
          <Route path="/contacts" element={<PrivateRoute><Contacts /></PrivateRoute>} />

          {/* Admin only: create, update and delete */}
          <Route path="/contacts/:id/edit" element={<PrivateRoute adminOnly><ContactEditor /></PrivateRoute>} />
          <Route path="/projects/new" element={<PrivateRoute adminOnly><ProjectEditor /></PrivateRoute>} />
          <Route path="/projects/:id/edit" element={<PrivateRoute adminOnly><ProjectEditor /></PrivateRoute>} />
          <Route path="/education/new" element={<PrivateRoute adminOnly><QualificationEditor /></PrivateRoute>} />
          <Route path="/education/:id/edit" element={<PrivateRoute adminOnly><QualificationEditor /></PrivateRoute>} />
          <Route path="/users" element={<PrivateRoute adminOnly><Users /></PrivateRoute>} />

          {/* Any unknown URL falls back to the Home page */}
          <Route path="*" element={<Home />} />
        </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}

export default App
