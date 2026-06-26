import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ChevronDown, Heart } from 'lucide-react'
import { getProduct, relatedProducts, formatPrice, products } from '../../config/products'
import { images } from '../../config/images'
import { Breadcrumbs } from '../../components/ui/Breadcrumbs'
import { useApp } from '../../context/AppContext'

export function ProductDetailPage() {
  const { id } = useParams()
  const product = getProduct(id ?? '') ?? products[3]
  const { addToCart, toggleWishlist, isInWishlist } = useApp()
  const [karat, setKarat] = useState('18KT')
  const [color, setColor] = useState('Rose')
  const [diamond, setDiamond] = useState('CVD')
  const [mainImage, setMainImage] = useState(product.image || images.productMain)

  const variantLabel = `${karat} / ${color} / ${diamond}`
  const inWishlist = isInWishlist(product.id)

  const handleAddToBag = () => {
    addToCart(product, { variant: variantLabel })
  }

  return (
    <main className="mx-auto max-w-[1280px] px-8 pt-32 pb-24">
      <Breadcrumbs
        items={[
          { label: 'Home', path: '/' },
          { label: 'Necklaces', path: '/collections/necklaces' },
          { label: product.name },
        ]}
      />

      <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-7">
          <div className="aspect-[4/5] overflow-hidden bg-[#eeeeee]">
            <img className="h-full w-full object-cover" src={mainImage} alt={product.name} />
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[product.image || images.productMain, images.productDetail1, images.productDetail2].filter(Boolean).slice(0, 2).map((src, i) => (
              <button key={i} type="button" className="aspect-square overflow-hidden bg-[#eeeeee] ring-offset-2 focus:ring-2 focus:ring-black" onClick={() => setMainImage(src)}>
                <img className="h-full w-full object-cover" src={src} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="sticky top-32 flex h-fit flex-col md:col-span-5">
          <div className="mb-12">
            <div className="mb-4 flex items-start justify-between gap-4">
              <h1 className="font-headline-lg">{product.name}</h1>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`shrink-0 p-2 transition-colors ${inWishlist ? 'text-red-500' : 'text-neutral-400 hover:text-black'}`}
                aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart size={22} fill={inWishlist ? 'currentColor' : 'none'} />
              </button>
            </div>
            <p className="font-body-lg mb-6 text-[#4c4546]">Meldies Designer Jewelry</p>
            <span className="font-headline-sm">{formatPrice(product.price)}</span>
          </div>

          <div className="space-y-10">
            <div>
              <label className="font-label-lg mb-4 block text-[#7e7576]">Gold Karat</label>
              <div className="flex gap-4">
                {['18KT', '14KT', '9KT'].map((k) => (
                  <button key={k} type="button" onClick={() => setKarat(k)} className={`flex-1 border py-3 font-label-md uppercase tracking-widest transition-colors ${karat === k ? 'border-black bg-black text-white' : 'border-[#cfc4c5] hover:border-black'}`}>
                    {k}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-label-lg mb-4 block text-[#7e7576]">Gold Color</label>
              <div className="flex gap-6">
                {[
                  { id: 'Rose', color: '#F5D1C3' },
                  { id: 'Yellow', color: '#F2E0B6' },
                  { id: 'White', color: '#E5E5E5' },
                ].map((c) => (
                  <button key={c.id} type="button" onClick={() => setColor(c.id)} className="group flex flex-col items-center gap-2">
                    <div className={`h-10 w-10 rounded-full border border-[#cfc4c5] p-1 ${color === c.id ? 'ring-1 ring-black ring-offset-4' : ''}`} style={{ backgroundColor: c.color }} />
                    <span className={`font-label-md ${color === c.id ? '' : 'text-[#7e7576]'}`}>{c.id}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-label-lg mb-4 block text-[#7e7576]">Diamond Quality</label>
              <div className="flex border border-[#cfc4c5] p-1">
                {['CVD', 'VS-SI-HI'].map((d) => (
                  <button key={d} type="button" onClick={() => setDiamond(d)} className={`flex-1 py-2 font-label-md uppercase ${diamond === d ? 'bg-[#e2e2e2]' : 'hover:bg-[#f3f3f3]'}`}>
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <button type="button" onClick={handleAddToBag} className="mt-8 w-full bg-black py-6 font-label-lg uppercase tracking-widest text-white hover:bg-neutral-800">
              Add to Bag
            </button>
            <Link to="/cart" className="mt-4 block w-full border border-black py-4 text-center font-label-md hover:bg-neutral-50">
              VIEW SHOPPING BAG
            </Link>

            <div className="mt-12 border-t border-[#cfc4c5]">
              <details className="group border-b border-[#cfc4c5] py-6" open>
                <summary className="flex cursor-pointer list-none items-center justify-between">
                  <span className="font-label-lg">The Story</span>
                  <ChevronDown size={20} className="group-open:rotate-180 transition-transform" />
                </summary>
                <p className="pt-6 font-body-md leading-relaxed text-[#4c4546]">
                  The Aura Solitaire represents the pinnacle of Meldies Designer Jewelry&apos;s philosophy—finding beauty in the essential.
                </p>
              </details>
              <details className="group border-b border-[#cfc4c5] py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between">
                  <span className="font-label-lg">Specifications</span>
                  <ChevronDown size={20} className="group-open:rotate-180 transition-transform" />
                </summary>
                <div className="space-y-2 pt-6 font-body-md text-[#4c4546]">
                  <p>Material: Solid {karat} Gold ({color})</p>
                  <p>Diamond: {diamond}</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-24 border-t border-[#cfc4c5] pt-16">
        <h2 className="font-headline-md mb-12 text-center">Complete the Look</h2>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {relatedProducts.map((item) => (
            <Link key={item.name} to={`/product/${products.find((p) => p.name === item.name)?.id ?? products[0].id}`} className="group text-center">
              <div className="mb-6 aspect-[3/4] overflow-hidden bg-[#eeeeee]">
                <img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src={item.image} alt={item.name} />
              </div>
              <h3 className="font-headline-sm mb-1">{item.name}</h3>
              <p className="font-body-md text-[#848484]">{formatPrice(item.price)}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
