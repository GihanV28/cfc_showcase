'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { menuItemsByCategoryAndLocationQuery, locationsQuery } from '@/sanity/lib/queries'
import { useLocationStore } from '@/lib/stores/locationStore'
import { getTodayDate } from '@/lib/utils/formatters'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MenuHeader from '@/components/menu/MenuHeader'
import MenuGrid from '@/components/menu/MenuGrid'
import LoadingSplash from '@/components/ui/LoadingSplash'

export default function BreakfastPage() {
  const [items, setItems] = useState([])
  const [locations, setLocations] = useState([])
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
        const [menuItems, locationsList] = await Promise.all([
          client.fetch(menuItemsByCategoryAndLocationQuery, {
            category: 'breakfast',
            location: selectedLocation.slug,
            today: getTodayDate(),
          }),
          client.fetch(locationsQuery),
        ])

        // Fallback locations if CMS is empty
        const defaultLocations = [
          { name: 'Ceylon Restaurant', slug: 'ceylon-restaurant', telegramHandle: 'ceylon_food_restaurant' },
          { name: 'Ceylon Outlet', slug: 'ceylon-outlet', telegramHandle: 'ceylon_food_outlet' },
        ]

        setItems(menuItems)
        setLocations(locationsList.length > 0 ? locationsList : defaultLocations)
      } catch (error) {
        console.error('Error fetching menu items:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [selectedLocation, router, isMounted])

  // Show splash screen during initial load
  if (!isMounted || (isLoading && items.length === 0)) {
    return <LoadingSplash message="Loading breakfast menu..." />
  }

  return (
    <main className="min-h-screen bg-[#0A0A0F]">
      <Navbar locations={locations} />
      <MenuHeader
        title="Breakfast Menu"
        tagline="Start your day with our delicious breakfast options"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <MenuGrid
          items={items}
          emptyMessage="No breakfast items available at this location today"
        />
      </div>

      <Footer />
    </main>
  )
}
