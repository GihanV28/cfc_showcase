'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="bg-background-secondary border-t border-primary/10">
      <div className="container-custom py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-4">
            <div className="relative w-8 h-8">
              <Image
                src="/logo.png"
                alt="Ceylon Food Corner"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-sm text-text-muted">
              © {currentYear} Powered by Canvas Box. All rights reserved.
            </p>
          </div>
          
          {/* Links */}
          <div className="flex items-center gap-6">
            <Link
              href="/home"
              className="text-sm text-text-secondary hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              href="/home#menu"
              className="text-sm text-text-secondary hover:text-primary transition-colors"
            >
              Menu
            </Link>
            <Link
              href="/home#contact"
              className="text-sm text-text-secondary hover:text-primary transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
