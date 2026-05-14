import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-[#8b3a4a] px-5 py-3">
      <div className="flex justify-between items-center">
        {/* Brand */}
        <Link to="/" className="text-white text-2xl no-underline font-semibold">
          Jewelry Store
        </Link>

        {/* Hamburger — visible on small screens */}
        <button
          className="md:hidden text-white bg-transparent border-none p-1 text-2xl leading-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        {/* Desktop nav links */}
        <ul className="hidden md:flex list-none gap-4 m-0 p-0">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className="text-white no-underline hover:text-[#c89b3c] transition-colors duration-200"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <ul className="flex flex-col list-none gap-2 mt-3 p-0 md:hidden text-center">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                onClick={() => setMenuOpen(false)}
                className="text-white no-underline hover:text-[#c89b3c] transition-colors duration-200 block py-1"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

const navLinks = [
  { to: '/',          label: 'Home'      },
  { to: '/rings',     label: 'Rings'     },
  { to: '/necklaces', label: 'Necklaces' },
  { to: '/bracelets', label: 'Bracelets' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/login',     label: 'Login'     },
  { to: '/register',  label: 'Register'  },
  { to: '/contact',   label: 'Feedback'  },
]

export default Navbar
