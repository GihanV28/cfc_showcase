'use client'

import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { MapPin, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { useLocationStore } from '@/lib/stores/locationStore'

interface Location {
  _id: string
  name: string
  slug: string
  subtitle?: string
  telegramHandle: string
}

interface LocationSelectorProps {
  locations: Location[]
}

export default function LocationSelector({ locations }: LocationSelectorProps) {
  const router = useRouter()
  const { setLocation } = useLocationStore()
  
  const handleSelectLocation = (location: Location) => {
    setLocation({
      name: location.name,
      slug: location.slug,
      telegramHandle: location.telegramHandle,
    })
    router.push('/home')
  }
  
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      {/* Glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo */}
        <div className="relative w-48 h-48 mb-8 bg-white rounded-2xl shadow-2xl overflow-hidden">
          <Image
            src="/logo.png"
            alt="Ceylon Food Corner"
            fill
            className="object-contain p-4"
          />
        </div>
        
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-3 text-center">
          Select Your Location
        </h1>
        <p className="text-text-secondary mb-10 text-center">
          Choose a location to view the available menu
        </p>
        
        {/* Location Cards */}
        <div className="w-full max-w-md space-y-4">
          {locations.map((location) => (
            <button
              key={location._id}
              onClick={() => handleSelectLocation(location)}
              className={cn(
                'w-full p-6 bg-background-card rounded-xl border border-primary/20',
                'flex items-center gap-4',
                'transition-all duration-300',
                'hover:border-primary/50 hover:shadow-glow-sm',
                'group'
              )}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              
              {/* Text */}
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold text-white group-hover:text-primary transition-colors">
                  {location.name}
                </h3>
                {location.subtitle && (
                  <p className="text-sm text-text-muted">
                    {location.subtitle}
                  </p>
                )}
              </div>
              
              {/* Arrow */}
              <ChevronRight className="w-5 h-5 text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
