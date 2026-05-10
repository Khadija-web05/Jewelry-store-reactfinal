import { useState } from 'react'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function loginPageUser() {
    const storedEmail = localStorage.getItem('registeredEmail') || ''
    const storedPassword = localStorage.getItem('registeredPassword') || ''
    const storedName = localStorage.getItem('registeredName') || ''

    if (email === storedEmail && password === storedPassword) {
      alert('Login successful! Welcome ' + storedName + '!')
    } else {
      alert('Invalid email or password.')
    }
  }

  return (
    <div>
      <Navbar />
      <Header title="Customer Login" subtitle="Login to continue shopping." />

      <div className="form-container">
        <h2>Login</h2>
        <form>
          <div>
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
          </div>

          <div>
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          <button type="button" className="primary-button" onClick={loginPageUser}>
            Login
          </button>
        </form>
      </div>

      <Footer />
    </div>
  )
}

export default Login