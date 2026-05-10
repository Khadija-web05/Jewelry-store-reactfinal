import { useState } from 'react'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

function Dashboard() {
  const [stockActionResult, setStockActionResult] = useState('')
  const [categorySearch, setCategorySearch] = useState('Rings')
  const [categoryResult, setCategoryResult] = useState('')
  const [priceSearch, setPriceSearch] = useState('')
  const [priceResult, setPriceResult] = useState('')

  function showStockAction(actionName: string) {
    setStockActionResult(actionName + ' section is opened. You can manage jewelry stock here.')
    alert(actionName + ' option selected.')
  }

  function searchByCategory() {
    setCategoryResult('Showing products for category: ' + categorySearch)
  }

  function searchByPrice() {
    if (priceSearch === '') {
      alert('Please enter price.')
    } else {
      setPriceResult('Showing products under price: $' + priceSearch)
    }
  }

  return (
    <div>
      <Navbar />
      <Header title="Jewelry Store Dashboard" subtitle="Manage jewelry stock, cart, search and product records." />

      <main className="dashboard-page">
        <h2>Stock Management</h2>

        <section className="dashboard-section">
          <div>
            <h3>View All Stock</h3>
            <p>View all rings, necklaces and bracelets.</p>
            <button onClick={() => showStockAction('View All Stock')}>Open</button>
          </div>

          <div>
            <h3>Delete Stock</h3>
            <p>Remove unavailable jewelry stock.</p>
            <button onClick={() => showStockAction('Delete Stock')}>Open</button>
          </div>

          <div>
            <h3>Update Stock</h3>
            <p>Update jewelry price and quantity.</p>
            <button onClick={() => showStockAction('Update Stock')}>Open</button>
          </div>

          <div>
            <h3>Insert New Stock</h3>
            <p>Add new jewelry products.</p>
            <button onClick={() => showStockAction('Insert New Stock')}>Open</button>
          </div>
        </section>

        <p>{stockActionResult}</p>

        <h2>Graphical Stock View</h2>

        <section className="dashboard-section">
          <p>Rings Stock: 80%</p>
          <p>Necklaces Stock: 60%</p>
          <p>Bracelets Stock: 45%</p>
        </section>

        <h2>Cart View</h2>

        <section className="dashboard-section">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Gold Ring</td>
                <td>1</td>
                <td>$200</td>
              </tr>

              <tr>
                <td>Silver Necklace</td>
                <td>1</td>
                <td>$180</td>
              </tr>

              <tr>
                <td>Classic Bracelet</td>
                <td>2</td>
                <td>$320</td>
              </tr>
            </tbody>
          </table>
        </section>

        <h2>Search Products</h2>

        <section className="dashboard-section">
          <div>
            <h3>Search by Category</h3>
            <label>Select Category</label>
            <select value={categorySearch} onChange={e => setCategorySearch(e.target.value)}>
              <option>Rings</option>
              <option>Necklaces</option>
              <option>Bracelets</option>
            </select>
            <button onClick={searchByCategory}>Search</button>
            <p>{categoryResult}</p>
          </div>

          <div>
            <h3>Search by Price</h3>
            <label>Enter Maximum Price</label>
            <input type="number" value={priceSearch} onChange={e => setPriceSearch(e.target.value)} />
            <button onClick={searchByPrice}>Search</button>
            <p>{priceResult}</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Dashboard