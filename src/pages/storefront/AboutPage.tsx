import { images } from '../../config/images'
import { useApp } from '../../context/AppContext'

export function AboutPage() {
  const { showToast } = useApp()
  return (
    <main className="pt-32 pb-24">
      <section className="mx-auto max-w-[1280px] px-8 py-20">
        <div className="grid grid-cols-1 items-center gap-20 md:grid-cols-2">
          <div className="space-y-8">
            <span className="font-label-lg text-[#7e7576]">OUR STORY</span>
            <h1 className="font-headline-lg leading-tight">Crafting Timeless Elegance</h1>
            <p className="font-body-lg text-[#4c4546]">
              Meldies Designer Jewellery was founded on the belief that true luxury speaks in whispers, not shouts. Every piece in our collection reflects architectural precision and the quiet confidence of exceptional craftsmanship.
            </p>
            <p className="font-body-md text-[#4c4546]">
              From our atelier to your collection, we honor centuries-old traditions while embracing a modern, minimalist aesthetic that allows each gemstone and metal to tell its own story.
            </p>
          </div>
          <div>
            <img className="aspect-[4/5] w-full object-cover" src={images.craftsmanship} alt="Our atelier" />
          </div>
        </div>
      </section>

      <section className="bg-[#f3f3f3] py-20">
        <div className="mx-auto max-w-[1280px] px-8">
          <h2 className="font-headline-md mb-16 text-center">Our Values</h2>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {[
              { title: 'Intentional Design', desc: 'Every curve and facet is considered with architectural precision.' },
              { title: 'Ethical Sourcing', desc: 'We partner only with suppliers who share our commitment to responsibility.' },
              { title: 'Artisan Craft', desc: 'Master jewellers hand-finish each piece in our atelier.' },
            ].map((v) => (
              <div key={v.title} className="border border-neutral-200 bg-white p-8 text-center">
                <h3 className="font-headline-sm mb-4">{v.title}</h3>
                <p className="font-body-md text-[#4c4546]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-8 py-20 text-center">
        <h2 className="font-headline-md mb-6">Visit Our Boutique</h2>
        <p className="font-body-md mx-auto mb-10 max-w-xl text-[#4c4546]">
          Experience Meldies in person. Book a private consultation with our design team.
        </p>
        <button type="button" onClick={() => showToast('Consultation request received — we will contact you shortly')} className="inline-block border border-black px-10 py-4 font-label-lg hover:bg-black hover:text-white transition-colors">
          BOOK CONSULTATION
        </button>
      </section>
    </main>
  )
}
