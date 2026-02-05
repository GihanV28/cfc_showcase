'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { categoriesQuery, locationsQuery } from '@/sanity/lib/queries'
import { useLocationStore } from '@/lib/stores/locationStore'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/home/Hero'
import AboutUs from '@/components/home/AboutUs'
import Services from '@/components/home/Services'
import MenuSection from '@/components/home/MenuSection'
import ContactSection from '@/components/home/ContactSection'
import LoadingSplash from '@/components/ui/LoadingSplash'

export default function HomePage() {
  const [categories, setCategories] = useState([])
  const [locations, setLocations] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isMounted, setIsMounted] = useState(false)
  const { selectedLocation } = useLocationStore()
  const router = useRouter()

  // Handle hydration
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
        const [categoriesData, locationsData] = await Promise.all([
          client.fetch(categoriesQuery),
          client.fetch(locationsQuery),
        ])

        // Fallback locations if CMS is empty
        const defaultLocations = [
          {
            _id: '1',
            name: 'Ceylon Restaurant',
            slug: 'ceylon-restaurant',
            subtitle: 'Main Branch',
            telegramHandle: 'ceylon_food_restaurant',
          },
          {
            _id: '2',
            name: 'Ceylon Outlet',
            slug: 'ceylon-outlet',
            subtitle: 'City Branch',
            telegramHandle: 'ceylon_food_outlet',
          },
        ]

        setCategories(categoriesData)
        setLocations(locationsData.length > 0 ? locationsData : defaultLocations)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [selectedLocation, router, isMounted])

  if (!isMounted || isLoading) {
    return <LoadingSplash message="Loading menu..." />
  }

  return (
    <main className="min-h-screen bg-[#0A0A0F]">
      <Navbar locations={locations} />
      <Hero />
      <AboutUs />
      <Services />
      <MenuSection categories={categories} />
      <ContactSection />
      <Footer />
    </main>
  )
}
