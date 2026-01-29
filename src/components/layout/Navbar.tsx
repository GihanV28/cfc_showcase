'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, MapPin, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { useLocationStore } from '@/lib/stores/locationStore'

interface NavbarProps {
  locations?: Array<{
    name: string
    slug: string
  }>
}

export default function Navbar({ locations = [] }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false)
  
  const pathname = usePathname()
  const { selectedLocation, setLocation } = useLocationStore()
  
  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  const navLinks = [
    { href: '/home', label: 'Home' },
    { href: '/home#about', label: 'About Us' },
    { href: '/home#services', label: 'Services' },
    { href: '/home#menu', label: 'Menu' },
    { href: '/home#contact', label: 'Contact Us' },
  ]
  
  const handleLocationChange = (location: { name: string; slug: string }) => {
    setLocation({
      name: location.name,
      slug: location.slug,
      telegramHandle: location.slug === 'colombo' ? '@ceylon_food_colombo' : '@ceylon_food_kandy'
    })
    setIsLocationDropdownOpen(false)
  }
  
  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-lg border-b border-primary/10'
          : 'bg-transparent'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/home" className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <Image
                src="/logo.png"
                alt="Ceylon Food Corner"
                fill
                className="object-contain"
              />
            </div>
            <span className="font-display font-bold text-xl text-white">
              CFC
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary',
                  pathname === link.href
                    ? 'text-primary'
                    : 'text-text-secondary'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
          
          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Location Dropdown */}
            {selectedLocation && (
              <div className="relative">
                <button
                  onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-background-secondary border border-primary/20 text-sm text-text-secondary hover:border-primary/40 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{selectedLocation.name}</span>
                  <ChevronDown className={cn(
                    'w-4 h-4 transition-transform',
                    isLocationDropdownOpen && 'rotate-180'
                  )} />
                </button>
                
                {isLocationDropdownOpen && locations.length > 0 && (
                  <div className="absolute right-0 mt-2 w-48 bg-background-card border border-primary/20 rounded-lg shadow-xl overflow-hidden">
                    {locations.map((location) => (
                      <button
                        key={location.slug}
                        onClick={() => handleLocationChange(location)}
                        className={cn(
                          'w-full px-4 py-3 text-left text-sm hover:bg-primary/10 transition-colors',
                          selectedLocation.slug === location.slug
                            ? 'bg-primary/10 text-primary'
                            : 'text-text-secondary'
                        )}
                      >
                        {location.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-primary/10 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-primary/10">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                    pathname === link.href
                      ? 'bg-primary/10 text-primary'
                      : 'text-text-secondary hover:bg-primary/5'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
