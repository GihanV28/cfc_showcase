import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Location {
  name: string
  slug: string
  telegramHandle: string
}

interface LocationState {
  selectedLocation: Location | null
  isLocationSelected: boolean
  setLocation: (location: Location) => void
  clearLocation: () => void
}

export const useLocationStore = create<LocationState>()(
  persist(
    (set) => ({
      selectedLocation: null,
      isLocationSelected: false,
      
      setLocation: (location) =>
        set({
          selectedLocation: location,
          isLocationSelected: true,
        }),
      
      clearLocation: () =>
        set({
          selectedLocation: null,
          isLocationSelected: false,
        }),
    }),
    {
      name: 'cfc-location-storage',
    }
  )
)
