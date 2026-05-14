// Reusable form wrapper card

interface FormContainerProps {
  title: string
  children: React.ReactNode
}

function FormContainer({ title, children }: FormContainerProps) {
  return (
    <div className="w-[420px] max-w-[95vw] mx-auto my-8 bg-white border border-[#d8b6bd] p-5 rounded-[10px]">
      <h2 className="text-center text-[#5c2d36] text-xl font-semibold mb-4">{title}</h2>
      {children}
    </div>
  )
}

export default FormContainer
