import { Link, useLocation } from 'react-router-dom'
import { Menu, Search, User, ShoppingBag, X } from 'lucide-react'
import { storefrontNav } from '../../config/navigation'
import { useApp } from '../../context/AppContext'
import { Logo } from '../ui/Logo'

export function StoreHeader() {
  const location = useLocation()
  const { cartCount, isLoggedIn, searchOpen, setSearchOpen, mobileMenuOpen, setMobileMenuOpen } = useApp()

  const isActive = (path: string, label: string) => {
    if (label === 'New Arrivals') return location.pathname === '/collections' && !location.pathname.includes('/collections/')
    if (path === '/collections') return location.pathname.startsWith('/collections/') || (location.pathname === '/collections' && label === 'Collections')
    return location.pathname === path
  }

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full border-b border-neutral-100 bg-white/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-4 md:px-8">
          <div className="flex items-center gap-4 md:gap-8">
            <button
              type="button"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
            <div className="hidden md:flex md:items-center md:gap-8">
              {storefrontNav.map((item) => {
                const active = isActive(item.path, item.label)
                const to = item.label === 'New Arrivals' ? '/collections' : item.path
                return (
                  <Link
                    key={item.label}
                    to={to}
                    className={`font-label-lg pb-1 transition-colors duration-300 ${
                      active
                        ? 'border-b border-neutral-900 text-neutral-900'
                        : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>
          </div>

          <Link to="/" className="absolute left-1/2 flex -translate-x-1/2 items-center" onClick={() => setMobileMenuOpen(false)}>
            <Logo className="h-14 w-auto object-contain md:h-16" />
          </Link>

          <div className="flex items-center gap-4 md:gap-6">
            <button
              type="button"
              className="text-neutral-900 opacity-70 transition-opacity hover:opacity-100"
              aria-label="Search"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link
              to={isLoggedIn ? '/account' : '/login'}
              className="text-neutral-900 opacity-70 transition-opacity hover:opacity-100"
              aria-label="Account"
              onClick={() => setMobileMenuOpen(false)}
            >
              <User size={20} strokeWidth={1.5} />
            </Link>
            <Link
              to="/cart"
              className="relative text-neutral-900 opacity-70 transition-opacity hover:opacity-100"
              aria-label="Shopping bag"
              onClick={() => setMobileMenuOpen(false)}
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-0.5 text-[9px] text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="border-t border-neutral-100 bg-white px-4 py-6 md:hidden">
            <div className="flex flex-col gap-4">
              {storefrontNav.map((item) => {
                const to = item.label === 'New Arrivals' ? '/collections' : item.path
                return (
                  <Link
                    key={item.label}
                    to={to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-label-lg text-neutral-700 hover:text-black"
                  >
                    {item.label}
                  </Link>
                )
              })}
              <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="font-label-md text-neutral-400">
                Admin Demo →
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
