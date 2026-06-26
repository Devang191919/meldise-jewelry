import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { formatPrice, products } from '../../config/products'

const recommendations = products.filter((p) => ['ethereal-band', 'velvet-cuff', 'sapphire-aura'].includes(p.id))

export function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart, addToCart } = useApp()
  const tax = Math.round(cartSubtotal * 0.08)
  const total = cartSubtotal + tax

  if (cart.length === 0) {
    return (
      <main className="mx-auto max-w-[1280px] px-8 pt-[140px] pb-24 text-center">
        <ShoppingBag size={48} className="mx-auto mb-8 text-neutral-300" strokeWidth={1} />
        <h1 className="font-headline-lg mb-4">Your bag is empty</h1>
        <p className="font-body-md mb-10 text-[#4c4546]">Discover our curated collections of timeless pieces.</p>
        <Link to="/collections" className="inline-block bg-black px-10 py-4 font-label-lg text-white hover:bg-neutral-800">
          SHOP COLLECTIONS
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-[1280px] px-8 pt-[140px] pb-24">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-100 pb-8">
        <h1 className="font-headline-lg">Your Shopping Bag</h1>
        <p className="font-label-md text-[#848484]">{cart.length} item{cart.length !== 1 ? 's' : ''} in bag</p>
      </div>

      <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          {cart.map((item) => (
            <div key={item.id} className="flex flex-col gap-8 border-b border-neutral-100 pb-12 md:flex-row">
              <Link to={`/product/${item.productId}`} className="aspect-[3/4] w-full overflow-hidden bg-[#eeeeee] md:w-48">
                <img className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0" src={item.image} alt={item.name} />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-headline-sm mb-2 uppercase tracking-wide">{item.name}</h3>
                    <p className="font-label-md mb-4 text-[#848484] uppercase">{item.variant}</p>
                  </div>
                  <span className="font-body-lg shrink-0">{formatPrice(item.price * item.quantity)}</span>
                </div>
                <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
                  <div className="flex items-center border border-neutral-200">
                    <button
                      type="button"
                      className="px-3 py-2 hover:bg-neutral-50"
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="min-w-[2rem] px-4 text-center font-label-md">{item.quantity}</span>
                    <button
                      type="button"
                      className="px-3 py-2 hover:bg-neutral-50"
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="flex items-center gap-2 font-label-md text-[#848484] hover:text-red-600"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={14} />
                    REMOVE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="border border-neutral-100 bg-white p-8 lg:col-span-4">
          <h2 className="font-headline-sm mb-8 uppercase tracking-widest">Summary</h2>
          <div className="space-y-6">
            <div className="flex justify-between font-label-md text-[#848484] uppercase">
              <span>Subtotal</span>
              <span className="text-black">{formatPrice(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between font-label-md text-[#848484] uppercase">
              <span>Estimated Shipping</span>
              <span className="text-black">$0.00</span>
            </div>
            <div className="flex justify-between font-label-md text-[#848484] uppercase">
              <span>Tax</span>
              <span className="text-black">{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between border-t border-neutral-100 pt-6 font-label-lg uppercase">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
          <div className="mt-10">
            <Link to="/checkout" className="block w-full bg-black py-5 text-center font-label-lg uppercase tracking-[0.2em] text-white hover:opacity-90">
              Proceed to Checkout
            </Link>
          </div>
        </aside>
      </div>

      <section className="mt-32">
        <h2 className="font-headline-md mb-12 uppercase tracking-widest">You May Also Like</h2>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {recommendations.map((p) => (
            <div key={p.id} className="group text-center">
              <Link to={`/product/${p.id}`}>
                <div className="relative mb-6 aspect-[3/4] overflow-hidden bg-[#eeeeee]">
                  <img className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" src={p.image} alt={p.name} />
                </div>
                <h3 className="font-headline-sm uppercase tracking-widest">{p.name}</h3>
                <p className="font-body-md text-[#848484]">{formatPrice(p.price)}</p>
              </Link>
              <button
                type="button"
                onClick={() => addToCart(p)}
                className="mt-4 w-full border border-black py-2 font-label-md hover:bg-black hover:text-white"
              >
                ADD TO BAG
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
