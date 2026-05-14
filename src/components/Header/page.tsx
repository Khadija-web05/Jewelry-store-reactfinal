interface HeaderProps {
  title: string
  subtitle: string
}

function Header({ title, subtitle }: HeaderProps) {
  return (
    <div className="text-center py-8 px-3 bg-[#f8e8ec]">
      <h1 className="text-[#5c2d36] text-3xl font-semibold m-0 mb-2">{title}</h1>
      <p className="text-[#5c2d36] leading-relaxed m-0">{subtitle}</p>
    </div>
  )
}

export default Header
