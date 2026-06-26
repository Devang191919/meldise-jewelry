import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { collections } from '../../config/collections'
import { saveProductDraft } from '../../utils/productDraft'
import { useApp } from '../../context/AppContext'

export function AddProductPage() {
  const navigate = useNavigate()
  const { showToast } = useApp()
  const [name, setName] = useState('Ethereal Solitaire Ring')
  const [description, setDescription] = useState('')
  const [sku, setSku] = useState('MLD-RG-001')
  const [price, setPrice] = useState('8450')
  const [collection, setCollection] = useState<string>(collections[0]?.slug ?? 'ladies-rings')
  const [material, setMaterial] = useState('18K Gold')

  const buildDraft = () => ({
    name: name.trim() || 'Untitled Product',
    description,
    sku: sku.trim() || `MLD-NEW-${Date.now()}`,
    price: Number(price) || 0,
    collection,
    material,
  })

  const handleContinue = () => {
    saveProductDraft(buildDraft())
    navigate('/admin/products/new/variants')
  }

  const handleSaveDraft = () => {
    saveProductDraft(buildDraft())
    showToast('Draft saved')
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline-md">Add Product</h1>
        <p className="font-body-md mt-2 text-[#4c4546]">General Details</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <section className="border border-neutral-200 bg-white p-8">
            <h2 className="font-headline-sm mb-6 uppercase tracking-widest">Product Information</h2>
            <div className="space-y-6">
              <div>
                <label className="font-label-md mb-2 block text-[#7e7576]">Product Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-neutral-200 p-3 font-body-md focus:border-black focus:outline-none"
                  placeholder="e.g. Ethereal Solitaire Ring"
                />
              </div>
              <div>
                <label className="font-label-md mb-2 block text-[#7e7576]">Description</label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border border-neutral-200 p-3 font-body-md focus:border-black focus:outline-none"
                  placeholder="Product description..."
                />
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="font-label-md mb-2 block text-[#7e7576]">SKU</label>
                  <input
                    type="text"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full border border-neutral-200 p-3 font-body-md"
                    placeholder="MLD-RG-001"
                  />
                </div>
                <div>
                  <label className="font-label-md mb-2 block text-[#7e7576]">Price ($)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full border border-neutral-200 p-3 font-body-md"
                    placeholder="8450"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="border border-neutral-200 bg-white p-8">
            <h2 className="font-headline-sm mb-6 uppercase tracking-widest">Classification</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="font-label-md mb-2 block text-[#7e7576]">Collection</label>
                <select
                  value={collection}
                  onChange={(e) => setCollection(e.target.value)}
                  className="w-full border border-neutral-200 p-3 font-body-md"
                >
                  {collections.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-label-md mb-2 block text-[#7e7576]">Material</label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="w-full border border-neutral-200 p-3 font-body-md"
                >
                  <option>18K Gold</option>
                  <option>Platinum</option>
                  <option>Rose Gold</option>
                </select>
              </div>
              <div>
                <label className="font-label-md mb-2 block text-[#7e7576]">Weight (g)</label>
                <input type="text" className="w-full border border-neutral-200 p-3 font-body-md" placeholder="4.2" />
              </div>
              <div>
                <label className="font-label-md mb-2 block text-[#7e7576]">Diamond Pcs</label>
                <input type="text" className="w-full border border-neutral-200 p-3 font-body-md" placeholder="24" />
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-8 border border-neutral-200 bg-white p-8">
            <h2 className="font-headline-sm mb-6 uppercase tracking-widest">Product Images</h2>
            <div className="mb-6 flex aspect-square items-center justify-center border-2 border-dashed border-neutral-200 bg-neutral-50">
              <p className="font-label-md text-[#848484]">DROP IMAGES HERE</p>
            </div>
            <div className="space-y-4">
              <button
                type="button"
                onClick={handleContinue}
                className="block w-full bg-black py-4 text-center font-label-lg text-white hover:bg-neutral-800"
              >
                CONTINUE TO VARIANTS
              </button>
              <button type="button" onClick={handleSaveDraft} className="w-full border border-black py-4 font-label-lg hover:bg-neutral-50">
                SAVE DRAFT
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
