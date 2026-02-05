'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useLocationStore } from '@/lib/stores/locationStore'

interface MenuHeaderProps {
  title: string
  tagline?: string
}

export default function MenuHeader({ title, tagline }: MenuHeaderProps) {
  const { selectedLocation } = useLocationStore()

  return (
    <div className="pt-24 pb-8 relative overflow-hidden">
      {/* Purple gradient glow at top */}
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-purple-600/20 via-purple-900/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Link */}
        <Link
          href="/home"
          className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors mb-6 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Location Badge */}
        {selectedLocation && (
          <div className="text-sm text-gray-500 mb-2">
            Location: <span className="text-amber-400">{selectedLocation.name}</span>
          </div>
        )}

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent mb-2">
          {title}
        </h1>

        {/* Tagline */}
        {tagline && (
          <p className="text-gray-400 text-base">
            {tagline}
          </p>
        )}
      </div>
    </div>
  )
}
