'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { partyPackagesByLocationQuery, locationsQuery } from '@/sanity/lib/queries'
import { useLocationStore } from '@/lib/stores/locationStore'
import { urlFor } from '@/sanity/lib/image'
import { formatPrice } from '@/lib/utils/formatters'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MenuHeader from '@/components/menu/MenuHeader'
import LoadingSplash from '@/components/ui/LoadingSplash'
import { Users } from 'lucide-react'
import Image from 'next/image'
import type { PartyPackage, Location } from '@/types'

export default function PartyMenuPage() {
  const [packages, setPackages] = useState<PartyPackage[]>([])
  const [locations, setLocations] = useState<Location[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isMounted, setIsMounted] = useState(false)
  const { selectedLocation } = useLocationStore()
  const router = useRouter()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    async function fetchData() {
      if (!isMounted) return

      if (!selectedLocation) {
        router.push('/')
        return
      }

      setIsLoading(true)
      try {
        const [partyPackages, locationsList] = await Promise.all([
          client.fetch(partyPackagesByLocationQuery, {
            location: selectedLocation.slug,
          }),
          client.fetch(locationsQuery),
        ])

        // Fallback locations if CMS is empty
        const defaultLocations = [
          { name: 'Ceylon Restaurant', slug: 'ceylon-restaurant', telegramHandle: 'ceylon_food_restaurant' },
          { name: 'Ceylon Outlet', slug: 'ceylon-outlet', telegramHandle: 'ceylon_food_outlet' },
        ]

        setPackages(partyPackages)
        setLocations(locationsList.length > 0 ? locationsList : defaultLocations)
      } catch (error) {
        console.error('Error fetching party packages:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [selectedLocation, router, isMounted])

  // Show splash screen during initial load
  if (!isMounted || (isLoading && packages.length === 0)) {
    return <LoadingSplash message="Loading party packages..." />
  }

  return (
    <main className="min-h-screen bg-[#0A0A0F]">
      <Navbar locations={locations} />
      <MenuHeader
        title="Party Menu"
        tagline="Celebrate with our special party packages"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {packages.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No party packages available at this location</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {packages.map((item) => (
              <div
                key={item._id}
                className="rounded-xl overflow-hidden bg-gradient-to-b from-purple-900/20 to-[#0D0D12] border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]"
              >
                {/* Image */}
                <div className="aspect-[16/9] relative bg-[#1A1A24]">
                  {item.image ? (
                    <Image
                      src={urlFor(item.image).width(800).height(450).url()}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900/30 to-amber-900/20">
                      <span className="text-gray-600">No image</span>
                    </div>
                  )}

                  {/* Guest badge */}
                  {item.guestRange && (
                    <div className="absolute top-4 right-4 bg-purple-600/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-2">
                      <Users className="w-4 h-4 text-white" />
                      <span className="text-white text-sm font-medium">{item.guestRange}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 mb-4">
                    {item.description}
                  </p>

                  {/* Includes */}
                  {item.includes && item.includes.length > 0 && (
                    <div className="mb-6">
                      <p className="text-sm text-gray-500 mb-3 uppercase tracking-wider">
                        Package Includes:
                      </p>
                      <ul className="text-sm text-gray-300 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {item.includes.map((inc, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-amber-400" />
                            {inc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Price */}
                  <div className="pt-6 border-t border-purple-500/20">
                    <p className="text-xs text-amber-400 uppercase tracking-wider">Starting from</p>
                    <p className="text-2xl font-semibold text-amber-400">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
