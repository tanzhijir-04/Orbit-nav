import { useCallback, useEffect, useState } from 'react'
import { clearOverrides, exportOverrides, loadOverrides, parseImport, saveOverrides } from '../lib/storage'
import type { CatalogItem, UserOverrides } from '../types/catalog'

export function useLocalOverrides() {
  const [overrides, setOverrides] = useState<UserOverrides>(() => loadOverrides())
  useEffect(() => { saveOverrides(overrides) }, [overrides])
  const update = useCallback((fn: (current: UserOverrides) => UserOverrides) => setOverrides(current => fn(current)), [])
  return {
    overrides,
    addCustom: (item: CatalogItem) => update(o => ({ ...o, custom: [...o.custom, item] })),
    updateCustom: (item: CatalogItem) => update(o => ({ ...o, custom: o.custom.map(existing => existing.id === item.id ? item : existing) })),
    deleteCustom: (id: string) => update(o => ({ ...o, custom: o.custom.filter(item => item.id !== id), order: o.order.filter(itemId => itemId !== id) })),
    hideDefault: (id: string) => update(o => ({ ...o, hidden: [...new Set([...o.hidden, id])] })),
    restoreDefault: (id: string) => update(o => ({ ...o, hidden: o.hidden.filter(itemId => itemId !== id) })),
    setOrder: (order: string[]) => update(o => ({ ...o, order })),
    resetAll: () => { clearOverrides(); setOverrides({ hidden: [], custom: [], order: [] }) },
    exportData: () => exportOverrides(overrides),
    importData: (text: string) => { const result = parseImport(text); if (result.ok) { setOverrides(result.value); return true } return false }
  }
}
