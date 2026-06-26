import { Link } from 'react-router-dom'
import { Logo } from '../ui/Logo'

export function StoreFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 pt-20 pb-10">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-8 md:grid-cols-4">
        <div>
          <Link to="/" className="mb-6 flex items-center">
            <Logo className="h-16 w-auto object-contain" />
          </Link>
          <p className="mt-6 font-body-md leading-relaxed text-neutral-500">
            Elevating the everyday through timeless design and unparalleled craftsmanship.
          </p>
        </div>
        <div className="space-y-6">
          <h4 className="font-headline-sm text-sm uppercase tracking-widest text-neutral-900">Customer Care</h4>
          <ul className="space-y-4">
            {['Contact', 'Shipping & Returns', 'Size Guide'].map((item) => (
              <li key={item}>
                <span className="cursor-pointer font-label-md text-[10px] uppercase tracking-wider text-neutral-500 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <h4 className="font-headline-sm text-sm uppercase tracking-widest text-neutral-900">The Brand</h4>
          <ul className="space-y-4">
            <li><Link to="/about" className="font-label-md text-[10px] uppercase tracking-wider text-neutral-500 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline">Our Story</Link></li>
            <li><Link to="/admin" className="font-label-md text-[10px] uppercase tracking-wider text-neutral-500 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline">Admin Demo</Link></li>
            {['Store Locator', 'Newsletter'].map((item) => (
              <li key={item}>
                <span className="cursor-pointer font-label-md text-[10px] uppercase tracking-wider text-neutral-500 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <h4 className="font-headline-sm text-sm uppercase tracking-widest text-neutral-900">Legal</h4>
          <ul className="space-y-4">
            {['Privacy Policy', 'Terms of Service'].map((item) => (
              <li key={item}>
                <span className="cursor-pointer font-label-md text-[10px] uppercase tracking-wider text-neutral-500 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-[1280px] border-t border-neutral-100 px-8 pt-10 text-center">
        <p className="font-label-md text-[10px] tracking-widest text-neutral-500">
          © 2024 MELDIES DESIGNER JEWELLERY. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  )
}
