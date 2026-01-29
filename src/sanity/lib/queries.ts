import { groq } from 'next-sanity'

// Locations
export const locationsQuery = groq`
  *[_type == "location" && isActive == true] | order(order asc) {
    _id,
    name,
    "slug": slug.current,
    subtitle,
    telegramHandle,
    address,
    phone,
    email
  }
`

export const locationBySlugQuery = groq`
  *[_type == "location" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    subtitle,
    telegramHandle,
    address,
    phone,
    email
  }
`

// Categories
export const categoriesQuery = groq`
  *[_type == "category" && isActive == true] | order(order asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    tagline,
    image
  }
`

export const categoryBySlugQuery = groq`
  *[_type == "category" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    description,
    tagline,
    image
  }
`

// Menu Items - by category and location
export const menuItemsByCategoryAndLocationQuery = groq`
  *[_type == "menuItem" 
    && category->slug.current == $category 
    && $location in locations[]->slug.current
    && isAvailable == true
    && (availableDate == null || availableDate == $today)
  ] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    price,
    image,
    "category": category->{
      name,
      "slug": slug.current
    },
    isFeatured,
    tags
  }
`

// All menu items by location (for today)
export const menuItemsByLocationQuery = groq`
  *[_type == "menuItem" 
    && $location in locations[]->slug.current
    && isAvailable == true
    && (availableDate == null || availableDate == $today)
  ] | order(category->order asc, name asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    price,
    image,
    "category": category->{
      name,
      "slug": slug.current
    },
    isFeatured,
    tags
  }
`

// Set Menus by location
export const setMenusByLocationQuery = groq`
  *[_type == "setMenu" 
    && $location in locations[]->slug.current
    && isAvailable == true
  ] | order(price asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    price,
    image,
    includes,
    isFeatured
  }
`

// Party Packages by location
export const partyPackagesByLocationQuery = groq`
  *[_type == "partyPackage" 
    && $location in locations[]->slug.current
    && isAvailable == true
  ] | order(order asc, price asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    price,
    image,
    guestRange,
    includes
  }
`

// Featured items for homepage
export const featuredItemsQuery = groq`
  *[_type == "menuItem" 
    && $location in locations[]->slug.current
    && isAvailable == true
    && isFeatured == true
    && (availableDate == null || availableDate == $today)
  ][0...6] {
    _id,
    name,
    "slug": slug.current,
    description,
    price,
    image,
    "category": category->{
      name,
      "slug": slug.current
    }
  }
`

// Single menu item
export const menuItemBySlugQuery = groq`
  *[_type == "menuItem" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    description,
    price,
    image,
    "category": category->{
      name,
      "slug": slug.current
    },
    "locations": locations[]->{
      name,
      "slug": slug.current
    },
    isFeatured,
    tags
  }
`

// Categories with item counts
export const categoriesWithCountsQuery = groq`
  *[_type == "category" && isActive == true] | order(order asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    tagline,
    image,
    "itemCount": count(*[_type == "menuItem" && category._ref == ^._id && isAvailable == true])
  }
`
