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
    'GZ Projects provides professional remodeling and construction services in South Jersey. Kitchen remodeling, bathroom renovations, home additions, and basement finishing in Blackwood, Gloucester Township, Cherry Hill & beyond.',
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
        {/* DEMO NOTICE BANNER */}
        <div style={{ background: '#1c1c1c', borderBottom: '1px solid rgba(196,146,42,0.3)', padding: '10px 20px', textAlign: 'center', position: 'relative', zIndex: 200 }}>
          <p style={{ color: '#C4922A', fontWeight: 700, fontSize: '13px', margin: 0, letterSpacing: '0.05em' }}>
            DEMO WEBSITE CONCEPT FOR GZ PROJECTS
          </p>
          <p style={{ color: '#9ca3af', fontSize: '11px', margin: '3px 0 0', lineHeight: 1.5 }}>
            This demonstration shows how a modern lead-generation website could look once populated with real project photos, verified customer reviews, and finalized business information.
          </p>
        </div>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyButtons />
      </body>
    </html>
  )
}
