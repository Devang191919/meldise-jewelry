import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ChevronDown } from 'lucide-react'
import {
  useAdmin,
  adminCollectionOptions,
  adminMaterialOptions,
  adminStatusOptions,
  type InventoryStatus,
} from '../../context/AdminContext'
import { formatPrice } from '../../config/products'
import { useApp } from '../../context/AppContext'

const statusColors: Record<InventoryStatus, string> = {
  'IN STOCK': 'bg-green-500',
  'LOW STOCK': 'bg-red-500',
  'OUT OF STOCK': 'bg-neutral-400',
}

export function ProductInventoryPage() {
  const {
    pagedInventory,
    totalInventory,
    page,
    pageCount,
    setPage,
    collectionFilter,
    materialFilter,
    statusFilter,
    setCollectionFilter,
    setMaterialFilter,
    setStatusFilter,
    deleteInventoryItem,
    updateInventoryStatus,
    searchQuery,
    clearFilters,
    inventory,
  } = useAdmin()
  const { showToast } = useApp()
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  const start = totalInventory === 0 ? 0 : (page - 1) * 6 + 1
  const end = Math.min(page * 6, totalInventory)

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-md">Product Inventory</h1>
          <p className="font-body-md mt-2 text-[#4c4546]">
            Managing {inventory.length} handcrafted articles across collections.
          </p>
        </div>
        <div className="flex gap-4">
          <Link to="/admin/bulk-upload/import" className="border border-black px-6 py-3 font-label-md hover:bg-neutral-50">
            BULK UPLOAD
          </Link>
          <Link to="/admin/products/new" className="bg-black px-6 py-3 font-label-md text-white hover:bg-neutral-800">
            ADD PRODUCT
          </Link>
        </div>
      </div>

      <div className="mb-8 space-y-4">
        <div>
          <p className="font-label-md mb-3 text-[#848484]">COLLECTION</p>
          <div className="flex flex-wrap gap-2">
            {adminCollectionOptions.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCollectionFilter(c)}
                className={`px-4 py-2 font-label-md transition-colors ${
                  collectionFilter === c ? 'bg-black text-white' : 'border border-neutral-200 hover:bg-neutral-50'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="font-label-md mb-3 text-[#848484]">MATERIAL</p>
          <div className="flex flex-wrap gap-2">
            {adminMaterialOptions.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMaterialFilter(m)}
                className={`px-4 py-2 font-label-md transition-colors ${
                  materialFilter === m ? 'bg-black text-white' : 'border border-neutral-200 hover:bg-neutral-50'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="font-label-md mb-3 text-[#848484]">STATUS</p>
          <div className="flex flex-wrap gap-2">
            {adminStatusOptions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`px-4 py-2 font-label-md transition-colors ${
                  statusFilter === s ? 'bg-black text-white' : 'border border-neutral-200 hover:bg-neutral-50'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        {(collectionFilter !== 'ALL' || materialFilter !== 'ALL' || statusFilter !== 'ALL' || searchQuery) && (
          <button type="button" onClick={clearFilters} className="font-label-md text-[#848484] underline hover:text-black">
            CLEAR ALL FILTERS{searchQuery ? ` (search: "${searchQuery}")` : ''}
          </button>
        )}
      </div>

      <div className="border border-neutral-200 bg-white">
        {pagedInventory.length === 0 ? (
          <p className="p-12 text-center font-body-md text-neutral-500">No products match your filters.</p>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-100 font-label-md text-left text-[#848484]">
                <th className="px-6 py-4">ARTICLE</th>
                <th className="px-6 py-4">SKU</th>
                <th className="px-6 py-4">COLLECTION</th>
                <th className="px-6 py-4">STATUS</th>
                <th className="px-6 py-4">PRICE</th>
                <th className="px-6 py-4">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {pagedInventory.map((item) => (
                <tr key={item.sku} className="border-b border-neutral-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <img src={item.image} alt="" className="h-12 w-12 object-cover" />
                      <div>
                        <p className="font-headline-sm text-sm">{item.name}</p>
                        <p className="font-body-md text-xs text-[#848484]">{item.detail}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-body-md text-[#848484]">{item.sku}</td>
                  <td className="px-6 py-4 font-label-md">{item.collection}</td>
                  <td className="px-6 py-4">
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setOpenMenu(openMenu === item.sku ? null : item.sku)}
                        className="flex items-center gap-2 font-label-md"
                      >
                        <span className={`h-2 w-2 rounded-full ${statusColors[item.status]}`} />
                        {item.status}
                        <ChevronDown size={12} />
                      </button>
                      {openMenu === item.sku && (
                        <div className="absolute left-0 z-20 mt-2 min-w-[140px] border border-neutral-200 bg-white shadow-lg">
                          {(['IN STOCK', 'LOW STOCK', 'OUT OF STOCK'] as InventoryStatus[]).map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => {
                                updateInventoryStatus(item.sku, s)
                                setOpenMenu(null)
                                showToast(`Status updated to ${s}`)
                              }}
                              className="block w-full px-4 py-2 text-left font-label-md hover:bg-neutral-50"
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-body-md">{formatPrice(item.price)}</td>
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => {
                        deleteInventoryItem(item.sku)
                        showToast(`${item.name} removed from inventory`, 'info')
                      }}
                      className="flex items-center gap-1 font-label-md text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={14} />
                      DELETE
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 font-label-md text-[#848484]">
          <span>
            SHOWING {start} TO {end} OF {totalInventory} ITEMS
          </span>
          <div className="flex items-center gap-2">
            <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)} className="hover:text-black disabled:opacity-30">
              &lt; PREVIOUS
            </button>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={page === n ? 'bg-black px-3 py-1 text-white' : 'hover:text-black'}
              >
                {n}
              </button>
            ))}
            <button type="button" disabled={page >= pageCount} onClick={() => setPage(page + 1)} className="hover:text-black disabled:opacity-30">
              NEXT &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
