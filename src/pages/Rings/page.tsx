import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'
import ProductCard from '../../components/ProductCard/index'
import PriceTable from '../../components/PriceTable/index'

const products = [
  { image: '/images/ring1.jpg', alt: 'Gold Ring',    name: 'Gold Ring',    price: 'Price: $200' },
  { image: '/images/ring2.jpg', alt: 'Diamond Ring', name: 'Diamond Ring', price: 'Price: $350' },
  { image: '/images/ring3.jpg', alt: 'Silver Ring',  name: 'Silver Ring',  price: 'Price: $120' },
]

const tableRows = [
  { name: 'Gold Ring',    material: 'Gold',    price: '$200' },
  { name: 'Diamond Ring', material: 'Diamond', price: '$350' },
  { name: 'Silver Ring',  material: 'Silver',  price: '$120' },
]

function Rings() {
  function showMessage(productName: string) {
    alert(productName + ' added to cart successfully!')
  }

  return (
    <div>
      <Navbar />
      <Header
        title="Rings Collection"
        subtitle="Choose beautiful rings for weddings, gifts and special events."
      />

      <main className="p-5">

        {/* ── Product cards ── */}
        <section className="flex flex-wrap justify-center gap-5 my-9 mx-3">
          {products.map((p) => (
            <ProductCard
              key={p.name}
              image={p.image}
              alt={p.alt}
              name={p.name}
              price={p.price}
              onBuy={() => showMessage(p.name)}
            />
          ))}
        </section>

        {/* ── Price table ── */}
        <PriceTable
          heading="Ring Price Table"
          columnLabel="Ring Name"
          rows={tableRows}
        />

      </main>

      <Footer />
    </div>
  )
}

export default Rings
