import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { products, formatPrice } from '../../config/products'
import { useApp } from '../../context/AppContext'

const orders = [
  { id: '#MLD-9021', date: 'Oct 24, 2023', items: 2, total: 12400, status: 'Delivered' },
  { id: '#MLD-9018', date: 'Sep 12, 2023', items: 1, total: 3200, status: 'Delivered' },
]

type AccountTab = 'orders' | 'profile' | 'addresses' | 'wishlist'

export function AccountPage() {
  const navigate = useNavigate()
  const { isLoggedIn, userName, wishlist, logout } = useApp()
  const [tab, setTab] = useState<AccountTab>('orders')

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id))

  if (!isLoggedIn) {
    return (
      <main className="mx-auto max-w-lg px-8 pt-32 pb-24 text-center">
        <h1 className="font-headline-md mb-4">Please sign in</h1>
        <p className="font-body-md mb-8 text-[#4c4546]">Access your orders, profile, and wishlist.</p>
        <Link to="/login" className="inline-block bg-black px-10 py-4 font-label-lg text-white">SIGN IN</Link>
      </main>
    )
  }

  const tabs: { id: AccountTab; label: string }[] = [
    { id: 'orders', label: 'Order History' },
    { id: 'profile', label: 'Profile' },
    { id: 'addresses', label: 'Addresses' },
    { id: 'wishlist', label: 'Wishlist' },
  ]

  return (
    <main className="mx-auto max-w-[1280px] px-8 pt-32 pb-24">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-headline-lg">My Account</h1>
          <p className="font-body-md mt-2 text-[#4c4546]">Welcome back, {userName}</p>
        </div>
        <button type="button" onClick={() => { logout(); navigate('/') }} className="font-label-md text-[#848484] underline hover:text-black">
          SIGN OUT
        </button>
      </div>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav className="space-y-2 border border-neutral-100 bg-white p-6">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`block w-full px-4 py-3 text-left font-label-md transition-colors ${tab === item.id ? 'bg-neutral-100 text-black' : 'text-[#848484] hover:text-black'}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-9">
          {tab === 'orders' && (
            <section>
              <h2 className="font-headline-sm mb-8 uppercase tracking-widest">Order History</h2>
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="flex flex-col justify-between gap-4 border border-neutral-100 bg-white p-6 md:flex-row md:items-center">
                    <div>
                      <p className="font-label-lg">{order.id}</p>
                      <p className="font-body-md text-[#848484]">{order.date} · {order.items} items</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="font-body-lg">{formatPrice(order.total)}</span>
                      <span className="bg-[#9ef4cf] px-3 py-1 font-label-md text-[#117255]">{order.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {tab === 'profile' && (
            <section>
              <h2 className="font-headline-sm mb-8 uppercase tracking-widest">Profile</h2>
              <div className="border border-neutral-100 bg-white p-8">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label className="font-label-md text-[#7e7576]">Name</label>
                    <p className="font-body-md mt-1">{userName}</p>
                  </div>
                  <div>
                    <label className="font-label-md text-[#7e7576]">Email</label>
                    <p className="font-body-md mt-1">{userName.toLowerCase().replace(' ', '.')}@example.com</p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {tab === 'addresses' && (
            <section>
              <h2 className="font-headline-sm mb-8 uppercase tracking-widest">Saved Addresses</h2>
              <div className="border border-neutral-100 bg-white p-8">
                <p className="font-body-md text-[#4c4546]">12 Regent Street, Mayfair</p>
                <p className="font-body-md text-[#848484]">London, W1B 5AH, United Kingdom</p>
                <button type="button" className="mt-6 border border-black px-6 py-3 font-label-md hover:bg-neutral-50">EDIT ADDRESS</button>
              </div>
            </section>
          )}

          {tab === 'wishlist' && (
            <section>
              <h2 className="font-headline-sm mb-8 uppercase tracking-widest">Wishlist</h2>
              {wishlistProducts.length === 0 ? (
                <p className="font-body-md text-neutral-500">Your wishlist is empty.</p>
              ) : (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                  {wishlistProducts.map((p) => (
                    <Link key={p.id} to={`/product/${p.id}`} className="group">
                      <div className="mb-4 aspect-[3/4] overflow-hidden bg-[#eeeeee]">
                        <img className="h-full w-full object-cover transition-transform group-hover:scale-105" src={p.image} alt={p.name} />
                      </div>
                      <h3 className="font-headline-sm text-center">{p.name}</h3>
                      <p className="font-body-md text-center text-[#848484]">{formatPrice(p.price)}</p>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </main>
  )
}
