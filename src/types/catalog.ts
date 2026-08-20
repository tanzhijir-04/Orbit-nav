export const categories = ['Build', 'Design', 'AI', 'Publish', 'Data', 'Read'] as const
export type Category = typeof categories[number]

export type CatalogItem = {
  id: string
  name: string
  url: string
  category: Category
  tags: string[]
  description: string
  icon: string
  featured?: boolean
}

export type CatalogDocument = { version: number; items: CatalogItem[] }
export type UserOverrides = { hidden: string[]; custom: CatalogItem[]; order: string[] }
