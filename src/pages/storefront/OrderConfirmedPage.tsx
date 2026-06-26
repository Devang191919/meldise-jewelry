import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { products } from '../../config/products'

export function OrderConfirmedPage() {
  const suggestions = products.slice(0, 3)

  return (
    <main className="mx-auto max-w-[1280px] px-8 pt-32 pb-24 text-center">
      <div className="mx-auto mb-12 flex h-16 w-16 items-center justify-center border border-black">
        <Check size={28} strokeWidth={1.5} />
      </div>
      <h1 className="font-headline-lg mb-4">Thank You</h1>
      <p className="font-body-lg mb-2 text-[#4c4546]">Your order has been confirmed.</p>
      <p className="font-label-md mb-12 text-[#848484]">ORDER #MLD-9025</p>

      <div className="mx-auto mb-16 max-w-lg border border-neutral-100 bg-white p-8 text-left">
        <h2 className="font-headline-sm mb-6 uppercase tracking-widest">Order Details</h2>
        <div className="space-y-4 font-body-md">
          <div className="flex justify-between"><span>Aurelia Solstice Pendant</span><span>$2,450.00</span></div>
          <div className="flex justify-between"><span>Lumina Studs</span><span>$4,800.00</span></div>
          <div className="flex justify-between border-t border-neutral-100 pt-4 font-label-lg uppercase">
            <span>Total</span><span>$7,830.00</span>
          </div>
        </div>
        <p className="mt-6 font-body-md text-[#4c4546]">
          A confirmation email has been sent. Estimated delivery: 5-7 business days.
        </p>
      </div>

      <div className="mb-16 flex justify-center gap-4">
        <Link to="/account" className="border border-black px-10 py-4 font-label-lg hover:bg-black hover:text-white">
          VIEW ORDER
        </Link>
        <Link to="/collections" className="bg-black px-10 py-4 font-label-lg text-white hover:bg-neutral-800">
          CONTINUE SHOPPING
        </Link>
      </div>

      <section>
        <h2 className="font-headline-md mb-12">You May Also Like</h2>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {suggestions.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} className="group">
              <div className="mb-6 aspect-[3/4] overflow-hidden bg-[#eeeeee]">
                <img className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" src={p.image} alt={p.name} />
              </div>
              <h3 className="font-headline-sm">{p.name}</h3>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
