import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-[#8b3a4a] text-white text-center p-4 mt-8">
      <div className="flex justify-center">
        <div>
          <h2 className="text-white text-xl font-semibold mb-1">Jewelry Store</h2>
          <p className="leading-relaxed mb-1">Elegant jewelry for everyone.</p>
          <p className="leading-relaxed mb-1">© 2026 Jewelry Store</p>
          <p className="leading-relaxed">
            <Link
              to="/"
              className="text-white no-underline hover:text-[#c89b3c] transition-colors duration-200"
            >
              Back to Home
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
