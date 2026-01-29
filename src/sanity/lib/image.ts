import createImageUrlBuilder from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!

const imageBuilder = createImageUrlBuilder({
  projectId,
  dataset,
})

export function urlFor(source: SanityImageSource) {
  return imageBuilder.image(source)
}

// Helper for common image sizes
export function getImageUrl(source: SanityImageSource, width = 800, height?: number) {
  if (!source) return null
  
  let builder = urlFor(source).width(width)
  
  if (height) {
    builder = builder.height(height)
  }
  
  return builder.auto('format').quality(85).url()
}

// Thumbnail helper
export function getThumbnailUrl(source: SanityImageSource) {
  return getImageUrl(source, 400, 300)
}

// Card image helper
export function getCardImageUrl(source: SanityImageSource) {
  return getImageUrl(source, 600, 400)
}

// Full-width hero image
export function getHeroImageUrl(source: SanityImageSource) {
  return getImageUrl(source, 1920)
}
