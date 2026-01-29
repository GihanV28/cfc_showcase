'use client'

import { useEffect, useState } from 'react'
import { client } from '@/sanity/lib/client'
import { menuItemsByCategoryAndLocationQuery, locationsQuery } from '@/sanity/lib/queries'
import { useLocationStore } from '@/lib/stores/locationStore'
import { getTodayDate } from '@/lib/utils/formatters'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MenuHeader from '@/components/menu/MenuHeader'
import MenuGrid from '@/components/menu/MenuGrid'

export default function BreakfastPage() {
  const [items, setItems] = useState([])
  const [locations, setLocations] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const { selectedLocation } = useLocationStore()

  useEffect(() => {
    async function fetchData() {
      if (!selectedLocation) return

      setIsLoading(true)
      try {
        const [menuItems, locationsList] = await Promise.all([
          client.fetch(menuItemsByCategoryAndLocationQuery, {
            category: 'breakfast',
            location: selectedLocation.slug,
            today: getTodayDate(),
          }),
          client.fetch(locationsQuery),
        ])

        setItems(menuItems)
        setLocations(locationsList)
      } catch (error) {
        console.error('Error fetching menu items:', error)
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
        title="Breakfast Menu"
        tagline="Start your day with our delicious breakfast options"
      />

      <div className="container-custom py-12">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto" />
            <p className="text-text-muted mt-4">Loading menu items...</p>
          </div>
        ) : (
          <MenuGrid
            items={items}
            emptyMessage="No breakfast items available at this location today"
          />
        )}
      </div>

      <Footer />
    </main>
  )
}
