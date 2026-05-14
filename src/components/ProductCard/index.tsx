// Reusable product card used by Rings, Necklaces, Bracelets pages

interface ProductCardProps {
  image: string
  alt: string
  name: string
  price: string
  onBuy: () => void
}

function ProductCard({ image, alt, name, price, onBuy }: ProductCardProps) {
  return (
    <div className="flex flex-col w-60 min-h-[430px] bg-white border border-[#d8b6bd] rounded-[10px] p-[14px] text-center hover:border-[#8b3a4a] transition-colors duration-200">
      <img
        src={image}
        alt={alt}
        className="w-full h-[220px] object-cover rounded-[6px] mb-2"
      />
      <h3 className="text-[#5c2d36] text-base font-semibold my-2">{name}</h3>
      <p className="text-[#2b2b2b] leading-relaxed mb-2">{price}</p>
      <button
        onClick={onBuy}
        className="mt-auto bg-[#8b3a4a] text-white border border-[#8b3a4a] px-4 py-[10px] rounded-[6px] cursor-pointer hover:bg-[#c89b3c] hover:border-[#c89b3c] transition-colors duration-200"
      >
        Buy Now
      </button>
    </div>
  )
}

export default ProductCard
