import { useState } from 'react'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'
import FormContainer from '../../components/FormContainer/index'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function loginPageUser() {
    const storedEmail    = localStorage.getItem('registeredEmail')    || ''
    const storedPassword = localStorage.getItem('registeredPassword') || ''
    const storedName     = localStorage.getItem('registeredName')     || ''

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

      <FormContainer title="Login">
        <form>
          <div className="mb-3">
            <label className="block mb-1.5 text-[#2b2b2b]">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-[9px] py-[9px] border border-[#d8b6bd] rounded-[6px] box-border focus:outline-none focus:border-[#c89b3c]"
            />
          </div>

          <div className="mb-3">
            <label className="block mb-1.5 text-[#2b2b2b]">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-[9px] py-[9px] border border-[#d8b6bd] rounded-[6px] box-border focus:outline-none focus:border-[#c89b3c]"
            />
          </div>

          <button
            type="button"
            onClick={loginPageUser}
            className="bg-[#8b3a4a] text-white border border-[#8b3a4a] px-4 py-[10px] rounded-[6px] cursor-pointer hover:bg-[#c89b3c] hover:border-[#c89b3c] transition-colors duration-200"
          >
            Login
          </button>
        </form>
      </FormContainer>

      <Footer />
    </div>
  )
}

export default Login
