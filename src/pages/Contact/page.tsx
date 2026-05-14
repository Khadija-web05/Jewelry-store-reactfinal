import { useState } from 'react'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'
import FormContainer from '../../components/FormContainer/index'

function Contact() {
  const [feedbackName,    setFeedbackName]    = useState('')
  const [feedbackProduct, setFeedbackProduct] = useState('Rings')
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [feedbackResult,  setFeedbackResult]  = useState('')

  function saveFeedback() {
    if (feedbackName === '' || feedbackMessage === '') {
      alert('Please write your name and feedback.')
    } else {
      setFeedbackResult(
        'Thank you ' + feedbackName +
        '. Your feedback about ' + feedbackProduct +
        ' is saved: ' + feedbackMessage
      )
      alert('Feedback saved successfully.')
    }
  }

  const inputClass =
    'w-full px-[9px] py-[9px] border border-[#d8b6bd] rounded-[6px] box-border focus:outline-none focus:border-[#c89b3c]'

  return (
    <div>
      <Navbar />
      <Header
        title="Product Feedback"
        subtitle="Write your feedback about rings, necklaces or bracelets."
      />

      <FormContainer title="Feedback Form">
        <form>
          <div className="mb-3">
            <label className="block mb-1.5 text-[#2b2b2b]">Name</label>
            <input
              type="text"
              value={feedbackName}
              onChange={e => setFeedbackName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="mb-3">
            <label className="block mb-1.5 text-[#2b2b2b]">Product Type</label>
            <select
              value={feedbackProduct}
              onChange={e => setFeedbackProduct(e.target.value)}
              className={inputClass}
            >
              <option>Rings</option>
              <option>Necklaces</option>
              <option>Bracelets</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="block mb-1.5 text-[#2b2b2b]">Feedback</label>
            <textarea
              rows={5}
              value={feedbackMessage}
              onChange={e => setFeedbackMessage(e.target.value)}
              className={inputClass}
            />
          </div>

          <button
            type="button"
            onClick={saveFeedback}
            className="bg-[#8b3a4a] text-white border border-[#8b3a4a] px-4 py-[10px] rounded-[6px] cursor-pointer hover:bg-[#c89b3c] hover:border-[#c89b3c] transition-colors duration-200"
          >
            Save Feedback
          </button>
        </form>

        {feedbackResult && (
          <p className="mt-4 text-[#5c2d36] leading-relaxed">{feedbackResult}</p>
        )}
      </FormContainer>

      <Footer />
    </div>
  )
}

export default Contact
