import { useEffect } from 'react'
import { X } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export function ToastContainer() {
  const { toasts, dismissToast } = useApp()

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-[100] flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast-enter pointer-events-auto flex min-w-[280px] items-center justify-between gap-4 border px-5 py-4 shadow-sm ${
            toast.type === 'info'
              ? 'border-neutral-200 bg-white text-neutral-900'
              : 'border-black bg-black text-white'
          }`}
          role="status"
        >
          <span className="font-label-md text-[11px] tracking-wide">{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="opacity-70 hover:opacity-100"
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}

export function ScrollToTop() {
  const { pathname } = window.location

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}
