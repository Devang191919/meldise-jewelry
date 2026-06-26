import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Gem, ShoppingBag, Layers, Settings } from 'lucide-react'
import { adminNav } from '../../config/navigation'

const iconMap = {
  'layout-dashboard': LayoutDashboard,
  gem: Gem,
  'shopping-bag': ShoppingBag,
  layers: Layers,
  settings: Settings,
}

export function AdminSidebar() {
  const location = useLocation()

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-neutral-200 bg-white">
      <div className="border-b border-neutral-100 px-6 py-8">
        <p className="font-headline-sm text-sm tracking-widest text-neutral-900">MELDIES</p>
        <p className="font-label-md mt-1 text-[10px] text-neutral-400">FINE JEWELRY</p>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-4">
        {adminNav.slice(0, 4).map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap]
          const active = item.path === '/admin'
            ? location.pathname === '/admin'
            : location.pathname.startsWith(item.path)
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 font-label-md text-[11px] transition-colors ${
                active ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'
              }`}
            >
              <Icon size={16} strokeWidth={1.5} />
              {item.label}
            </Link>
          )
        })}
      </nav>
      <div className="border-t border-neutral-100 p-4">
        <Link
          to="/admin"
          className="flex items-center gap-3 px-4 py-3 font-label-md text-[11px] text-neutral-500 hover:text-neutral-900"
        >
          <Settings size={16} strokeWidth={1.5} />
          Settings
        </Link>
      </div>
    </aside>
  )
}
