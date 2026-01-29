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
    <div className="pt-24 pb-8 bg-gradient-to-b from-primary/10 to-transparent">
      <div className="container-custom">
        {/* Back Link */}
        <Link
          href="/home"
          className="inline-flex items-center gap-2 text-primary hover:text-primary-400 transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>
        
        {/* Location Badge */}
        {selectedLocation && (
          <div className="text-sm text-text-muted mb-2">
            Location: <span className="text-accent">{selectedLocation.name}</span>
          </div>
        )}
        
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
          {title}
        </h1>
        
        {/* Tagline */}
        {tagline && (
          <p className="text-text-secondary text-lg">
            {tagline}
          </p>
        )}
      </div>
    </div>
  )
}
