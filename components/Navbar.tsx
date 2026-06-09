'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown, Phone, Star } from 'lucide-react'

const services = [
  { name: 'Kitchen Remodeling', href: '/kitchen-remodeling', desc: 'Custom cabinets, countertops & full gut renovations' },
  { name: 'Bathroom Remodeling', href: '/bathroom-remodeling', desc: 'Tile showers, vanities & spa-style transformations' },
  { name: 'Home Additions', href: '/home-additions', desc: 'Room additions, second stories & in-law suites' },
  { name: 'Basement Finishing', href: '/#services', desc: 'Home theaters, bars, gyms & living spaces' },
  { name: 'Whole Home Renovations', href: '/#services', desc: 'Complete interior transformations' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* ── Announcement Bar ── */}
      <div className="bg-brand-accent text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-9 text-xs font-medium">
            <div className="hidden sm:flex items-center gap-1.5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} className="fill-white text-white" />
                ))}
              </div>
              <span className="opacity-90">Rated 5.0 on Google · Licensed & Insured in NJ</span>
            </div>
            <div className="flex items-center gap-4 mx-auto sm:mx-0">
              <span className="sm:hidden opacity-90 text-xs">Licensed &amp; Insured · South Jersey</span>
              <a
                href="tel:+18561234567"
                className="flex items-center gap-1.5 font-bold hover:text-white/80 transition-colors"
              >
                <Phone size={11} />
                (856) 123-4567
              </a>
              <span className="hidden sm:inline opacity-70">|</span>
              <span className="hidden sm:inline opacity-90">Free Estimates Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Nav ── */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-brand-dark/98 backdrop-blur-md shadow-2xl shadow-black/60'
            : 'bg-brand-dark'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
              <div className="relative">
                <div className="w-11 h-11 bg-brand-accent rounded-lg flex items-center justify-center shadow-gold">
                  <span className="text-white font-black text-lg leading-none tracking-tight">GZ</span>
                </div>
                {/* Animated corner accent */}
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-brand-accent-light rounded-sm opacity-60" />
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-tight">
                  GZ <span className="text-brand-accent">Projects</span>
                </div>
                <div className="text-gray-500 text-[10px] tracking-[0.18em] uppercase">
                  Remodeling & Construction
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-7">
              <Link href="/" className="text-gray-400 hover:text-white font-medium transition-colors text-[13px] uppercase tracking-wider relative group">
                Home
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-brand-accent group-hover:w-full transition-all duration-300" />
              </Link>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button className="flex items-center gap-1.5 text-gray-400 hover:text-white font-medium transition-colors text-[13px] uppercase tracking-wider relative group">
                  Services
                  <ChevronDown size={14} className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180 text-brand-accent' : ''}`} />
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-brand-accent group-hover:w-full transition-all duration-300" />
                </button>

                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 bg-brand-dark border border-white/8 rounded-2xl shadow-dark-lg overflow-hidden transition-all duration-300 origin-top ${
                    servicesOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                  }`}
                >
                  <div className="p-2">
                    {services.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className="block px-4 py-3 rounded-xl hover:bg-white/5 transition-colors group/item"
                      >
                        <div className="text-white font-medium text-sm group-hover/item:text-brand-accent transition-colors">
                          {s.name}
                        </div>
                        <div className="text-gray-500 text-xs mt-0.5">{s.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link href="/projects" className="text-gray-400 hover:text-white font-medium transition-colors text-[13px] uppercase tracking-wider relative group">
                Projects
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-brand-accent group-hover:w-full transition-all duration-300" />
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-white font-medium transition-colors text-[13px] uppercase tracking-wider relative group">
                Contact
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-brand-accent group-hover:w-full transition-all duration-300" />
              </Link>
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                href="/contact"
                className="bg-brand-accent hover:bg-brand-accent-dark text-white font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 text-sm whitespace-nowrap hover:shadow-gold hover:-translate-y-px"
              >
                Free Estimate
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-white p-2 hover:text-brand-accent transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-screen' : 'max-h-0'
          }`}
        >
          <div className="border-t border-white/8 px-4 py-5 space-y-1">
            <Link href="/" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-white px-4 py-3 rounded-xl hover:bg-white/5 font-medium transition-colors text-sm">Home</Link>

            <div className="px-4 pt-3 pb-1">
              <span className="text-gray-600 text-[10px] uppercase tracking-widest font-bold">Services</span>
            </div>
            {services.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                onClick={() => setIsOpen(false)}
                className="block text-gray-400 hover:text-white px-6 py-2.5 rounded-xl hover:bg-white/5 text-sm transition-colors"
              >
                {s.name}
              </Link>
            ))}

            <Link href="/projects" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-white px-4 py-3 rounded-xl hover:bg-white/5 font-medium transition-colors text-sm">Projects</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-white px-4 py-3 rounded-xl hover:bg-white/5 font-medium transition-colors text-sm">Contact</Link>

            <div className="pt-4 space-y-3 border-t border-white/8 mt-4">
              <a href="tel:+18561234567" className="flex items-center justify-center gap-2 bg-white/8 text-white font-semibold py-3.5 rounded-xl text-sm hover:bg-white/12 transition-colors">
                <Phone size={16} className="text-brand-accent" /> (856) 123-4567
              </a>
              <Link href="/contact" onClick={() => setIsOpen(false)} className="flex items-center justify-center bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-3.5 rounded-xl text-sm transition-colors">
                Get Free Estimate
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
