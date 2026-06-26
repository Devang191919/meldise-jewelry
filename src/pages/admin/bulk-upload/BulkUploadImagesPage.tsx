import { Link } from 'react-router-dom'
import { products } from '../../../config/products'

export function BulkUploadImagesPage() {
  const rows = products.slice(0, 4)

  return (
    <div className="border border-neutral-200 bg-white p-8">
      <h2 className="font-headline-sm mb-2">Image Ingestion Mapping</h2>
      <p className="font-body-md mb-8 text-[#4c4546]">Match product images to inventory rows</p>

      <div className="space-y-4">
        {rows.map((p, i) => (
          <div key={p.id} className="flex items-center gap-6 border border-neutral-100 p-4">
            <span className="font-label-md w-8 text-[#848484]">#{i + 1}</span>
            <div className="h-16 w-16 overflow-hidden bg-neutral-100">
              <img src={p.image} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-body-md">{p.name}</p>
              <p className="font-label-md text-[#848484]">SKU: MLD-{String(i + 1).padStart(3, '0')}</p>
            </div>
            <select className="border border-neutral-200 p-2 font-label-md">
              <option>image_{i + 1}.jpg</option>
              <option>unassigned</option>
            </select>
            <span className="bg-[#9ef4cf] px-3 py-1 font-label-md text-[10px] text-[#117255]">MAPPED</span>
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-4">
        <Link to="/admin/bulk-upload/import" className="border border-black px-8 py-3 font-label-lg hover:bg-neutral-50">BACK</Link>
        <Link to="/admin/bulk-upload/collections" className="bg-black px-8 py-3 font-label-lg text-white hover:bg-neutral-800">CONTINUE</Link>
      </div>
    </div>
  )
}
