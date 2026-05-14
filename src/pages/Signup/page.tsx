import { useState } from 'react'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'
import FormContainer from '../../components/FormContainer/index'

function Signup() {
  const [name, setName]         = useState('')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')

  function registerPageUser() {
    if (name === '' || email === '' || password === '') {
      alert('Please fill all fields.')
    } else {
      localStorage.setItem('registeredName',     name)
      localStorage.setItem('registeredEmail',    email)
      localStorage.setItem('registeredPassword', password)
      alert('Registration successful. Now login.')
    }
  }

  const inputClass =
    'w-full px-[9px] py-[9px] border border-[#d8b6bd] rounded-[6px] box-border focus:outline-none focus:border-[#c89b3c]'

  return (
    <div>
      <Navbar />
      <Header title="Customer Registration" subtitle="Create your jewelry store account." />

      <FormContainer title="Register">
        <form>
          <div className="mb-3">
            <label className="block mb-1.5 text-[#2b2b2b]">Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="mb-3">
            <label className="block mb-1.5 text-[#2b2b2b]">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="mb-3">
            <label className="block mb-1.5 text-[#2b2b2b]">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={inputClass}
            />
          </div>

          <button
            type="button"
            onClick={registerPageUser}
            className="bg-[#8b3a4a] text-white border border-[#8b3a4a] px-4 py-[10px] rounded-[6px] cursor-pointer hover:bg-[#c89b3c] hover:border-[#c89b3c] transition-colors duration-200"
          >
            Register
          </button>
        </form>
      </FormContainer>

      <Footer />
    </div>
  )
}

export default Signup
