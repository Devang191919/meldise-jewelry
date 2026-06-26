import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useAdmin } from '../../context/AdminContext'
import { clearProductDraft, loadProductDraft } from '../../utils/productDraft'

export function ManageVariantsPage() {
  const navigate = useNavigate()
  const { showToast } = useApp()
  const { addCustomInventoryItem } = useAdmin()
  const draft = loadProductDraft()
  const productName = draft?.name ?? 'Ethereal Solitaire Ring'

  const karats = ['18KT', '14KT', '9KT']
  const colors = ['Rose', 'Yellow', 'White']
  const qualities = ['CVD', 'VS-SI-HI']

  const handlePublish = () => {
    const data = draft ?? {
      name: productName,
      description: '',
      sku: `MLD-NEW-${Date.now()}`,
      price: 8450,
      collection: 'ladies-rings',
      material: '18K Gold',
    }
    addCustomInventoryItem(data)
    clearProductDraft()
    showToast(`${data.name} published to inventory`)
    navigate('/admin/products')
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline-md">Manage Variants</h1>
        <p className="font-body-md mt-2 text-[#4c4546]">Configure product options for {productName}</p>
      </div>

      <div className="space-y-8">
        <section className="border border-neutral-200 bg-white p-8">
          <h2 className="font-headline-sm mb-6 uppercase tracking-widest">Gold Purity</h2>
          <div className="flex flex-wrap gap-4">
            {karats.map((k, i) => (
              <label key={k} className="flex cursor-pointer items-center gap-3 border border-neutral-200 px-6 py-4">
                <input type="checkbox" defaultChecked={i < 2} />
                <span className="font-label-md">{k}</span>
              </label>
            ))}
          </div>
        </section>

        <section className="border border-neutral-200 bg-white p-8">
          <h2 className="font-headline-sm mb-6 uppercase tracking-widest">Gold Color</h2>
          <div className="flex flex-wrap gap-4">
            {colors.map((c) => (
              <label key={c} className="flex cursor-pointer items-center gap-3 border border-neutral-200 px-6 py-4">
                <input type="checkbox" defaultChecked />
                <span className="font-label-md">{c}</span>
              </label>
            ))}
          </div>
        </section>

        <section className="border border-neutral-200 bg-white p-8">
          <h2 className="font-headline-sm mb-6 uppercase tracking-widest">Diamond Quality</h2>
          <div className="flex flex-wrap gap-4">
            {qualities.map((q) => (
              <label key={q} className="flex cursor-pointer items-center gap-3 border border-neutral-200 px-6 py-4">
                <input type="checkbox" defaultChecked />
                <span className="font-label-md">{q}</span>
              </label>
            ))}
          </div>
        </section>

        <section className="border border-neutral-200 bg-white p-8">
          <h2 className="font-headline-sm mb-6 uppercase tracking-widest">Variant Matrix Preview</h2>
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-100 font-label-md text-left text-[#848484]">
                <th className="pb-4">Variant</th>
                <th className="pb-4">SKU</th>
                <th className="pb-4">Price</th>
                <th className="pb-4">Stock</th>
              </tr>
            </thead>
            <tbody>
              {[
                { variant: '18KT / Rose / CVD', sku: `${draft?.sku ?? 'MLD-RG-001'}-18R-CVD`, price: `$${(draft?.price ?? 8450).toLocaleString()}`, stock: 12 },
                { variant: '18KT / Yellow / CVD', sku: `${draft?.sku ?? 'MLD-RG-001'}-18Y-CVD`, price: `$${(draft?.price ?? 8450).toLocaleString()}`, stock: 8 },
                { variant: '14KT / Rose / VS-SI-HI', sku: `${draft?.sku ?? 'MLD-RG-001'}-14R-VS`, price: `$${Math.round((draft?.price ?? 8450) * 0.73).toLocaleString()}`, stock: 5 },
              ].map((row) => (
                <tr key={row.sku} className="border-b border-neutral-50 font-body-md">
                  <td className="py-4">{row.variant}</td>
                  <td className="py-4 text-[#848484]">{row.sku}</td>
                  <td className="py-4">{row.price}</td>
                  <td className="py-4">
                    <input type="number" defaultValue={row.stock} className="w-20 border border-neutral-200 p-2 text-center" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="flex gap-4">
          <Link to="/admin/products/new" className="border border-black px-8 py-4 font-label-lg hover:bg-neutral-50">
            BACK
          </Link>
          <button type="button" onClick={handlePublish} className="bg-black px-8 py-4 font-label-lg text-white hover:bg-neutral-800">
            PUBLISH PRODUCT
          </button>
        </div>
      </div>
    </div>
  )
}
