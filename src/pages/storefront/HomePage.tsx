import { Link } from 'react-router-dom'
import { images } from '../../config/images'
import { collections } from '../../config/collections'
import { products } from '../../config/products'
import { ProductCard } from '../../components/ui/ProductCard'
import { Button } from '../../components/ui/Button'
import { useApp } from '../../context/AppContext'

export function HomePage() {
  const { showToast } = useApp()
  const newArrivals = products.slice(0, 3)

  return (
    <main className="pt-[84px]">
      <section className="relative h-[min(921px,90vh)] w-full overflow-hidden">
        <div className="absolute inset-0 bg-neutral-200">
          <img className="h-full w-full object-cover" src={images.hero} alt="Hero jewelry" />
          <div className="hero-gradient absolute inset-0" />
        </div>
        <div className="relative mx-auto flex h-full max-w-[1280px] flex-col justify-end px-8 pb-32">
          <h1 className="font-headline-lg mb-8 max-w-2xl text-white">
            Refined Elegance for the Discerning Individual.
          </h1>
          <Button to="/collections">SHOP THE COLLECTION</Button>
        </div>
      </section>

      <section className="border-b border-neutral-100 bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap justify-center gap-2 px-8 py-4">
          {collections.map((c) => (
            <Link
              key={c.slug}
              to={`/collections/${c.slug}`}
              className="px-6 py-2 font-label-md text-neutral-600 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-8 py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <Link to="/collections/earrings" className="group cursor-pointer overflow-hidden md:col-span-8">
            <div className="mb-6 aspect-[16/9] overflow-hidden bg-[#eeeeee]">
              <img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src={images.earrings} alt="Earrings" />
            </div>
            <div className="flex items-baseline justify-between border-b border-neutral-200 pb-4">
              <h3 className="font-headline-md">Earrings</h3>
              <span className="font-label-md text-[#7e7576]">VIEW ALL</span>
            </div>
          </Link>
          <div className="flex flex-col gap-12 md:col-span-4">
            <Link to="/collections/ladies-rings" className="group cursor-pointer">
              <div className="mb-6 aspect-square overflow-hidden bg-[#eeeeee]">
                <img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src={images.rings} alt="Rings" />
              </div>
              <div className="flex items-baseline justify-between border-b border-neutral-200 pb-4">
                <h3 className="font-headline-sm">Rings</h3>
                <span className="font-label-md text-[#7e7576]">VIEW ALL</span>
              </div>
            </Link>
            <Link to="/collections/necklaces" className="group cursor-pointer">
              <div className="mb-6 aspect-square overflow-hidden bg-[#eeeeee]">
                <img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src={images.necklaces} alt="Necklaces" />
              </div>
              <div className="flex items-baseline justify-between border-b border-neutral-200 pb-4">
                <h3 className="font-headline-sm">Necklaces</h3>
                <span className="font-label-md text-[#7e7576]">VIEW ALL</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f3f3f3] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-20 px-8 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <img className="aspect-[4/5] w-full object-cover" src={images.craftsmanship} alt="Craftsmanship" />
          </div>
          <div className="order-1 space-y-8 md:order-2">
            <span className="font-label-lg text-[#7e7576]">PHILOSOPHY</span>
            <h2 className="font-headline-lg leading-tight">The Art of Intentional Design</h2>
            <p className="font-body-lg max-w-lg text-[#4c4546]">
              At Meldies, we believe that true luxury is found in the quiet details. Each piece is a testament to architectural precision, hand-finished by master artisans who honor centuries-old traditions while embracing a modern, minimalist aesthetic.
            </p>
            <p className="font-body-md max-w-lg text-[#4c4546]">
              We source only the most exceptional materials, ensuring that every necklace, ring, and earring we create is not just an accessory, but a timeless artifact designed to be cherished for generations.
            </p>
            <div className="pt-4">
              <Button to="/about" variant="ghost">OUR STORY</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-8 py-20">
        <div className="mb-16 flex items-end justify-between">
          <div>
            <span className="font-label-lg mb-2 block text-[#7e7576]">CURATED</span>
            <h2 className="font-headline-md">New Arrivals</h2>
          </div>
          <Link to="/collections" className="border-b border-black pb-1 font-label-lg text-black">
            VIEW THE FULL COLLECTION
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-x-12 gap-y-20 md:grid-cols-3">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] border-t border-neutral-200 px-8 py-20">
        <div className="mx-auto max-w-2xl space-y-8 text-center">
          <h2 className="font-headline-md">The Meldies Journal</h2>
          <p className="font-body-md text-[#4c4546]">
            Sign up for exclusive previews of new collections and invitations to private events.
          </p>
          <form className="mt-8 flex flex-col gap-4 md:flex-row" onSubmit={(e) => { e.preventDefault(); showToast('Thank you for subscribing to The Meldies Journal') }}>
            <input
              type="email"
              placeholder="YOUR EMAIL ADDRESS"
              className="flex-grow border-0 border-b border-neutral-400 bg-transparent px-0 py-4 font-label-md placeholder:text-neutral-400 focus:border-neutral-900 focus:ring-0 focus:outline-none"
            />
            <button type="submit" className="bg-black px-8 py-4 font-label-lg text-white hover:bg-neutral-800">
              JOIN
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
