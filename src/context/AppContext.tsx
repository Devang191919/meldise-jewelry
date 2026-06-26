import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { cartItems as initialCartItems, products, type Product } from '../config/products'

export interface CartLineItem {
  id: string
  productId: string
  name: string
  variant: string
  price: number
  quantity: number
  image: string
}

export interface ToastMessage {
  id: number
  message: string
  type?: 'success' | 'info'
}

const CART_STORAGE_KEY = 'meldies-demo-cart'

function buildDefaultCart(): CartLineItem[] {
  return initialCartItems.map((item) => ({
    id: item.id,
    productId: item.id,
    name: item.name,
    variant: item.variant,
    price: item.price,
    quantity: item.quantity,
    image: item.image,
  }))
}

function loadCartFromStorage(): CartLineItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as CartLineItem[]
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {
    // ignore corrupt storage
  }
  return buildDefaultCart()
}

interface AppContextValue {
  cart: CartLineItem[]
  cartCount: number
  cartSubtotal: number
  isLoggedIn: boolean
  userName: string
  wishlist: string[]
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
  toasts: ToastMessage[]
  showToast: (message: string, type?: 'success' | 'info') => void
  dismissToast: (id: number) => void
  addToCart: (product: Product, options?: { variant?: string; quantity?: number }) => void
  updateCartQuantity: (id: string, quantity: number) => void
  removeFromCart: (id: string) => void
  clearCart: () => void
  login: (email: string) => void
  logout: () => void
  toggleWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  searchProducts: (query: string) => Product[]
}

const AppContext = createContext<AppContextValue | null>(null)

let toastId = 0

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLineItem[]>(loadCartFromStorage)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('Guest')
  const [wishlist, setWishlist] = useState<string[]>(['linear-baguette-ring', 'sculpted-choker'])
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const showToast = useCallback((message: string, type: 'success' | 'info' = 'success') => {
    const id = ++toastId
    setToasts((prev) => [...prev, { id, message, type }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3200)
  }, [])

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])
  const cartSubtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart])

  const addToCart = useCallback((product: Product, options?: { variant?: string; quantity?: number }) => {
    const variant = options?.variant ?? 'Standard'
    const quantity = options?.quantity ?? 1
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id && item.variant === variant)
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id ? { ...item, quantity: item.quantity + quantity } : item,
        )
      }
      return [
        ...prev,
        {
          id: `${product.id}-${variant.replace(/\s+/g, '-')}-${Date.now()}`,
          productId: product.id,
          name: product.name,
          variant,
          price: product.price,
          quantity,
          image: product.image,
        },
      ]
    })
    showToast(`${product.name} added to your bag`)
  }, [showToast])

  const updateCartQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id))
      showToast('Item removed from bag', 'info')
      return
    }
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)))
  }, [showToast])

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
    showToast('Item removed from bag', 'info')
  }, [showToast])

  const clearCart = useCallback(() => setCart([]), [])

  const login = useCallback((email: string) => {
    const name = email.split('@')[0]?.replace(/\./g, ' ') ?? 'Valued Client'
    setUserName(name.split(' ').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '))
    setIsLoggedIn(true)
    showToast('Welcome back to Meldies')
  }, [showToast])

  const logout = useCallback(() => {
    setIsLoggedIn(false)
    setUserName('Guest')
    showToast('You have been signed out', 'info')
  }, [showToast])

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showToast('Removed from wishlist', 'info')
        return prev.filter((id) => id !== productId)
      }
      showToast('Saved to wishlist')
      return [...prev, productId]
    })
  }, [showToast])

  const isInWishlist = useCallback((productId: string) => wishlist.includes(productId), [wishlist])

  const searchProducts = useCallback((query: string) => {
    const q = query.trim().toLowerCase()
    if (!q) return products
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.collection.toLowerCase().includes(q),
    )
  }, [])

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      cartSubtotal,
      isLoggedIn,
      userName,
      wishlist,
      searchOpen,
      setSearchOpen,
      mobileMenuOpen,
      setMobileMenuOpen,
      toasts,
      showToast,
      dismissToast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      login,
      logout,
      toggleWishlist,
      isInWishlist,
      searchProducts,
    }),
    [
      cart,
      cartCount,
      cartSubtotal,
      isLoggedIn,
      userName,
      wishlist,
      searchOpen,
      mobileMenuOpen,
      toasts,
      showToast,
      dismissToast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      login,
      logout,
      toggleWishlist,
      isInWishlist,
      searchProducts,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
