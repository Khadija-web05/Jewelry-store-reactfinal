import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

function Bracelets() {
  function showMessage(productName: string) {
    alert(productName + ' added to cart successfully!')
  }

  return (
    <div>
      <Navbar />
      <Header title="Bracelets Collection" subtitle="Simple and elegant bracelets for every style." />

      <main className="product-page">
        <section className="product-section">
          <div>
            <img src="/images/bracelet1.jpg" alt="Gold Bracelet" />
            <h3>Gold Bracelet</h3>
            <p>Price: $220</p>
            <button onClick={() => showMessage('Gold Bracelet')}>Buy Now</button>
          </div>

          <div>
            <img src="/images/bracelet2.jpg" alt="Silver Bracelet" />
            <h3>Silver Bracelet</h3>
            <p>Price: $140</p>
            <button onClick={() => showMessage('Silver Bracelet')}>Buy Now</button>
          </div>

          <div>
            <img src="/images/bracelet3.jpg" alt="Classic Bracelet" />
            <h3>Classic Bracelet</h3>
            <p>Price: $160</p>
            <button onClick={() => showMessage('Classic Bracelet')}>Buy Now</button>
          </div>
        </section>

        <h2>Bracelet Price Table</h2>

        <section className="product-section">
          <table>
            <thead>
              <tr>
                <th>Bracelet Name</th>
                <th>Material</th>
                <th>Price</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Gold Bracelet</td>
                <td>Gold</td>
                <td>$220</td>
              </tr>

              <tr>
                <td>Silver Bracelet</td>
                <td>Silver</td>
                <td>$140</td>
              </tr>

              <tr>
                <td>Classic Bracelet</td>
                <td>Mixed</td>
                <td>$160</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Bracelets