import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

const collections = [
  {
    image: '/images/ring1.jpg',
    alt: 'Ring',
    title: 'Rings',
    desc: 'Elegant rings for special occasions.',
    link: '/rings',
    linkLabel: 'View Rings',
  },
  {
    image: '/images/necklace1.jpg',
    alt: 'Necklace',
    title: 'Necklaces',
    desc: 'Beautiful necklaces with stylish designs.',
    link: '/necklaces',
    linkLabel: 'View Necklaces',
  },
  {
    image: '/images/bracelet1.jpg',
    alt: 'Bracelet',
    title: 'Bracelets',
    desc: 'Classic bracelets for daily and party use.',
    link: '/bracelets',
    linkLabel: 'View Bracelets',
  },
]

const offers = [
  { offer: 'Wedding Offer', product: 'Gold Ring',  discount: '20%' },
  { offer: 'Gift Offer',    product: 'Necklace',   discount: '15%' },
  { offer: 'Festival Offer',product: 'Bracelet',   discount: '10%' },
]

function Home() {
  return (
    <>
      <Navbar />
      <Header
        title="Elegant Jewelry Store"
        subtitle="Beautiful rings, necklaces, bracelets and special offers."
      />

      <main className="p-5">

        {/* ── Collection heading ── */}
        <h2 className="text-center text-[#5c2d36] text-xl font-semibold mt-6 mb-2">
          Our Jewelry Collection
        </h2>

        {/* ── Collection cards ── */}
        <section className="flex flex-wrap justify-center gap-5 my-9 mx-3">
          {collections.map((item) => (
            <div
              key={item.title}
              className="flex flex-col w-60 min-h-[430px] bg-white border border-[#d8b6bd] rounded-[10px] p-[14px] text-center hover:border-[#8b3a4a] transition-colors duration-200"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-[220px] object-cover rounded-[6px] mb-2"
              />
              <h3 className="text-[#5c2d36] text-base font-semibold my-2">{item.title}</h3>
              <p className="text-[#2b2b2b] leading-relaxed mb-2">{item.desc}</p>
              <Link
                to={item.link}
                className="mt-auto inline-block bg-[#8b3a4a] text-white no-underline px-4 py-[10px] rounded-[6px] hover:bg-[#c89b3c] transition-colors duration-200"
              >
                {item.linkLabel}
              </Link>
            </div>
          ))}
        </section>

        {/* ── Offers heading ── */}
        <h2 className="text-center text-[#5c2d36] text-xl font-semibold mt-6 mb-2">
          Promotional Offers
        </h2>

        {/* ── Offers table ── */}
        <section className="flex flex-wrap justify-center gap-5 my-9 mx-3">
          <div className="w-full overflow-x-auto max-w-[800px]">
            <table className="w-full border-collapse bg-white min-w-[300px]">
              <thead className="bg-[#8b3a4a] text-white">
                <tr>
                  <th className="p-3 border border-[#d8b6bd] text-center">Offer</th>
                  <th className="p-3 border border-[#d8b6bd] text-center">Product</th>
                  <th className="p-3 border border-[#d8b6bd] text-center">Discount</th>
                </tr>
              </thead>
              <tbody>
                {offers.map((row, i) => (
                  <tr
                    key={row.offer}
                    className={`${i % 2 === 0 ? 'bg-[#f8e8ec]' : 'bg-white'} hover:bg-[#f3d9df] transition-colors duration-150`}
                  >
                    <td className="p-3 border border-[#d8b6bd] text-center">{row.offer}</td>
                    <td className="p-3 border border-[#d8b6bd] text-center">{row.product}</td>
                    <td className="p-3 border border-[#d8b6bd] text-center">{row.discount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default Home
