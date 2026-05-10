import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home/page'
import Login from './pages/Login/page'
import Signup from './pages/Signup/page'
import Dashboard from './pages/Dashboard/page'
import Rings from './pages/Rings/page'
import Necklaces from './pages/Necklaces/page'
import Bracelets from './pages/Bracelets/page'
import Services from './pages/Services/page'
import Contact from './pages/Contact/page'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/rings" element={<Rings />} />
        <Route path="/necklaces" element={<Necklaces />} />
        <Route path="/bracelets" element={<Bracelets />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App