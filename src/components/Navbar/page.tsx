import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav>
      <Link to="/">Jewelry Store</Link>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/rings">Rings</Link></li>
        <li><Link to="/necklaces">Necklaces</Link></li>
        <li><Link to="/bracelets">Bracelets</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/register">Register</Link></li>
        <li><Link to="/contact">Feedback</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar
