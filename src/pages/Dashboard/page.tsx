import { useState } from 'react'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

// ── Shared Tailwind class strings ──────────────────────────────────────────
const cardClass =
  'flex flex-col w-60 bg-white border border-[#d8b6bd] rounded-[10px] p-[14px] text-center hover:border-[#8b3a4a] transition-colors duration-200'

const btnClass =
  'mt-auto bg-[#8b3a4a] text-white border border-[#8b3a4a] px-4 py-[10px] rounded-[6px] cursor-pointer hover:bg-[#c89b3c] hover:border-[#c89b3c] transition-colors duration-200'

const inputClass =
  'w-full px-[9px] py-[9px] border border-[#d8b6bd] rounded-[6px] box-border focus:outline-none focus:border-[#c89b3c] mb-2'

const sectionClass = 'flex flex-wrap justify-center gap-5 my-9 mx-3'

const h2Class = 'text-center text-[#5c2d36] text-xl font-semibold mt-6 mb-2'
const h3Class = 'text-[#5c2d36] text-base font-semibold my-2'

// ── Stock bar data ─────────────────────────────────────────────────────────
const stockItems = [
  { label: 'Rings',     pct: 80 },
  { label: 'Necklaces', pct: 60 },
  { label: 'Bracelets', pct: 45 },
]

// ── Cart data ──────────────────────────────────────────────────────────────
const cartRows = [
  { product: 'Gold Ring',       qty: 1, price: '$200' },
  { product: 'Silver Necklace', qty: 1, price: '$180' },
  { product: 'Classic Bracelet',qty: 2, price: '$320' },
]

function Dashboard() {
  const [stockActionResult, setStockActionResult] = useState('')
  const [categorySearch,    setCategorySearch]    = useState('Rings')
  const [categoryResult,    setCategoryResult]    = useState('')
  const [priceSearch,       setPriceSearch]       = useState('')
  const [priceResult,       setPriceResult]       = useState('')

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
      <Header
        title="Jewelry Store Dashboard"
        subtitle="Manage jewelry stock, cart, search and product records."
      />

      <main className="p-5">

        {/* ── Stock Management ── */}
        <h2 className={h2Class}>Stock Management</h2>

        <section className={sectionClass}>
          {[
            { title: 'View All Stock',   desc: 'View all rings, necklaces and bracelets.' },
            { title: 'Delete Stock',     desc: 'Remove unavailable jewelry stock.'        },
            { title: 'Update Stock',     desc: 'Update jewelry price and quantity.'       },
            { title: 'Insert New Stock', desc: 'Add new jewelry products.'                },
          ].map((item) => (
            <div key={item.title} className={cardClass}>
              <h3 className={h3Class}>{item.title}</h3>
              <p className="text-[#2b2b2b] leading-relaxed mb-2">{item.desc}</p>
              <button className={btnClass} onClick={() => showStockAction(item.title)}>
                Open
              </button>
            </div>
          ))}
        </section>

        {stockActionResult && (
          <p className="text-center text-[#5c2d36] leading-relaxed my-2">{stockActionResult}</p>
        )}

        {/* ── Graphical Stock View ── */}
        <h2 className={h2Class}>Graphical Stock View</h2>

        <div className="max-w-[800px] mx-auto my-5 px-3">
          {stockItems.map((item) => (
            <div key={item.label} className="flex items-center mb-[14px] gap-3">
              <span className="w-[120px] text-[#2b2b2b] text-sm shrink-0">{item.label}</span>
              <div className="flex-1 bg-[#f8e8ec] border border-[#d8b6bd] rounded-[6px] overflow-hidden">
                <div
                  className="h-[26px] bg-[#8b3a4a] text-white text-center text-sm leading-[26px] rounded-[6px]"
                  style={{ width: `${item.pct}%` }}
                >
                  {item.pct}%
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Cart View ── */}
        <h2 className={h2Class}>Cart View</h2>

        <section className={sectionClass}>
          <div className="w-full overflow-x-auto max-w-[800px]">
            <table className="w-full border-collapse bg-white min-w-[300px]">
              <thead className="bg-[#8b3a4a] text-white">
                <tr>
                  <th className="p-3 border border-[#d8b6bd] text-center">Product</th>
                  <th className="p-3 border border-[#d8b6bd] text-center">Quantity</th>
                  <th className="p-3 border border-[#d8b6bd] text-center">Price</th>
                </tr>
              </thead>
              <tbody>
                {cartRows.map((row, i) => (
                  <tr
                    key={row.product}
                    className={`${i % 2 === 0 ? 'bg-[#f8e8ec]' : 'bg-white'} hover:bg-[#f3d9df] transition-colors duration-150`}
                  >
                    <td className="p-3 border border-[#d8b6bd] text-center">{row.product}</td>
                    <td className="p-3 border border-[#d8b6bd] text-center">{row.qty}</td>
                    <td className="p-3 border border-[#d8b6bd] text-center">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Search Products ── */}
        <h2 className={h2Class}>Search Products</h2>

        <section className={sectionClass}>

          {/* Search by Category */}
          <div className={cardClass}>
            <h3 className={h3Class}>Search by Category</h3>
            <label className="block mb-1.5 text-[#2b2b2b] text-sm">Select Category</label>
            <select
              value={categorySearch}
              onChange={e => setCategorySearch(e.target.value)}
              className={inputClass}
            >
              <option>Rings</option>
              <option>Necklaces</option>
              <option>Bracelets</option>
            </select>
            <button className={btnClass} onClick={searchByCategory}>Search</button>
            {categoryResult && (
              <p className="mt-2 text-[#5c2d36] text-sm leading-relaxed">{categoryResult}</p>
            )}
          </div>

          {/* Search by Price */}
          <div className={cardClass}>
            <h3 className={h3Class}>Search by Price</h3>
            <label className="block mb-1.5 text-[#2b2b2b] text-sm">Enter Maximum Price</label>
            <input
              type="number"
              value={priceSearch}
              onChange={e => setPriceSearch(e.target.value)}
              className={inputClass}
            />
            <button className={btnClass} onClick={searchByPrice}>Search</button>
            {priceResult && (
              <p className="mt-2 text-[#5c2d36] text-sm leading-relaxed">{priceResult}</p>
            )}
          </div>

        </section>

      </main>

      <Footer />
    </div>
  )
}

export default Dashboard
