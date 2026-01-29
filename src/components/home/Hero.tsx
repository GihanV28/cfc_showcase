'use client'

import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const scrollToContent = () => {
    const aboutSection = document.getElementById('about')
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' })
    }
  }
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[150px]" />
      <div className="absolute bottom-20 left-1/4 w-72 h-72 bg-accent/10 rounded-full blur-[120px]" />
      
      {/* Content */}
      <div className="relative z-10 container-custom text-center px-4 pt-20">
        <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          <span className="text-white">Crafted with </span>
          <span className="gradient-text">Passion</span>
          <br />
          <span className="text-white">Served with </span>
          <span className="text-accent">Love</span>
        </h1>
        
        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-12 animate-slide-up">
          Experience the finest culinary delights tailored to your taste
        </p>
        
        {/* Scroll indicator */}
        <button
          onClick={scrollToContent}
          className="animate-bounce mt-8 p-3 rounded-full border border-primary/30 hover:border-primary/50 transition-colors"
        >
          <ChevronDown className="w-6 h-6 text-primary" />
        </button>
      </div>
    </section>
  )
}
