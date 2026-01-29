'use client'

import { useEffect, useState } from 'react'
import { client } from '@/sanity/lib/client'
import { setMenusByLocationQuery, locationsQuery } from '@/sanity/lib/queries'
import { useLocationStore } from '@/lib/stores/locationStore'
import { urlFor } from '@/sanity/lib/image'
import { formatPrice } from '@/lib/utils/formatters'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MenuHeader from '@/components/menu/MenuHeader'
import Image from 'next/image'
import type { SetMenu, Location } from '@/types'

export default function SetMenuPage() {
  const [items, setItems] = useState<SetMenu[]>([])
  const [locations, setLocations] = useState<Location[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { selectedLocation } = useLocationStore()

  useEffect(() => {
    async function fetchData() {
      if (!selectedLocation) return

      setIsLoading(true)
      try {
        const [setMenus, locationsList] = await Promise.all([
          client.fetch(setMenusByLocationQuery, {
            location: selectedLocation.slug,
          }),
          client.fetch(locationsQuery),
        ])

        setItems(setMenus)
        setLocations(locationsList)
      } catch (error) {
        console.error('Error fetching set menus:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [selectedLocation])

  return (
    <main className="min-h-screen bg-background">
      <Navbar locations={locations} />
      <MenuHeader
        title="Set Menu"
        tagline="Curated selections for every occasion"
      />

      <div className="container-custom py-12">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto" />
            <p className="text-text-muted mt-4">Loading set menus...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-text-muted">No set menus available at this location</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item._id}
                className="bg-surface rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300"
              >
                {/* Image */}
                <div className="aspect-video relative bg-surface-elevated">
                  {item.image ? (
                    <Image
                      src={urlFor(item.image).width(600).height(400).url()}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-text-muted">No image</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-display font-semibold text-text mb-2">
                    {item.name}
                  </h3>
                  <p className="text-text-muted text-sm mb-4 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Includes */}
                  {item.includes && item.includes.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm text-text-muted mb-2">Includes:</p>
                      <ul className="text-sm text-text space-y-1">
                        {item.includes.slice(0, 4).map((inc, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {inc}
                          </li>
                        ))}
                        {item.includes.length > 4 && (
                          <li className="text-text-muted">
                            +{item.includes.length - 4} more items
                          </li>
                        )}
                      </ul>
                    </div>
                  )}

                  {/* Price */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs text-accent uppercase tracking-wider">Price</p>
                    <p className="text-xl font-semibold text-accent">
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
