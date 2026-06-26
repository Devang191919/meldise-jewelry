import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { formatPrice } from '../../config/products'

export function CheckoutPage() {
  const navigate = useNavigate()
  const { cart, cartSubtotal, clearCart } = useApp()
  const tax = Math.round(cartSubtotal * 0.08)
  const total = cartSubtotal + tax
  const [processing, setProcessing] = useState(false)

  if (cart.length === 0) {
    return (
      <main className="mx-auto max-w-lg px-8 pt-32 pb-24 text-center">
        <h1 className="font-headline-md mb-4">Nothing to checkout</h1>
        <Link to="/collections" className="inline-block bg-black px-10 py-4 font-label-lg text-white">SHOP NOW</Link>
      </main>
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setProcessing(true)
    window.setTimeout(() => {
      clearCart()
      navigate('/order-confirmed')
    }, 1200)
  }

  return (
    <main className="mx-auto max-w-[1280px] px-8 pt-32 pb-24">
      <h1 className="font-headline-lg mb-4">Secure Checkout</h1>
      <p className="font-body-md mb-16 text-[#4c4546]">Payment & Shipping</p>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <section className="border border-neutral-100 bg-white p-8">
              <h2 className="font-headline-sm mb-8 uppercase tracking-widest">Contact Information</h2>
              <input type="email" required placeholder="your@email.com" className="w-full border-0 border-b border-neutral-300 bg-transparent py-3 focus:border-black focus:outline-none" />
            </section>
            <section className="border border-neutral-100 bg-white p-8">
              <h2 className="font-headline-sm mb-8 uppercase tracking-widest">Shipping Address</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <input required placeholder="First Name" className="border-0 border-b border-neutral-300 py-3 focus:border-black focus:outline-none" />
                <input required placeholder="Last Name" className="border-0 border-b border-neutral-300 py-3 focus:border-black focus:outline-none" />
                <input required placeholder="Address" className="border-0 border-b border-neutral-300 py-3 focus:border-black focus:outline-none md:col-span-2" />
                <input required placeholder="City" className="border-0 border-b border-neutral-300 py-3 focus:border-black focus:outline-none" />
                <input required placeholder="ZIP Code" className="border-0 border-b border-neutral-300 py-3 focus:border-black focus:outline-none" />
              </div>
            </section>
            <section className="border border-neutral-100 bg-white p-8">
              <h2 className="font-headline-sm mb-8 uppercase tracking-widest">Payment Method</h2>
              <input required placeholder="Card Number" className="mb-4 w-full border border-neutral-200 p-3" />
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="MM/YY" className="border border-neutral-200 p-3" />
                <input required placeholder="CVC" className="border border-neutral-200 p-3" />
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-32 border border-neutral-100 bg-white p-8">
              <h2 className="font-headline-sm mb-8 uppercase tracking-widest">Order Summary</h2>
              <div className="space-y-4 border-b border-neutral-100 pb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between font-body-md">
                    <span>{item.name} × {item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-3 py-6 font-label-md text-[#848484] uppercase">
                <div className="flex justify-between"><span>Subtotal</span><span className="text-black">{formatPrice(cartSubtotal)}</span></div>
                <div className="flex justify-between"><span>Tax</span><span className="text-black">{formatPrice(tax)}</span></div>
              </div>
              <div className="flex justify-between border-t border-neutral-100 pt-6 font-label-lg uppercase">
                <span>Total</span><span>{formatPrice(total)}</span>
              </div>
              <button
                type="submit"
                disabled={processing}
                className="mt-8 w-full bg-black py-5 font-label-lg uppercase tracking-widest text-white hover:bg-neutral-800 disabled:opacity-60"
              >
                {processing ? 'PROCESSING...' : 'COMPLETE ORDER'}
              </button>
            </div>
          </aside>
        </div>
      </form>
    </main>
  )
}
