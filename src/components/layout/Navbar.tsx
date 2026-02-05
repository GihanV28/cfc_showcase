'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X, MapPin, ChevronDown } from 'lucide-react'
import { useLocationStore } from '@/lib/stores/locationStore'

interface NavbarProps {
  locations?: Array<{
    name: string
    slug: string
    telegramHandle?: string
  }>
}

export default function Navbar({ locations = [] }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false)

  const pathname = usePathname()
  const router = useRouter()
  const { selectedLocation, setLocation } = useLocationStore()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setIsLocationDropdownOpen(false)
    if (isLocationDropdownOpen) {
      document.addEventListener('click', handleClickOutside)
      return () => document.removeEventListener('click', handleClickOutside)
    }
  }, [isLocationDropdownOpen])

  const navLinks = [
    { href: '/home', label: 'Home' },
    { href: '/home#about', label: 'About Us' },
    { href: '/home#services', label: 'Services' },
    { href: '/home#menu', label: 'Menu' },
    { href: '/home#contact', label: 'Contact Us' },
  ]

  const handleLocationChange = (location: { name: string; slug: string; telegramHandle?: string }) => {
    setLocation({
      name: location.name,
      slug: location.slug,
      telegramHandle: location.telegramHandle || ''
    })
    setIsLocationDropdownOpen(false)

    // Refresh the page to reload data with new location
    router.refresh()
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0A0F]/95 backdrop-blur-md border-b border-purple-500/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/home" className="flex items-center gap-2">
            <Image
              src="/nav.png"
              alt="Ceylon Food Corner"
              width={40}
              height={40}
              className="object-contain"
            />
            <span className="font-bold text-lg text-amber-400 hidden sm:block">
              Ceylon Food Corner
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-amber-400 ${
                  pathname === link.href || (link.href === '/home' && pathname?.startsWith('/home'))
                    ? 'text-white'
                    : 'text-gray-400'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side - Location Dropdown */}
          <div className="flex items-center gap-4">
            {selectedLocation && (
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsLocationDropdownOpen(!isLocationDropdownOpen)
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span>{selectedLocation.name}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isLocationDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isLocationDropdownOpen && locations.length > 0 && (
                  <div className="absolute right-0 mt-2 w-56 bg-[#1A1A24] border border-purple-500/20 rounded-lg shadow-xl overflow-hidden z-50">
                    {locations.map((location) => (
                      <button
                        key={location.slug}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleLocationChange(location)
                        }}
                        className={`w-full px-4 py-3 text-left text-sm hover:bg-purple-500/10 transition-colors ${
                          selectedLocation.slug === location.slug
                            ? 'bg-purple-500/10 text-purple-400'
                            : 'text-gray-300'
                        }`}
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
              className="md:hidden p-2 rounded-lg hover:bg-purple-500/10 transition-colors"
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
          <div className="md:hidden py-4 border-t border-purple-500/10">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? 'bg-purple-500/10 text-amber-400'
                      : 'text-gray-300 hover:bg-purple-500/5'
                  }`}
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
