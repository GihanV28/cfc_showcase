'use client'

import { ChevronDown } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const scrollToContent = () => {
    const aboutSection = document.getElementById('about')
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Animation */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop"
          alt="Delicious Food Background"
          fill
          priority
          className={`object-cover transition-all duration-[2000ms] ease-out ${
            isLoaded ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
          }`}
          unoptimized
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F]/80 via-[#0A0A0F]/70 to-[#0A0A0F]" />
      </div>

      {/* Animated Gradient Orbs */}
      <div
        className={`absolute top-20 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-[150px] transition-all duration-[1500ms] ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      />
      <div
        className={`absolute bottom-20 left-1/4 w-72 h-72 bg-amber-500/20 rounded-full blur-[120px] transition-all duration-[1500ms] delay-300 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
        }`}
      />

      {/* Floating Food Elements - Decorative */}
      <div
        className={`absolute top-1/4 left-10 w-20 h-20 rounded-full bg-gradient-to-br from-amber-400/20 to-orange-500/20 blur-xl transition-all duration-[2000ms] delay-500 ${
          isLoaded ? 'opacity-100 animate-float' : 'opacity-0'
        }`}
      />
      <div
        className={`absolute bottom-1/3 right-16 w-16 h-16 rounded-full bg-gradient-to-br from-purple-400/20 to-pink-500/20 blur-xl transition-all duration-[2000ms] delay-700 ${
          isLoaded ? 'opacity-100 animate-float-delayed' : 'opacity-0'
        }`}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8 transition-all duration-700 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-gray-300">Authentic Sri Lankan Cuisine</span>
        </div>

        {/* Main Heading */}
        <h1
          className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-6 transition-all duration-1000 delay-200 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-white">Crafted with </span>
          <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 bg-clip-text text-transparent animate-gradient">
            Passion
          </span>
          <br />
          <span className="text-white">Served with </span>
          <span className="bg-gradient-to-r from-purple-400 via-purple-300 to-pink-400 bg-clip-text text-transparent animate-gradient">
            Love
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className={`text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 transition-all duration-1000 delay-400 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Experience the finest Sri Lankan culinary delights, crafted with traditional recipes and served with warmth
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-1000 delay-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="#menu"
            className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-400 rounded-full text-black font-semibold overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:scale-105"
          >
            <span className="relative z-10">Explore Our Menu</span>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border border-white/20 rounded-full text-white font-semibold backdrop-blur-sm hover:bg-white/10 hover:border-white/40 transition-all duration-300 hover:scale-105"
          >
            Contact Us
          </a>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToContent}
          className={`animate-bounce p-3 rounded-full border border-purple-500/30 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '800ms' }}
        >
          <ChevronDown className="w-6 h-6 text-purple-400" />
        </button>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0F] to-transparent" />
    </section>
  )
}
