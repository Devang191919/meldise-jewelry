import { Link, Outlet } from 'react-router-dom'
import { Bell, CircleHelp, Search } from 'lucide-react'
import { AdminSidebar } from './AdminSidebar'
import { ToastContainer } from '../ui/ToastContainer'
import { ScrollToTop } from '../ui/ScrollToTop'
import { useAdmin } from '../../context/AdminContext'
import { useApp } from '../../context/AppContext'

export function AdminLayout() {
  const { searchQuery, setSearchQuery } = useAdmin()
  const { showToast } = useApp()

  return (
    <div className="flex min-h-screen bg-[#f9f9f9]">
      <ScrollToTop />
      <AdminSidebar />
      <div className="flex flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 bg-white px-8 py-4">
          <div className="flex max-w-md flex-1 items-center gap-3 border border-neutral-200 bg-neutral-50 px-4 py-2">
            <Search size={16} className="text-neutral-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH INVENTORY, SKU, COLLECTION..."
              className="w-full bg-transparent font-label-md text-[11px] outline-none placeholder:text-neutral-400"
            />
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery('')} className="font-label-md text-[10px] text-neutral-400 hover:text-black">
                CLEAR
              </button>
            )}
          </div>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => showToast('No new notifications', 'info')} className="text-neutral-500 hover:text-neutral-900" aria-label="Notifications">
              <Bell size={18} />
            </button>
            <button type="button" onClick={() => showToast('Help center opened', 'info')} className="text-neutral-500 hover:text-neutral-900" aria-label="Help">
              <CircleHelp size={18} />
            </button>
            <Link to="/" className="font-label-md text-[10px] text-neutral-500 underline-offset-4 hover:underline">
              VIEW LIVE STORE
            </Link>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-8">
          <Outlet />
        </main>
      </div>
      <ToastContainer />
    </div>
  )
}
