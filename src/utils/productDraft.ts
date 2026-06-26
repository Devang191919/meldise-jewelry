export interface ProductDraft {
  name: string
  description: string
  sku: string
  price: number
  collection: string
  material: string
}

const DRAFT_KEY = 'meldies-product-draft'

export function saveProductDraft(draft: ProductDraft) {
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
}

export function loadProductDraft(): ProductDraft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    return JSON.parse(raw) as ProductDraft
  } catch {
    return null
  }
}

export function clearProductDraft() {
  sessionStorage.removeItem(DRAFT_KEY)
}
