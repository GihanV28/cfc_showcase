// Types for the application

export interface Location {
  _id: string
  _type: 'location'
  name: string
  slug: string
  telegramHandle?: string  // Optional - not needed for view-only menus
  address?: string
  phone?: string
  email?: string
  isActive: boolean
}

export interface Category {
  _id: string
  _type: 'category'
  name: string
  slug: string
  description?: string
  image?: SanityImage
  order: number
}

export interface MenuItem {
  _id: string
  _type: 'menuItem'
  name: string
  slug: string
  description: string
  price: number
  image?: SanityImage
  category: {
    _ref: string
    name: string
    slug: string
  }
  locations: {
    _ref: string
    name: string
    slug: string
  }[]
  isAvailable: boolean
  availableDate?: string
}

export interface SetMenu {
  _id: string
  _type: 'setMenu'
  name: string
  slug: string
  description: string
  price: number
  image?: SanityImage
  includes: string[]
  locations: {
    _ref: string
    name: string
    slug: string
  }[]
  isAvailable: boolean
  guestCount?: string
}

export interface PartyPackage {
  _id: string
  _type: 'partyPackage'
  name: string
  slug: string
  description: string
  price: number
  image?: SanityImage
  guestRange: string
  includes: string[]
  locations: {
    _ref: string
    name: string
    slug: string
  }[]
  isAvailable: boolean
}

export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
}

// Contact Form
export interface ContactFormData {
  name: string
  email: string
  message: string
}
