import { Link } from 'react-router-dom'
import type { Product } from '../../config/products'
import { formatPrice } from '../../config/products'
import { useApp } from '../../context/AppContext'
import { ShoppingBag } from 'lucide-react'

interface ProductCardProps {
  product: Product
  showQuickView?: boolean
  centered?: boolean
}

export function ProductCard({ product, showQuickView = false, centered = true }: ProductCardProps) {
  const { addToCart } = useApp()

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
  }

  return (
    <div className="product-card group relative flex flex-col">
      <Link to={`/product/${product.id}`} className="block flex-1 cursor-pointer">
        <div className="relative mb-6 aspect-[3/4] overflow-hidden bg-[#e2e2e2]">
          <img
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            src={product.image}
            alt={product.name}
          />
          {product.hoverImage && (
            <img
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              src={product.hoverImage}
              alt={product.name}
            />
          )}
          {showQuickView && (
            <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/50 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                type="button"
                onClick={handleAdd}
                className="w-full bg-white py-3 text-center font-label-md text-black hover:bg-neutral-100"
              >
                QUICK ADD
              </button>
            </div>
          )}
        </div>
        <div className={centered ? 'space-y-2 text-center' : 'space-y-2'}>
          <h4 className="font-headline-sm text-[#1a1c1c]">{product.name}</h4>
          <p className="font-body-md text-[#848484]">{formatPrice(product.price)}</p>
        </div>
      </Link>
      <button
        type="button"
        onClick={handleAdd}
        className="mt-3 flex w-full items-center justify-center gap-2 border border-black py-2.5 font-label-md transition-colors hover:bg-black hover:text-white"
      >
        <ShoppingBag size={14} />
        ADD TO BAG
      </button>
    </div>
  )
}
