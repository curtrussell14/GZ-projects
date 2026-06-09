import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import StickyButtons from '@/components/StickyButtons'

export const metadata: Metadata = {
  title: {
    default: 'GZ Projects | South Jersey Remodeling & Construction',
    template: '%s | GZ Projects - South Jersey Contractor',
  },
  description:
    'GZ Projects is South Jersey\'s trusted remodeling and construction company. Kitchen remodeling, bathroom renovations, home additions, and basement finishing in Blackwood, Gloucester Township, Cherry Hill & beyond.',
  keywords: [
    'South Jersey remodeling',
    'kitchen remodeling NJ',
    'bathroom remodeling South Jersey',
    'home additions Gloucester County',
    'basement finishing Camden County',
    'contractor Blackwood NJ',
    'Gloucester Township remodeling',
    'Cherry Hill contractor',
    'GZ Projects',
  ],
  authors: [{ name: 'GZ Projects' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'GZ Projects',
    title: 'GZ Projects | South Jersey Remodeling & Construction',
    description:
      'Kitchens, Bathrooms, Additions & Full Renovations Throughout South Jersey. Licensed & Insured.',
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyButtons />
      </body>
    </html>
  )
}
