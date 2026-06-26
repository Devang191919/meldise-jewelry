import { Link } from 'react-router-dom'

const history = [
  { date: 'Oct 26, 2023', file: 'inventory_oct_2023.xlsx', rows: 48, status: 'SUCCESS', duration: '2m 34s' },
  { date: 'Oct 15, 2023', file: 'new_collection.xlsx', rows: 12, status: 'SUCCESS', duration: '45s' },
  { date: 'Oct 01, 2023', file: 'inventory_sept.xlsx', rows: 36, status: 'PARTIAL', duration: '1m 58s' },
  { date: 'Sep 20, 2023', file: 'initial_import.xlsx', rows: 148, status: 'SUCCESS', duration: '5m 12s' },
]

export function BulkUploadHistoryPage() {
  return (
    <div className="border border-neutral-200 bg-white p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="font-headline-sm">Import History Log</h2>
          <p className="font-body-md mt-2 text-[#4c4546]">Previous bulk upload sessions</p>
        </div>
        <Link to="/admin/bulk-upload/import" className="bg-black px-6 py-3 font-label-md text-white hover:bg-neutral-800">
          NEW IMPORT
        </Link>
      </div>

      <table className="w-full">
        <thead>
          <tr className="border-b border-neutral-100 font-label-md text-left text-[#848484]">
            <th className="pb-4">DATE</th>
            <th className="pb-4">FILE</th>
            <th className="pb-4">ROWS</th>
            <th className="pb-4">STATUS</th>
            <th className="pb-4">DURATION</th>
          </tr>
        </thead>
        <tbody>
          {history.map((row) => (
            <tr key={row.date + row.file} className="border-b border-neutral-50 font-body-md">
              <td className="py-4">{row.date}</td>
              <td className="py-4">{row.file}</td>
              <td className="py-4">{row.rows}</td>
              <td className="py-4">
                <span className={`font-label-md px-2 py-1 text-[10px] ${
                  row.status === 'SUCCESS' ? 'bg-[#9ef4cf] text-[#117255]' :
                  row.status === 'PARTIAL' ? 'bg-amber-100 text-amber-700' : 'bg-red-50 text-red-600'
                }`}>
                  {row.status}
                </span>
              </td>
              <td className="py-4 text-[#848484]">{row.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-8">
        <Link to="/admin/products" className="font-label-lg underline hover:text-[#4c4546]">
          VIEW UPDATED INVENTORY →
        </Link>
      </div>
    </div>
  )
}
