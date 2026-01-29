'use client'

import MenuCard from './MenuCard'

interface MenuItem {
  _id: string
  name: string
  description: string
  price: number
  image?: any
  category?: {
    name: string
    slug: string
  }
}

interface MenuGridProps {
  items: MenuItem[]
  emptyMessage?: string
}

export default function MenuGrid({ items, emptyMessage = 'No items available' }: MenuGridProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-muted text-lg">{emptyMessage}</p>
      </div>
    )
  }
  
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <MenuCard key={item._id} item={item} />
      ))}
    </div>
  )
}
