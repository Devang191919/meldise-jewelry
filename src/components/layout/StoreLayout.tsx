import { Outlet } from 'react-router-dom'
import { StoreHeader } from './StoreHeader'
import { StoreFooter } from './StoreFooter'
import { SearchModal } from '../ui/SearchModal'
import { ToastContainer } from '../ui/ToastContainer'
import { ScrollToTop } from '../ui/ScrollToTop'

export function StoreLayout() {
  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <ScrollToTop />
      <StoreHeader />
      <Outlet />
      <StoreFooter />
      <SearchModal />
      <ToastContainer />
    </div>
  )
}
