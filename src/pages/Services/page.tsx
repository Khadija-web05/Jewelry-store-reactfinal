import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

const services = [
  {
    title: 'Custom Design',
    desc: 'Get your jewelry custom-designed by our expert craftsmen.',
  },
  {
    title: 'Jewelry Repair',
    desc: 'Professional repair and restoration of your precious jewelry.',
  },
  {
    title: 'Gift Wrapping',
    desc: 'Elegant gift wrapping available for all purchases.',
  },
]

function Services() {
  return (
    <div>
      <Navbar />
      <Header
        title="Our Services"
        subtitle="Premium jewelry services for every occasion."
      />

      <main className="p-5">
        <section className="flex flex-wrap justify-center gap-5 my-9 mx-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="flex flex-col w-60 min-h-[200px] bg-white border border-[#d8b6bd] rounded-[10px] p-[14px] text-center hover:border-[#8b3a4a] transition-colors duration-200"
            >
              <h3 className="text-[#5c2d36] text-base font-semibold my-2">{s.title}</h3>
              <p className="text-[#2b2b2b] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Services
