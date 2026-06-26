import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { formatPrice } from '../../config/products'

export function SearchModal() {
  const { searchOpen, setSearchOpen, searchProducts } = useApp()
  const [query, setQuery] = useState('')
  const results = searchProducts(query)

  useEffect(() => {
    if (!searchOpen) setQuery('')
  }, [searchOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false)
    }
    if (searchOpen) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [searchOpen, setSearchOpen])

  if (!searchOpen) return null

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-black/40 px-4 pt-24 backdrop-blur-sm">
      <div className="w-full max-w-2xl border border-neutral-200 bg-white shadow-xl">
        <div className="flex items-center gap-3 border-b border-neutral-100 px-6 py-4">
          <Search size={18} className="text-neutral-400" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search collections, rings, necklaces..."
            className="flex-1 font-body-md outline-none placeholder:text-neutral-400"
          />
          <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search">
            <X size={20} />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-4">
          {results.length === 0 ? (
            <p className="px-4 py-8 text-center font-body-md text-neutral-500">No pieces found. Try another search.</p>
          ) : (
            <ul className="divide-y divide-neutral-100">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/product/${product.id}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-4 px-4 py-4 transition-colors hover:bg-neutral-50"
                  >
                    <img src={product.image} alt="" className="h-16 w-16 object-cover" />
                    <div className="flex-1">
                      <p className="font-headline-sm text-sm">{product.name}</p>
                      <p className="font-label-md text-[10px] text-neutral-500">{product.collection.replace('-', ' ')}</p>
                    </div>
                    <span className="font-body-md">{formatPrice(product.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
