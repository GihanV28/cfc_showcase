'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Card from '@/components/ui/Card'
import { getCardImageUrl } from '@/sanity/lib/image'

interface Category {
  _id: string
  name: string
  slug: string
  description?: string
  tagline?: string
  image?: any
}

interface MenuSectionProps {
  categories: Category[]
}

export default function MenuSection({ categories }: MenuSectionProps) {
  // Fallback categories if none provided
  const defaultCategories: Category[] = [
    { _id: '1', name: 'Breakfast', slug: 'breakfast', tagline: 'Start your day with our delicious breakfast options' },
    { _id: '2', name: 'Lunch', slug: 'lunch', tagline: 'Hearty meals to fuel your afternoon' },
    { _id: '3', name: 'Dinner', slug: 'dinner', tagline: 'Elegant evening dining experiences' },
    { _id: '4', name: 'Snacks', slug: 'snacks', tagline: 'Perfect bites for any time of day' },
    { _id: '5', name: 'Fixed Menu', slug: 'set-menu', tagline: 'Curated selections for every occasion' },
    { _id: '6', name: 'Party Menu', slug: 'party', tagline: 'Celebrate with our special party packages' },
  ]
  
  const displayCategories = categories.length > 0 ? categories : defaultCategories
  
  return (
    <section id="menu" className="section bg-background-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-white">Our </span>
            <span className="text-accent">Menu</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Explore our culinary offerings
          </p>
        </div>
        
        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayCategories.map((category) => (
            <Link
              key={category._id}
              href={`/menu/${category.slug}`}
            >
              <Card hover className="group overflow-hidden h-full">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-background-tertiary">
                  {category.image ? (
                    <Image
                      src={getCardImageUrl(category.image) || ''}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-text-muted">No image</span>
                    </div>
                  )}
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-xl font-semibold text-white mb-1">
                      {category.name}
                    </h3>
                    <p className="text-sm text-text-muted line-clamp-2">
                      {category.tagline || category.description}
                    </p>
                  </div>
                </div>
                
                {/* Button */}
                <div className="p-4 border-t border-primary/10">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
