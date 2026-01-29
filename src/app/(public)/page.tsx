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
      name: 'Colombo',
      slug: 'colombo',
      subtitle: 'Main Branch',
      telegramHandle: 'ceylon_food_colombo',
    },
    {
      _id: '2',
      name: 'Kandy',
      slug: 'kandy',
      subtitle: 'City Branch',
      telegramHandle: 'ceylon_food_kandy',
    },
  ]
  
  const displayLocations = locations.length > 0 ? locations : defaultLocations
  
  return <LocationSelector locations={displayLocations} />
}
