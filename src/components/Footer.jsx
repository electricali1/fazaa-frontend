import { Link } from 'react-router'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-logo">Fazaa</p>
      <p>Small tasks, quick help, in Bahrain.</p>
      <div className="footer-links">
        <Link to="/tasks">Browse tasks</Link>
        <Link to="/tasks/new">Post a task</Link>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} Fazaa</p>
    </footer>
  )
}

export default Footer
