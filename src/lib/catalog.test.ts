import { describe, expect, it } from 'vitest'
import { emptyOverrides, mergeCatalog } from './mergeCatalog'
import { parseImport } from './storage'
import type { CatalogDocument } from '../types/catalog'

const document: CatalogDocument = { version: 1, items: [
  { id: 'github', name: 'GitHub', url: 'https://github.com', category: 'Build', tags: ['代码'], description: 'code', icon: '⌘' },
  { id: 'figma', name: 'Figma', url: 'https://figma.com', category: 'Design', tags: ['设计'], description: 'design', icon: '◈' }
], recommendations: [] }

describe('catalog data layer', () => {
  it('returns curated items in catalog order without overrides', () => {
    expect(mergeCatalog(document, emptyOverrides()).items.map(item => item.id)).toEqual(['github', 'figma'])
  })
  it('hides defaults and places custom items according to order', () => {
    const result = mergeCatalog(document, { hidden: ['figma'], custom: [{ id: 'mine', name: 'Mine', url: 'https://example.com', category: 'Build', tags: [], description: '', icon: '↗' }], order: ['mine', 'github'] })
    expect(result.items.map(item => item.id)).toEqual(['mine', 'github'])
  })
  it('rejects malformed JSON imports', () => expect(parseImport('{bad json')).toEqual({ ok: false, error: 'invalid-json' }))
})
