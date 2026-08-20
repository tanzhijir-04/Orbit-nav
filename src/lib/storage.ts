import type { CatalogItem, UserOverrides } from '../types/catalog'
export const STORAGE_KEY = 'orbit-nav:v1'
const blank = (): UserOverrides => ({ hidden: [], custom: [], order: [] })

function validItem(item: unknown): item is CatalogItem {
  if (!item || typeof item !== 'object') return false
  const value = item as Partial<CatalogItem>
  try { return typeof value.id === 'string' && typeof value.name === 'string' && typeof value.url === 'string' && new URL(value.url).protocol === 'https:' && typeof value.category === 'string' && Array.isArray(value.tags) } catch { return false }
}

export function loadOverrides(): UserOverrides {
  try {
    const result = parseImport(localStorage.getItem(STORAGE_KEY) ?? '{}')
    return result.ok ? result.value : blank()
  } catch { return blank() }
}
export function saveOverrides(overrides: UserOverrides) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides)) } catch { /* private mode/quota: keep the UI usable */ } }
export function clearOverrides() { try { localStorage.removeItem(STORAGE_KEY) } catch { /* noop */ } }
export function parseImport(text: string): { ok: true; value: UserOverrides } | { ok: false; error: string } {
  try {
    const value = JSON.parse(text) as Partial<UserOverrides>
    const custom = Array.isArray(value.custom) && value.custom.every(validItem) ? value.custom : []
    const hidden = Array.isArray(value.hidden) && value.hidden.every(id => typeof id === 'string') ? value.hidden : []
    const order = Array.isArray(value.order) && value.order.every(id => typeof id === 'string') ? value.order : []
    if (!Array.isArray(value.custom) && !Array.isArray(value.hidden) && !Array.isArray(value.order)) return { ok: true, value: blank() }
    if (Array.isArray(value.custom) && custom.length !== value.custom.length) return { ok: false, error: 'invalid-item' }
    return { ok: true, value: { hidden, custom, order } }
  } catch { return { ok: false, error: 'invalid-json' } }
}
export function exportOverrides(overrides: UserOverrides) { return JSON.stringify(overrides, null, 2) }
