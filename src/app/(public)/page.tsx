import { client } from '@/sanity/lib/client'
import { locationsQuery } from '@/sanity/lib/queries'
import LocationSelector from '@/components/location/LocationSelector'

export const revalidate = 3600 // Revalidate every hour

async function getLocations() {
  return await client.fetch(locationsQuery)
}

export default async function LocationPage() {
  const locations = await getLocations()
  
  // Fallback locations if none in CMS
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
  
  const displayLocations = locations.length > 0 ? locations : defaultLocations
  
  return <LocationSelector locations={displayLocations} />
}
