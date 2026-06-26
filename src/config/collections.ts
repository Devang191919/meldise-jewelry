export const collections = [
  { slug: 'ladies-rings', name: 'Ladies Rings' },
  { slug: 'gents-rings', name: 'Gents Rings' },
  { slug: 'earrings', name: 'Earrings' },
  { slug: 'necklaces', name: 'Necklaces' },
  { slug: 'pendants', name: 'Pendants' },
  { slug: 'ladies-bracelet', name: 'Ladies Bracelet' },
  { slug: 'nose-pin', name: 'Nose Pin' },
] as const

export type CollectionSlug = (typeof collections)[number]['slug']

export function getCollectionName(slug?: string) {
  const found = collections.find((c) => c.slug === slug)
  return found?.name ?? 'Elegant Necklaces'
}
