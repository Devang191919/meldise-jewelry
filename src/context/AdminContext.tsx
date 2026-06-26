import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { products, adminOrders as defaultOrders, type Product } from '../config/products'
import { images } from '../config/images'

export type InventoryStatus = 'IN STOCK' | 'LOW STOCK' | 'OUT OF STOCK'
export type OrderStatus = 'PENDING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'

export interface AdminInventoryItem {
  sku: string
  name: string
  detail: string
  collection: string
  material: string
  status: InventoryStatus
  price: number
  image: string
  productId?: string
}

export interface AdminOrder {
  id: string
  customer: string
  date: string
  amount: number
  status: OrderStatus
}

const collectionLabels: Record<string, string> = {
  'ladies-rings': 'LADIES RINGS',
  'gents-rings': 'GENTS RINGS',
  earrings: 'EARRINGS',
  necklaces: 'NECKLACES',
  pendants: 'PENDANTS',
  'ladies-bracelet': 'BRACELETS',
  'nose-pin': 'NOSE PINS',
}

function inferMaterial(price: number): string {
  if (price > 5000) return 'PLATINUM'
  if (price > 2500) return '18K GOLD'
  return 'ROSE GOLD'
}

function inferStatus(index: number): InventoryStatus {
  if (index % 7 === 0) return 'OUT OF STOCK'
  if (index % 4 === 0) return 'LOW STOCK'
  return 'IN STOCK'
}

function buildInventoryFromProducts(): AdminInventoryItem[] {
  return products.map((p, i) => ({
    sku: `MLD-${p.collection.slice(0, 2).toUpperCase()}-${String(i + 1).padStart(3, '0')}`,
    name: p.name.toUpperCase(),
    detail: `${inferMaterial(p.price)} • ${p.collection.replace('-', ' ')}`,
    collection: collectionLabels[p.collection] ?? p.collection.toUpperCase(),
    material: inferMaterial(p.price),
    status: inferStatus(i),
    price: p.price,
    image: p.image,
    productId: p.id,
  }))
}

interface AdminContextValue {
  inventory: AdminInventoryItem[]
  orders: AdminOrder[]
  collectionFilter: string
  materialFilter: string
  statusFilter: string
  searchQuery: string
  orderStatusFilter: string
  chartPeriod: 'weekly' | 'monthly'
  page: number
  filteredInventory: AdminInventoryItem[]
  filteredOrders: AdminOrder[]
  setCollectionFilter: (v: string) => void
  setMaterialFilter: (v: string) => void
  setStatusFilter: (v: string) => void
  setSearchQuery: (v: string) => void
  setOrderStatusFilter: (v: string) => void
  setChartPeriod: (v: 'weekly' | 'monthly') => void
  setPage: (v: number) => void
  deleteInventoryItem: (sku: string) => void
  updateInventoryStatus: (sku: string, status: InventoryStatus) => void
  updateOrderStatus: (id: string, status: OrderStatus) => void
  addProductToInventory: (product: Product) => void
  addCustomInventoryItem: (draft: {
    name: string
    sku: string
    price: number
    collection: string
    material: string
    image?: string
  }) => void
  clearFilters: () => void
  totalInventory: number
  pageCount: number
  pagedInventory: AdminInventoryItem[]
}

const AdminContext = createContext<AdminContextValue | null>(null)

const PER_PAGE = 6

export function AdminProvider({ children }: { children: ReactNode }) {
  const [inventory, setInventory] = useState<AdminInventoryItem[]>(buildInventoryFromProducts)
  const [orders, setOrders] = useState<AdminOrder[]>(defaultOrders as AdminOrder[])
  const [collectionFilter, setCollectionFilter] = useState('ALL')
  const [materialFilter, setMaterialFilter] = useState('ALL')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [orderStatusFilter, setOrderStatusFilter] = useState('ALL')
  const [chartPeriod, setChartPeriod] = useState<'weekly' | 'monthly'>('weekly')
  const [page, setPage] = useState(1)

  const filteredInventory = useMemo(() => {
    let list = [...inventory]
    if (collectionFilter !== 'ALL') {
      list = list.filter((item) => item.collection === collectionFilter)
    }
    if (materialFilter !== 'ALL') {
      list = list.filter((item) => item.material === materialFilter)
    }
    if (statusFilter !== 'ALL') {
      list = list.filter((item) => item.status === statusFilter)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.sku.toLowerCase().includes(q) ||
          item.collection.toLowerCase().includes(q),
      )
    }
    return list
  }, [inventory, collectionFilter, materialFilter, statusFilter, searchQuery])

  const pageCount = Math.max(1, Math.ceil(filteredInventory.length / PER_PAGE))
  const pagedInventory = useMemo(() => {
    const safePage = Math.min(page, pageCount)
    const start = (safePage - 1) * PER_PAGE
    return filteredInventory.slice(start, start + PER_PAGE)
  }, [filteredInventory, page, pageCount])

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'ALL') return orders
    return orders.filter((o) => o.status === orderStatusFilter)
  }, [orders, orderStatusFilter])

  const deleteInventoryItem = useCallback((sku: string) => {
    setInventory((prev) => prev.filter((item) => item.sku !== sku))
  }, [])

  const updateInventoryStatus = useCallback((sku: string, status: InventoryStatus) => {
    setInventory((prev) => prev.map((item) => (item.sku === sku ? { ...item, status } : item)))
  }, [])

  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)))
  }, [])

  const addProductToInventory = useCallback((product: Product) => {
    const item: AdminInventoryItem = {
      sku: `MLD-NEW-${Date.now()}`,
      name: product.name.toUpperCase(),
      detail: `${inferMaterial(product.price)} • New arrival`,
      collection: collectionLabels[product.collection] ?? 'COLLECTION',
      material: inferMaterial(product.price),
      status: 'IN STOCK',
      price: product.price,
      image: product.image,
      productId: product.id,
    }
    setInventory((prev) => [item, ...prev])
  }, [])

  const addCustomInventoryItem = useCallback(
    (draft: { name: string; sku: string; price: number; collection: string; material: string; image?: string }) => {
      const materialMap: Record<string, string> = {
        '18K Gold': '18K GOLD',
        Platinum: 'PLATINUM',
        'Rose Gold': 'ROSE GOLD',
      }
      const item: AdminInventoryItem = {
        sku: draft.sku || `MLD-NEW-${Date.now()}`,
        name: draft.name.toUpperCase(),
        detail: `${draft.material} • ${draft.collection.replace(/-/g, ' ')}`,
        collection: collectionLabels[draft.collection] ?? draft.collection.toUpperCase(),
        material: materialMap[draft.material] ?? draft.material.toUpperCase(),
        status: 'IN STOCK',
        price: draft.price,
        image: draft.image ?? images.rings,
        productId: `${draft.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
      }
      setInventory((prev) => [item, ...prev])
    },
    [],
  )

  const clearFilters = useCallback(() => {
    setCollectionFilter('ALL')
    setMaterialFilter('ALL')
    setStatusFilter('ALL')
    setSearchQuery('')
    setPage(1)
  }, [])

  const value = useMemo(
    () => ({
      inventory,
      orders,
      collectionFilter,
      materialFilter,
      statusFilter,
      searchQuery,
      orderStatusFilter,
      chartPeriod,
      page,
      filteredInventory,
      filteredOrders,
      setCollectionFilter: (v: string) => { setCollectionFilter(v); setPage(1) },
      setMaterialFilter: (v: string) => { setMaterialFilter(v); setPage(1) },
      setStatusFilter: (v: string) => { setStatusFilter(v); setPage(1) },
      setSearchQuery: (v: string) => { setSearchQuery(v); setPage(1) },
      setOrderStatusFilter,
      setChartPeriod,
      setPage,
      deleteInventoryItem,
      updateInventoryStatus,
      updateOrderStatus,
      addProductToInventory,
      addCustomInventoryItem,
      clearFilters,
      totalInventory: filteredInventory.length,
      pageCount,
      pagedInventory,
    }),
    [
      inventory,
      orders,
      collectionFilter,
      materialFilter,
      statusFilter,
      searchQuery,
      orderStatusFilter,
      chartPeriod,
      page,
      filteredInventory,
      filteredOrders,
      deleteInventoryItem,
      updateInventoryStatus,
      updateOrderStatus,
      addProductToInventory,
      addCustomInventoryItem,
      clearFilters,
      pageCount,
      pagedInventory,
    ],
  )

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}

export function useAdmin() {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider')
  return ctx
}

export const adminCollectionOptions = ['ALL', 'LADIES RINGS', 'EARRINGS', 'NECKLACES', 'PENDANTS', 'BRACELETS', 'GENTS RINGS', 'NOSE PINS']
export const adminMaterialOptions = ['ALL', '18K GOLD', 'PLATINUM', 'ROSE GOLD']
export const adminStatusOptions = ['ALL', 'IN STOCK', 'LOW STOCK', 'OUT OF STOCK'] as const
