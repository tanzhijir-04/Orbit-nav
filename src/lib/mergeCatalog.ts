import type { CatalogDocument, CatalogItem, UserOverrides } from '../types/catalog'

export const emptyOverrides = (): UserOverrides => ({ hidden: [], custom: [], order: [] })

export function mergeCatalog(document: CatalogDocument, overrides: UserOverrides) {
  const hidden = new Set(overrides.hidden)
  const defaults = document.items.filter(item => !hidden.has(item.id))
  const custom = overrides.custom.filter(item => !document.items.some(base => base.id === item.id))
  const all = [...defaults, ...custom]
  const byId = new Map(all.map(item => [item.id, item]))
  const ordered = overrides.order.map(id => byId.get(id)).filter((item): item is CatalogItem => Boolean(item))
  const used = new Set(ordered.map(item => item.id))
  const items = [...ordered, ...all.filter(item => !used.has(item.id))]
  return { items, categories: [...new Set(items.map(item => item.category))], recommendations: document.recommendations }
}
