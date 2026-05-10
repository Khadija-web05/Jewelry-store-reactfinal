import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

function Necklaces() {
  function showMessage(productName: string) {
    alert(productName + ' added to cart successfully!')
  }

  return (
    <div>
      <Navbar />
      <Header title="Necklaces Collection" subtitle="Elegant necklaces for gifts, parties and daily wear." />

      <main className="product-page">
        <section className="product-section">
          <div>
            <img src="/images/necklace1.jpg" alt="Gold Necklace" />
            <h3>Gold Necklace</h3>
            <p>Price: $300</p>
            <button onClick={() => showMessage('Gold Necklace')}>Buy Now</button>
          </div>

          <div>
            <img src="/images/necklace2.jpg" alt="Silver Necklace" />
            <h3>Silver Necklace</h3>
            <p>Price: $180</p>
            <button onClick={() => showMessage('Silver Necklace')}>Buy Now</button>
          </div>

          <div>
            <img src="/images/necklace3.jpg" alt="Pearl Necklace" />
            <h3>Pearl Necklace</h3>
            <p>Price: $250</p>
            <button onClick={() => showMessage('Pearl Necklace')}>Buy Now</button>
          </div>
        </section>

        <h2>Necklace Price Table</h2>

        <section className="product-section">
          <table>
            <thead>
              <tr>
                <th>Necklace Name</th>
                <th>Material</th>
                <th>Price</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Gold Necklace</td>
                <td>Gold</td>
                <td>$300</td>
              </tr>

              <tr>
                <td>Silver Necklace</td>
                <td>Silver</td>
                <td>$180</td>
              </tr>

              <tr>
                <td>Pearl Necklace</td>
                <td>Pearl</td>
                <td>$250</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Necklaces