import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { getCollectionName } from '../../config/collections'
import { products } from '../../config/products'
import { Breadcrumbs } from '../../components/ui/Breadcrumbs'
import { ProductCard } from '../../components/ui/ProductCard'

type SortOption = 'featured' | 'price-low' | 'price-high' | 'name'

export function CollectionsPage() {
  const { slug } = useParams()
  const collectionName = getCollectionName(slug)
  const [materials, setMaterials] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<string>('')
  const [tags, setTags] = useState<string[]>([])
  const [sort, setSort] = useState<SortOption>('featured')
  const [page, setPage] = useState(1)

  let filtered = slug ? products.filter((p) => p.collection === slug) : products

  if (materials.length > 0) {
    filtered = filtered.filter((p) => {
      if (materials.includes('GOLD')) return p.price > 500
      if (materials.includes('DIAMOND')) return p.price > 2000
      return true
    })
  }

  if (priceRange === 'under-500') filtered = filtered.filter((p) => p.price < 500)
  if (priceRange === 'mid') filtered = filtered.filter((p) => p.price >= 500 && p.price <= 2000)
  if (priceRange === 'above') filtered = filtered.filter((p) => p.price > 2000)

  if (sort === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sort === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price)
  if (sort === 'name') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name))

  const perPage = 6
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const paged = filtered.slice((page - 1) * perPage, page * perPage)

  const toggleMaterial = (m: string) => {
    setMaterials((prev) => (prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]))
    setPage(1)
  }

  const toggleTag = (tag: string) => {
    setTags((prev) => (prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]))
    setPage(1)
  }

  return (
    <main className="mx-auto max-w-[1280px] px-8 pt-32 pb-20">
      <Breadcrumbs
        items={[
          { label: 'HOME', path: '/' },
          { label: 'COLLECTIONS', path: '/collections' },
          ...(slug ? [{ label: collectionName.toUpperCase() }] : []),
        ]}
      />
      <div className="mb-16">
        <h1 className="font-headline-lg mb-4">{collectionName}</h1>
        <p className="font-body-md max-w-2xl text-[#4c4546]">
          A curated selection of timeless pieces designed to capture light and attention.
        </p>
      </div>

      <div className="flex flex-col gap-12 md:flex-row">
        <aside className="w-full shrink-0 md:w-64">
          <div className="sticky top-32 space-y-10">
            <div>
              <h3 className="font-label-lg mb-6 border-b border-[#e2e2e2] pb-2">Material</h3>
              <div className="space-y-3">
                {['GOLD', 'SILVER', 'DIAMOND'].map((m) => (
                  <label key={m} className="group flex cursor-pointer items-center gap-3">
                    <input type="checkbox" checked={materials.includes(m)} onChange={() => toggleMaterial(m)} className="h-4 w-4 rounded-none border-[#7e7576] text-black focus:ring-0" />
                    <span className="font-label-md text-[#4c4546] group-hover:text-black">{m}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-label-lg mb-6 border-b border-[#e2e2e2] pb-2">Price</h3>
              <div className="space-y-3">
                {[
                  { id: 'under-500', label: 'UNDER $500' },
                  { id: 'mid', label: '$500 - $2,000' },
                  { id: 'above', label: 'ABOVE $2,000' },
                ].map((p) => (
                  <label key={p.id} className="group flex cursor-pointer items-center gap-3">
                    <input type="radio" name="price" checked={priceRange === p.id} onChange={() => { setPriceRange(p.id); setPage(1) }} className="border-[#7e7576] text-black focus:ring-0" />
                    <span className="font-label-md text-[#4c4546] group-hover:text-black">{p.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-label-lg mb-6 border-b border-[#e2e2e2] pb-2">Collections</h3>
              <div className="flex flex-wrap gap-2">
                {['ETHEREAL', 'MIDNIGHT', 'HERITAGE'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 font-label-md transition-colors ${tags.includes(tag) ? 'bg-black text-white' : 'bg-[#eeeeee] text-[#4c4546] hover:bg-[#e8e8e8]'}`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            {(materials.length > 0 || priceRange || tags.length > 0) && (
              <button type="button" onClick={() => { setMaterials([]); setPriceRange(''); setTags([]); setPage(1) }} className="font-label-md text-[#848484] underline hover:text-black">
                CLEAR FILTERS
              </button>
            )}
          </div>
        </aside>

        <div className="flex-1">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#e2e2e2] pb-4">
            <span className="font-label-md text-[#848484]">SHOWING {paged.length} OF {filtered.length} PRODUCTS</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortOption)} className="border border-neutral-200 bg-white px-3 py-2 font-label-md outline-none">
              <option value="featured">SORT BY: FEATURED</option>
              <option value="price-low">PRICE: LOW TO HIGH</option>
              <option value="price-high">PRICE: HIGH TO LOW</option>
              <option value="name">NAME: A-Z</option>
            </select>
          </div>

          {paged.length === 0 ? (
            <p className="py-20 text-center font-body-md text-neutral-500">No products match your filters.</p>
          ) : (
            <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {paged.map((p) => (
                <ProductCard key={p.id} product={p} showQuickView />
              ))}
            </div>
          )}

          <div className="mt-16 flex justify-center gap-4 font-label-md text-[#848484]">
            <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="hover:text-black disabled:opacity-30">PREVIOUS</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" onClick={() => setPage(n)} className={page === n ? 'bg-black px-3 py-1 text-white' : 'hover:text-black'}>
                {n}
              </button>
            ))}
            <button type="button" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)} className="hover:text-black disabled:opacity-30">NEXT</button>
          </div>
        </div>
      </div>
    </main>
  )
}
