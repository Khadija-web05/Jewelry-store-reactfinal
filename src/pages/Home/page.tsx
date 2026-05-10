import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <Navbar />

      <Header
        title="Elegant Jewelry Store"
        subtitle="Beautiful rings, necklaces, bracelets and special offers."
      />

      <main className="home-page">
        <h2>Our Jewelry Collection</h2>

        <section className="home-section">
          <div>
            <img src="/images/ring1.jpg" alt="Ring" />
            <h3>Rings</h3>
            <p>Elegant rings for special occasions.</p>
            <Link to="/rings">View Rings</Link>
          </div>

          <div>
            <img src="/images/necklace1.jpg" alt="Necklace" />
            <h3>Necklaces</h3>
            <p>Beautiful necklaces with stylish designs.</p>
            <Link to="/necklaces">View Necklaces</Link>
          </div>

          <div>
            <img src="/images/bracelet1.jpg" alt="Bracelet" />
            <h3>Bracelets</h3>
            <p>Classic bracelets for daily and party use.</p>
            <Link to="/bracelets">View Bracelets</Link>
          </div>
        </section>

        <h2>Promotional Offers</h2>

        <section className="home-section">
          <table>
            <thead>
              <tr>
                <th>Offer</th>
                <th>Product</th>
                <th>Discount</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Wedding Offer</td>
                <td>Gold Ring</td>
                <td>20%</td>
              </tr>

              <tr>
                <td>Gift Offer</td>
                <td>Necklace</td>
                <td>15%</td>
              </tr>

              <tr>
                <td>Festival Offer</td>
                <td>Bracelet</td>
                <td>10%</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default Home