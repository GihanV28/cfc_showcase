import { client } from '@/sanity/lib/client'
import { categoriesQuery, locationsQuery } from '@/sanity/lib/queries'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/home/Hero'
import AboutUs from '@/components/home/AboutUs'
import Services from '@/components/home/Services'
import MenuSection from '@/components/home/MenuSection'
import ContactSection from '@/components/home/ContactSection'

export const revalidate = 3600 // Revalidate every hour

async function getData() {
  const [categories, locations] = await Promise.all([
    client.fetch(categoriesQuery),
    client.fetch(locationsQuery),
  ])
  
  return { categories, locations }
}

export default async function HomePage() {
  const { categories, locations } = await getData()
  
  return (
    <main className="min-h-screen bg-background">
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
