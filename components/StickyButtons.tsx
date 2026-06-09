'use client'

import Link from 'next/link'
import { Phone, FileText } from 'lucide-react'

export default function StickyButtons() {
  return (
    <>
      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-brand-dark border-t border-white/10 flex">
        <a
          href="tel:+18561234567"
          className="flex-1 flex items-center justify-center gap-2 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition-colors border-r border-white/10"
        >
          <Phone size={18} className="text-brand-accent" />
          Call Now
        </a>
        <Link
          href="/contact"
          className="flex-1 flex items-center justify-center gap-2 py-4 bg-brand-accent hover:bg-brand-accent-dark text-white font-semibold text-sm transition-colors"
        >
          <FileText size={18} />
          Free Estimate
        </Link>
      </div>

      {/* Desktop Floating CTA — right side */}
      <div className="fixed right-6 bottom-8 z-40 hidden lg:flex flex-col gap-3">
        <a
          href="tel:+18561234567"
          className="flex items-center gap-2 bg-brand-dark hover:bg-brand-charcoal text-white font-semibold px-5 py-3 rounded-full shadow-2xl shadow-black/40 border border-white/10 transition-all hover:scale-105 text-sm group"
        >
          <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center flex-shrink-0">
            <Phone size={15} />
          </div>
          <span>(856) 123-4567</span>
        </a>
        <Link
          href="/contact"
          className="flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-dark text-white font-semibold px-5 py-3 rounded-full shadow-2xl shadow-brand-accent/30 transition-all hover:scale-105 text-sm"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <FileText size={15} />
          </div>
          <span>Free Estimate</span>
        </Link>
      </div>
    </>
  )
}
