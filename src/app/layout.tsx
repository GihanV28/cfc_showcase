import type { Metadata } from 'next'
import { Poppins, Inter } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Ceylon Food Corner - Authentic Sri Lankan Cuisine',
    template: '%s | Ceylon Food Corner',
  },
  description:
    'Experience the finest Sri Lankan cuisine at Ceylon Food Corner. Browse our menu from Ceylon Restaurant and Ceylon Outlet branches.',
  keywords: [
    'Sri Lankan food',
    'Ceylon cuisine',
    'Ceylon Restaurant',
    'Ceylon Outlet',
    'rice and curry',
    'kottu',
    'Sri Lankan restaurant',
  ],
  authors: [{ name: 'Ceylon Food Corner' }],
  openGraph: {
    type: 'website',
    locale: 'en_LK',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'Ceylon Food Corner',
    title: 'Ceylon Food Corner - Authentic Sri Lankan Cuisine',
    description:
      'Experience the finest Sri Lankan cuisine at Ceylon Food Corner. Browse our menu from Ceylon Restaurant and Ceylon Outlet branches.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ceylon Food Corner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ceylon Food Corner',
    description: 'Authentic Sri Lankan Cuisine',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-[#0A0A0F] antialiased" suppressHydrationWarning>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1A1A24',
              border: '1px solid rgba(139, 92, 246, 0.2)',
              color: '#fff',
            },
          }}
        />
      </body>
    </html>
  )
}
