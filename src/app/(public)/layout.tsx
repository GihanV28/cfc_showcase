'use client'

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useLocationStore } from '@/lib/stores/locationStore'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const { isLocationSelected } = useLocationStore()
  
  // Redirect to location selection if not selected (except on root page)
  useEffect(() => {
    if (!isLocationSelected && pathname !== '/') {
      router.push('/')
    }
  }, [isLocationSelected, pathname, router])
  
  return <>{children}</>
}
