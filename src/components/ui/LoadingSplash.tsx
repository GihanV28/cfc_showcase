'use client'

import Image from 'next/image'

interface LoadingSplashProps {
  message?: string
}

export default function LoadingSplash({ message = 'Loading...' }: LoadingSplashProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0F]">
      {/* Logo Container with Animation */}
      <div className="relative animate-pulse">
        <Image
          src="/logo.png"
          alt="Ceylon Food Corner"
          width={180}
          height={200}
          priority
          className="object-contain"
        />
      </div>

      {/* Loading Spinner */}
      <div className="mt-8 flex flex-col items-center gap-4">
        <div className="relative">
          {/* Outer ring */}
          <div className="w-12 h-12 rounded-full border-2 border-purple-500/20"></div>
          {/* Spinning ring */}
          <div className="absolute top-0 left-0 w-12 h-12 rounded-full border-2 border-transparent border-t-amber-400 animate-spin"></div>
        </div>

        {/* Loading Text */}
        <p className="text-gray-400 text-sm font-medium animate-pulse">
          {message}
        </p>
      </div>

      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-purple-900/10 to-transparent pointer-events-none"></div>
    </div>
  )
}
