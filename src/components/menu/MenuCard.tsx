import Image from 'next/image'
import { formatCurrency } from '@/lib/utils/formatters'
import Card from '@/components/ui/Card'
import { getCardImageUrl } from '@/sanity/lib/image'

interface MenuCardProps {
  item: {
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
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <Card hover className="flex flex-col h-full">
      {/* Image */}
      <div className="relative aspect-[4/3] bg-background-tertiary">
        {item.image ? (
          <Image
            src={getCardImageUrl(item.image) || ''}
            alt={item.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-text-muted text-sm">No image</div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Name */}
        <h3 className="text-lg font-semibold text-white mb-1">
          {item.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-text-muted line-clamp-2 mb-4 flex-grow">
          {item.description}
        </p>

        {/* Price */}
        <div className="pt-2 border-t border-primary/10">
          <span className="text-accent font-semibold text-sm">
            LKR
          </span>
          <span className="text-accent font-bold text-xl ml-1">
            {formatCurrency(item.price)}
          </span>
        </div>
      </div>
    </Card>
  )
}
