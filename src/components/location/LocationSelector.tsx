'use client'

import { useRouter } from 'next/navigation'
import { MapPin, ChevronRight } from 'lucide-react'
import { useLocationStore } from '@/lib/stores/locationStore'

interface Location {
  _id: string
  name: string
  slug: string
  subtitle?: string
  telegramHandle?: string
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
      telegramHandle: location.telegramHandle || '',
    })
    router.push('/home')
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-b from-purple-600/30 via-purple-500/20 to-amber-500/20 blur-[120px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-md">
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-semibold text-white mb-3 text-center">
          Select Your Location
        </h1>
        <p className="text-gray-400 mb-10 text-center">
          Choose a location to view the available menu
        </p>

        {/* Location Cards */}
        <div className="w-full space-y-4">
          {locations.map((location) => (
            <button
              key={location._id}
              onClick={() => handleSelectLocation(location)}
              className="w-full p-5 rounded-xl border border-purple-500/30 bg-gradient-to-r from-purple-900/20 to-transparent backdrop-blur-sm flex items-center gap-4 transition-all duration-300 hover:border-purple-500/60 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] group"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                <MapPin className="w-5 h-5 text-purple-400" />
              </div>

              {/* Text */}
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors">
                  {location.name}
                </h3>
                {location.subtitle && (
                  <p className="text-sm text-gray-500">
                    {location.subtitle}
                  </p>
                )}
              </div>

              {/* Arrow */}
              <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
