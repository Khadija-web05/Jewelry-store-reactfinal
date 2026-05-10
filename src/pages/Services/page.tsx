import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

function Services() {
  return (
    <div>
      <Navbar />
      <Header title="Our Services" subtitle="Premium jewelry services for every occasion." />

      <main className="product-page">
        <section className="product-section">
          <div>
            <h3>Custom Design</h3>
            <p>Get your jewelry custom-designed by our expert craftsmen.</p>
          </div>

          <div>
            <h3>Jewelry Repair</h3>
            <p>Professional repair and restoration of your precious jewelry.</p>
          </div>

          <div>
            <h3>Gift Wrapping</h3>
            <p>Elegant gift wrapping available for all purchases.</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Services