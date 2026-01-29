'use client'

import { useEffect, useState } from 'react'
import { client } from '@/sanity/lib/client'
import { partyPackagesByLocationQuery, locationsQuery } from '@/sanity/lib/queries'
import { useLocationStore } from '@/lib/stores/locationStore'
import { urlFor } from '@/sanity/lib/image'
import { formatPrice } from '@/lib/utils/formatters'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MenuHeader from '@/components/menu/MenuHeader'
import { Users } from 'lucide-react'
import Image from 'next/image'
import type { PartyPackage, Location } from '@/types'

export default function PartyMenuPage() {
  const [packages, setPackages] = useState<PartyPackage[]>([])
  const [locations, setLocations] = useState<Location[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { selectedLocation } = useLocationStore()

  useEffect(() => {
    async function fetchData() {
      if (!selectedLocation) return

      setIsLoading(true)
      try {
        const [partyPackages, locationsList] = await Promise.all([
          client.fetch(partyPackagesByLocationQuery, {
            location: selectedLocation.slug,
          }),
          client.fetch(locationsQuery),
        ])

        setPackages(partyPackages)
        setLocations(locationsList)
      } catch (error) {
        console.error('Error fetching party packages:', error)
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
        title="Party Menu"
        tagline="Celebrate with our special party packages"
      />

      <div className="container-custom py-12">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto" />
            <p className="text-text-muted mt-4">Loading party packages...</p>
          </div>
        ) : packages.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-text-muted">No party packages available at this location</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {packages.map((item) => (
              <div
                key={item._id}
                className="bg-surface rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300"
              >
                {/* Image */}
                <div className="aspect-[16/9] relative bg-surface-elevated">
                  {item.image ? (
                    <Image
                      src={urlFor(item.image).width(800).height(450).url()}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-text-muted">No image</span>
                    </div>
                  )}

                  {/* Guest badge */}
                  {item.guestRange && (
                    <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-2">
                      <Users className="w-4 h-4 text-white" />
                      <span className="text-white text-sm font-medium">{item.guestRange}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-display font-semibold text-text mb-2">
                    {item.name}
                  </h3>
                  <p className="text-text-muted mb-4">
                    {item.description}
                  </p>

                  {/* Includes */}
                  {item.includes && item.includes.length > 0 && (
                    <div className="mb-6">
                      <p className="text-sm text-text-muted mb-3 uppercase tracking-wider">
                        Package Includes:
                      </p>
                      <ul className="text-sm text-text grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {item.includes.map((inc, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-accent" />
                            {inc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Price */}
                  <div className="pt-6 border-t border-border">
                    <p className="text-xs text-accent uppercase tracking-wider">Starting from</p>
                    <p className="text-2xl font-semibold text-accent">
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
