import Link from 'next/link'
import Image from 'next/image'
import { Phone, ArrowRight } from 'lucide-react'

interface CTASectionProps {
  heading?: string
  subtext?: string
  bgImage?: string
}

export default function CTASection({
  heading = 'Ready To Start Your Project?',
  subtext = "Get your free estimate today. No pressure, no obligation — just an honest conversation about your home.",
  bgImage = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Background photo */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bgImage}
          alt="GZ Projects premium remodeling"
          fill className="object-cover" unoptimized
        />
        <div className="absolute inset-0 bg-brand-dark/92" />
        {/* Gold diagonal accent */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'repeating-linear-gradient(-45deg, #C4922A 0, #C4922A 1px, transparent 0, transparent 40px)',
          }}
        />
      </div>

      {/* Gold top bar */}
      <div className="relative z-10">
        <div className="h-1 bg-gradient-to-r from-brand-accent-dark via-brand-accent-light to-brand-accent" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">

          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/25 rounded-full px-5 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse-slow" />
            <span className="text-brand-accent text-sm font-semibold tracking-wide">Free Estimates — No Obligation</span>
          </div>

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {heading}
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            {subtext}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <Link
              href="/contact"
              className="btn-gold font-bold text-base px-10 py-5 shadow-gold-lg"
            >
              Get My Free Estimate
              <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+18561234567"
              className="btn-outline-white font-bold text-base px-10 py-5"
            >
              <Phone size={18} className="text-brand-accent" />
              (856) 123-4567
            </a>
          </div>

          {/* Trust row */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {[
              'Licensed & Insured in NJ',
              'No Obligation',
              'Reply Within 24 Hours',
              'South Jersey Local',
              'Free Estimates Available',
            ].map((item) => (
              <span key={item} className="flex items-center gap-2 text-sm text-gray-500">
                <span className="text-brand-accent font-bold">✓</span>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Gold bottom bar */}
        <div className="h-1 bg-gradient-to-r from-brand-accent via-brand-accent-light to-brand-accent-dark" />
      </div>
    </section>
  )
}
