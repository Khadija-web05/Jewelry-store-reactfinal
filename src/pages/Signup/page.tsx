import { useState } from 'react'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function registerPageUser() {
    if (name === '' || email === '' || password === '') {
      alert('Please fill all fields.')
    } else {
      localStorage.setItem('registeredName', name)
      localStorage.setItem('registeredEmail', email)
      localStorage.setItem('registeredPassword', password)
      alert('Registration successful. Now login.')
    }
  }

  return (
    <div>
      <Navbar />
      <Header title="Customer Registration" subtitle="Create your jewelry store account." />

      <div className="form-container">
        <h2>Register</h2>
        <form>
          <div>
            <label>Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <button type="button" className="primary-button" onClick={registerPageUser}>Register</button>
        </form>
      </div>

      <Footer />
    </div>
  )
}

export default Signup
