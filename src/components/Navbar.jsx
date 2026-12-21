import { Link } from 'react-router'
import NotificationBell from './NotificationBell'
import './Navbar.css'

function Navbar({ user, handleLogout }) {
  return (
    <nav className='navbar'>
      <Link to='/' className='navbar-logo'>Fazaa</Link>

      <div className='navbar-links'>
        <Link to='/tasks'>Tasks</Link>

        {user ? (
          <>
            <Link to='/tasks/new'>Post a task</Link>
            <Link to='/my-tasks'>My tasks</Link>
            <Link to='/my-applications'>My applications</Link>
            <Link to={`/profile/${user._id}`}>Profile</Link>
            <NotificationBell />
            <button onClick={handleLogout}>Sign Out</button>
          </>
        ) : (
          <>
            <Link to='/sign-in'>Sign In</Link>
            <Link to='/sign-up'>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
