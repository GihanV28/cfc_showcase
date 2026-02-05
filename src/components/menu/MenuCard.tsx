import Image from 'next/image'
import { formatCurrency } from '@/lib/utils/formatters'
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
    <div className="rounded-xl overflow-hidden bg-gradient-to-b from-purple-900/20 to-[#0D0D12] border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] flex flex-col h-full">
      {/* Image */}
      <div className="aspect-[4/3] relative bg-[#1A1A24]">
        {item.image ? (
          <Image
            src={getCardImageUrl(item.image) || ''}
            alt={item.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900/30 to-amber-900/20">
            <div className="text-gray-600 text-sm">No image</div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Name */}
        <h3 className="text-base font-semibold text-white mb-1">
          {item.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-grow">
          {item.description}
        </p>

        {/* Price */}
        <div>
          <span className="text-amber-400 text-sm font-medium">
            LKR
          </span>
          <br />
          <span className="text-amber-400 font-bold text-xl">
            {formatCurrency(item.price)}
          </span>
        </div>
      </div>
    </div>
  )
}
