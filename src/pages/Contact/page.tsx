import { useState } from 'react'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

function Contact() {
  const [feedbackName, setFeedbackName] = useState('')
  const [feedbackProduct, setFeedbackProduct] = useState('Rings')
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [feedbackResult, setFeedbackResult] = useState('')

  function saveFeedback() {
    if (feedbackName === '' || feedbackMessage === '') {
      alert('Please write your name and feedback.')
    } else {
      setFeedbackResult(
        'Thank you ' + feedbackName + '. Your feedback about ' + feedbackProduct + ' is saved: ' + feedbackMessage
      )
      alert('Feedback saved successfully.')
    }
  }

  return (
    <div>
      <Navbar />
      <Header title="Product Feedback" subtitle="Write your feedback about rings, necklaces or bracelets." />

      <div className="form-container">
        <h2>Feedback Form</h2>
        <form>
          <div>
            <label>Name</label>
            <input type="text" value={feedbackName} onChange={e => setFeedbackName(e.target.value)} />
          </div>
          <div>
            <label>Product Type</label>
            <select value={feedbackProduct} onChange={e => setFeedbackProduct(e.target.value)}>
              <option>Rings</option>
              <option>Necklaces</option>
              <option>Bracelets</option>
            </select>
          </div>
          <div>
            <label>Feedback</label>
            <textarea rows={5} value={feedbackMessage} onChange={e => setFeedbackMessage(e.target.value)} />
          </div>
          <button type="button" className="primary-button" onClick={saveFeedback}>Save Feedback</button>
        </form>
        <p>{feedbackResult}</p>
      </div>

      <Footer />
    </div>
  )
}

export default Contact
