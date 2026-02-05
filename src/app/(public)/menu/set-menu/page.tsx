'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { setMenusByLocationQuery, locationsQuery } from '@/sanity/lib/queries'
import { useLocationStore } from '@/lib/stores/locationStore'
import { urlFor } from '@/sanity/lib/image'
import { formatPrice } from '@/lib/utils/formatters'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MenuHeader from '@/components/menu/MenuHeader'
import LoadingSplash from '@/components/ui/LoadingSplash'
import Image from 'next/image'
import type { SetMenu, Location } from '@/types'

export default function SetMenuPage() {
  const [items, setItems] = useState<SetMenu[]>([])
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
        const [setMenus, locationsList] = await Promise.all([
          client.fetch(setMenusByLocationQuery, {
            location: selectedLocation.slug,
          }),
          client.fetch(locationsQuery),
        ])

        // Fallback locations if CMS is empty
        const defaultLocations = [
          { name: 'Ceylon Restaurant', slug: 'ceylon-restaurant', telegramHandle: 'ceylon_food_restaurant' },
          { name: 'Ceylon Outlet', slug: 'ceylon-outlet', telegramHandle: 'ceylon_food_outlet' },
        ]

        setItems(setMenus)
        setLocations(locationsList.length > 0 ? locationsList : defaultLocations)
      } catch (error) {
        console.error('Error fetching set menus:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [selectedLocation, router, isMounted])

  // Show splash screen during initial load
  if (!isMounted || (isLoading && items.length === 0)) {
    return <LoadingSplash message="Loading set menus..." />
  }

  return (
    <main className="min-h-screen bg-[#0A0A0F]">
      <Navbar locations={locations} />
      <MenuHeader
        title="Set Menu"
        tagline="Curated selections for every occasion"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No set menus available at this location</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item._id}
                className="rounded-xl overflow-hidden bg-gradient-to-b from-purple-900/20 to-[#0D0D12] border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]"
              >
                {/* Image */}
                <div className="aspect-video relative bg-[#1A1A24]">
                  {item.image ? (
                    <Image
                      src={urlFor(item.image).width(600).height(400).url()}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900/30 to-amber-900/20">
                      <span className="text-gray-600">No image</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Includes */}
                  {item.includes && item.includes.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm text-gray-500 mb-2">Includes:</p>
                      <ul className="text-sm text-gray-300 space-y-1">
                        {item.includes.slice(0, 4).map((inc, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                            {inc}
                          </li>
                        ))}
                        {item.includes.length > 4 && (
                          <li className="text-gray-500">
                            +{item.includes.length - 4} more items
                          </li>
                        )}
                      </ul>
                    </div>
                  )}

                  {/* Price */}
                  <div className="mt-4 pt-4 border-t border-purple-500/20">
                    <p className="text-xs text-amber-400 uppercase tracking-wider">Price</p>
                    <p className="text-xl font-semibold text-amber-400">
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
