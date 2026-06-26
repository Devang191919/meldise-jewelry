import { Link } from 'react-router-dom'
import { collections } from '../../../config/collections'

export function BulkUploadCollectionsPage() {
  const mappings = [
    { sku: 'MLD-RG-001', product: 'Ethereal Solitaire', collection: 'ladies-rings' },
    { sku: 'MLD-NK-001', product: 'Celestial Gold Chain', collection: 'necklaces' },
    { sku: 'MLD-ER-001', product: 'Lumina Studs', collection: 'earrings' },
    { sku: 'MLD-PD-001', product: 'Heritage Pendant', collection: 'pendants' },
  ]

  return (
    <div className="border border-neutral-200 bg-white p-8">
      <h2 className="font-headline-sm mb-2">Collection Mapping</h2>
      <p className="font-body-md mb-8 text-[#4c4546]">Assign products to collection categories</p>

      <table className="w-full">
        <thead>
          <tr className="border-b border-neutral-100 font-label-md text-left text-[#848484]">
            <th className="pb-4">SKU</th>
            <th className="pb-4">PRODUCT</th>
            <th className="pb-4">COLLECTION</th>
            <th className="pb-4">STATUS</th>
          </tr>
        </thead>
        <tbody>
          {mappings.map((row) => (
            <tr key={row.sku} className="border-b border-neutral-50">
              <td className="py-4 font-body-md">{row.sku}</td>
              <td className="py-4 font-body-md">{row.product}</td>
              <td className="py-4">
                <select defaultValue={row.collection} className="border border-neutral-200 p-2 font-label-md">
                  {collections.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </td>
              <td className="py-4">
                <span className="bg-[#9ef4cf] px-3 py-1 font-label-md text-[10px] text-[#117255]">MAPPED</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-8 flex gap-4">
        <Link to="/admin/bulk-upload/images" className="border border-black px-8 py-3 font-label-lg hover:bg-neutral-50">BACK</Link>
        <Link to="/admin/bulk-upload/validation" className="bg-black px-8 py-3 font-label-lg text-white hover:bg-neutral-800">CONTINUE</Link>
      </div>
    </div>
  )
}
