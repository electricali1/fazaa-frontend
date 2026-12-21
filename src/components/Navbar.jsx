import { useState } from 'react'
import { Link } from 'react-router'
import NotificationBell from './NotificationBell'
import './Navbar.css'

function Navbar({ user, handleLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  function handleSignOut() {
    closeMenu()
    handleLogout()
  }

  return (
    <nav className='navbar'>
      <div className='navbar-top'>
        <Link to='/' className='navbar-logo' onClick={closeMenu}>Fazaa</Link>

        <div className='navbar-mobile'>
          {user && <NotificationBell />}
          <button
            type='button'
            className='navbar-toggle'
            aria-label='Menu'
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <div className={menuOpen ? 'navbar-links navbar-links-open' : 'navbar-links'}>
        <Link to='/tasks' onClick={closeMenu}>Tasks</Link>

        {user ? (
          <>
            <Link to='/tasks/new' onClick={closeMenu}>Post a task</Link>
            <Link to='/my-tasks' onClick={closeMenu}>My tasks</Link>
            <Link to='/my-applications' onClick={closeMenu}>My applications</Link>
            <Link to={`/profile/${user._id}`} onClick={closeMenu}>Profile</Link>
            <span className='navbar-desktop-bell'>
              <NotificationBell />
            </span>
            <button onClick={handleSignOut}>Sign Out</button>
          </>
        ) : (
          <>
            <Link to='/sign-in' onClick={closeMenu}>Sign In</Link>
            <Link to='/sign-up' onClick={closeMenu}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
