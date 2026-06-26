import { Link } from 'react-router-dom'
import { Check, AlertTriangle } from 'lucide-react'

export function BulkUploadValidationPage() {
  const results = [
    { field: 'Product Names', status: 'valid', count: 48 },
    { field: 'SKU Uniqueness', status: 'valid', count: 48 },
    { field: 'Price Format', status: 'valid', count: 48 },
    { field: 'Image References', status: 'warning', count: 2 },
    { field: 'Collection Mapping', status: 'valid', count: 48 },
  ]

  return (
    <div className="border border-neutral-200 bg-white p-8">
      <h2 className="font-headline-sm mb-2">Data Validation Review</h2>
      <p className="font-body-md mb-8 text-[#4c4546]">Review validation results before processing</p>

      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="border border-neutral-200 p-6 text-center">
          <p className="font-headline-sm text-[#117255]">46</p>
          <p className="font-label-md text-[#848484]">VALID ROWS</p>
        </div>
        <div className="border border-neutral-200 p-6 text-center">
          <p className="font-headline-sm text-amber-600">2</p>
          <p className="font-label-md text-[#848484]">WARNINGS</p>
        </div>
        <div className="border border-neutral-200 p-6 text-center">
          <p className="font-headline-sm">0</p>
          <p className="font-label-md text-[#848484]">ERRORS</p>
        </div>
      </div>

      <div className="space-y-3">
        {results.map((r) => (
          <div key={r.field} className="flex items-center justify-between border border-neutral-100 p-4">
            <div className="flex items-center gap-3">
              {r.status === 'valid' ? (
                <Check size={16} className="text-[#117255]" />
              ) : (
                <AlertTriangle size={16} className="text-amber-600" />
              )}
              <span className="font-body-md">{r.field}</span>
            </div>
            <span className={`font-label-md ${r.status === 'valid' ? 'text-[#117255]' : 'text-amber-600'}`}>
              {r.count} {r.status === 'valid' ? 'PASSED' : 'WARNINGS'}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-4">
        <Link to="/admin/bulk-upload/collections" className="border border-black px-8 py-3 font-label-lg hover:bg-neutral-50">BACK</Link>
        <Link to="/admin/bulk-upload/processing" className="bg-black px-8 py-3 font-label-lg text-white hover:bg-neutral-800">PROCESS IMPORT</Link>
      </div>
    </div>
  )
}
