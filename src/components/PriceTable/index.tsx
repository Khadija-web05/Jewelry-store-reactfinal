// Reusable price table used by product pages

interface TableRow {
  name: string
  material: string
  price: string
}

interface PriceTableProps {
  heading: string
  columnLabel: string   // e.g. "Ring Name", "Necklace Name"
  rows: TableRow[]
}

function PriceTable({ heading, columnLabel, rows }: PriceTableProps) {
  return (
    <>
      <h2 className="text-center text-[#5c2d36] text-xl font-semibold mt-8 mb-2">{heading}</h2>

      <div className="flex flex-wrap justify-center gap-5 my-9 mx-3">
        <div className="w-full overflow-x-auto max-w-[700px]">
          <table className="w-full border-collapse bg-white min-w-[300px]">
            <thead className="bg-[#8b3a4a] text-white">
              <tr>
                <th className="p-3 border border-[#d8b6bd] text-center">{columnLabel}</th>
                <th className="p-3 border border-[#d8b6bd] text-center">Material</th>
                <th className="p-3 border border-[#d8b6bd] text-center">Price</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.name}
                  className={`${i % 2 === 0 ? 'bg-[#f8e8ec]' : 'bg-white'} hover:bg-[#f3d9df] transition-colors duration-150`}
                >
                  <td className="p-3 border border-[#d8b6bd] text-center">{row.name}</td>
                  <td className="p-3 border border-[#d8b6bd] text-center">{row.material}</td>
                  <td className="p-3 border border-[#d8b6bd] text-center">{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default PriceTable
