import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

function Rings() {
  function showMessage(productName: string) {
    alert(productName + ' added to cart successfully!')
  }

  return (
    <div>
      <Navbar />
      <Header title="Rings Collection" subtitle="Choose beautiful rings for weddings, gifts and special events." />

      <main className="product-page">
        <section className="product-section">
          <div>
            <img src="/images/ring1.jpg" alt="Gold Ring" />
            <h3>Gold Ring</h3>
            <p>Price: $200</p>
            <button onClick={() => showMessage('Gold Ring')}>Buy Now</button>
          </div>

          <div>
            <img src="/images/ring2.jpg" alt="Diamond Ring" />
            <h3>Diamond Ring</h3>
            <p>Price: $350</p>
            <button onClick={() => showMessage('Diamond Ring')}>Buy Now</button>
          </div>

          <div>
            <img src="/images/ring3.jpg" alt="Silver Ring" />
            <h3>Silver Ring</h3>
            <p>Price: $120</p>
            <button onClick={() => showMessage('Silver Ring')}>Buy Now</button>
          </div>
        </section>

        <h2>Ring Price Table</h2>

        <section className="product-section">
          <table>
            <thead>
              <tr>
                <th>Ring Name</th>
                <th>Material</th>
                <th>Price</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Gold Ring</td>
                <td>Gold</td>
                <td>$200</td>
              </tr>

              <tr>
                <td>Diamond Ring</td>
                <td>Diamond</td>
                <td>$350</td>
              </tr>

              <tr>
                <td>Silver Ring</td>
                <td>Silver</td>
                <td>$120</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Rings