// Navbar: logo, the links to every page, and the account area (Sign In / Sign Up or Sign Out)
// Assignment 4 (performance): plain CSS buttons instead of Material UI here, so the
// first page load does not need to download the Material UI components.
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Logo from './Logo.jsx'
import { useAuth } from '../auth/AuthContext.jsx'

// One entry per page; adding a page to the menu only requires a new item here
const navigationLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Me' },
  { path: '/projects', label: 'Projects' },
  { path: '/education', label: 'Education' },
  { path: '/services', label: 'Services' },
  { path: '/contact', label: 'Contact' },
]

function Navbar() {
  const { user, isSignedIn, isAdmin, logout } = useAuth()
  const navigate = useNavigate()

  // Links that depend on the role: signed-in users see Contacts, the admin also sees Users
  const links = [...navigationLinks]
  if (isSignedIn) links.push({ path: '/contacts', label: 'Contacts' })
  if (isAdmin) links.push({ path: '/users', label: 'Users' })

  // Goes to Home first, so a protected page does not send the visitor to Sign In
  // (and the next person who signs in does not land on the previous protected page)
  const handleSignout = async () => {
    navigate('/')
    await logout()
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" aria-label="Kristy Riano, home">
          <Logo />
        </Link>

        <nav aria-label="Main navigation">
          <ul className="navbar-links">
            {links.map((navigationLink) => (
              <li key={navigationLink.path}>
                {/* NavLink adds the "active" class to the link of the current page */}
                <NavLink to={navigationLink.path} end={navigationLink.path === '/'}>
                  {navigationLink.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-account">
          {isSignedIn ? (
            <>
              <span className="navbar-user">Hi, {user.name}</span>
              <span className={isAdmin ? 'role-badge role-badge-admin' : 'role-badge'}>{user.role}</span>
              <button type="button" className="account-button account-button-outline" onClick={handleSignout}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" className="account-button account-button-text">
                Sign In
              </Link>
              <Link to="/signup" className="account-button account-button-filled">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
