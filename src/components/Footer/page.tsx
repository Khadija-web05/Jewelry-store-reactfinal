import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div>
          <h2>Jewelry Store</h2>
          <p>Elegant jewelry for everyone.</p>
          <p>© 2026 Jewelry Store</p>
          <p><Link to="/">Back to Home</Link></p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
