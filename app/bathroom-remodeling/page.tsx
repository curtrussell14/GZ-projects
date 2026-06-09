import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, ArrowRight, Bath } from 'lucide-react'
import EstimateForm from '@/components/EstimateForm'
import CTASection from '@/components/CTASection'
import FAQSection from '@/components/FAQSection'

export const metadata: Metadata = {
  title: 'Bathroom Remodeling South Jersey | GZ Projects',
  description:
    'Expert bathroom remodeling in South Jersey. Custom tile showers, vanities, soaking tubs, and full bathroom renovations in Cherry Hill, Blackwood, Gloucester Township & surrounding areas. Free estimate.',
}

const services = [
  'Custom tile shower design & installation',
  'Walk-in & roll-in shower conversions',
  'Freestanding & soaking tubs',
  'Custom vanity & cabinet installation',
  'Heated floor installation',
  'Frameless glass shower enclosures',
  'Double vanity upgrades',
  'Toilet & fixture replacement',
  'Exhaust fan & lighting upgrades',
  'Full bathroom additions',
]

const processSteps = [
  {
    step: '01',
    title: 'Free Consultation',
    desc: 'We assess your existing bathroom, discuss your style goals, and review the full scope of work together.',
  },
  {
    step: '02',
    title: 'Design & Materials',
    desc: 'We present design options, tile selections, fixture recommendations, and a detailed proposal.',
  },
  {
    step: '03',
    title: 'Demo & Rough Work',
    desc: 'Existing tile, fixtures, and layouts are removed. Plumbing, electrical, and waterproofing are completed.',
  },
  {
    step: '04',
    title: 'Tile & Finishes',
    desc: 'Our tile setters install your chosen tile patterns, niches, and shower benches with precision.',
  },
  {
    step: '05',
    title: 'Final Install & Reveal',
    desc: 'Vanities, fixtures, glass, and accessories are installed. You do the final walkthrough with your PM.',
  },
]

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=700&q=80',
    alt: 'Luxury master bathroom renovation',
    label: 'Spa Master Bath – Cherry Hill, NJ',
  },
  {
    src: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=700&q=80',
    alt: 'Modern walk-in shower',
    label: 'Walk-In Shower – Blackwood, NJ',
  },
  {
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80',
    alt: 'Custom double vanity bathroom',
    label: 'Double Vanity – Washington Township, NJ',
  },
  {
    src: 'https://images.unsplash.com/photo-1620626011761-996317702782?auto=format&fit=crop&w=700&q=80',
    alt: 'Freestanding tub bathroom',
    label: 'Freestanding Tub – Gloucester Township, NJ',
  },
  {
    src: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=700&q=80',
    alt: 'Small bathroom remodel',
    label: 'Hall Bathroom – Deptford, NJ',
  },
  {
    src: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=700&q=80',
    alt: 'Frameless glass shower',
    label: 'Frameless Glass – Sicklerville, NJ',
  },
]

const faqs = [
  {
    question: 'How long does a bathroom remodel take?',
    answer:
      'A standard hall or master bathroom remodel typically takes 2–4 weeks. Larger projects with structural changes, custom tile work, or added plumbing can take 4–8 weeks. We\'ll give you a precise timeline in your written proposal.',
  },
  {
    question: 'What does a bathroom remodel cost in South Jersey?',
    answer:
      'Bathroom remodels range from $8,000 for a basic refresh to $35,000+ for a high-end master bath with custom tile, heated floors, and frameless glass. We provide detailed, transparent quotes so you know exactly what you\'re paying for.',
  },
  {
    question: 'Can you convert a tub to a walk-in shower?',
    answer:
      'Absolutely. Tub-to-shower conversions are one of our most popular projects. We handle all the waterproofing, plumbing reconfiguration, and custom tile work to create a beautiful walk-in shower in the same footprint.',
  },
  {
    question: 'Do you use waterproofing membranes in tile showers?',
    answer:
      'Yes — always. We use industry-leading waterproofing systems (including Schluter KERDI and RedGard) on every tile shower we build. Proper waterproofing is non-negotiable and prevents the mold and water damage that plagues improperly built showers.',
  },
  {
    question: 'Can you add a bathroom to my home?',
    answer:
      'Yes! We build full bathroom additions, including powder rooms and full baths, as part of our home addition services. Contact us and we\'ll assess the feasibility and cost for your specific home layout.',
  },
  {
    question: 'Will I be without a bathroom during the remodel?',
    answer:
      'We plan strategically to minimize disruption. In homes with multiple bathrooms, you\'ll always have access to at least one. For single-bathroom homes, we work efficiently to minimize downtime and discuss scheduling options.',
  },
]

export default function BathroomRemodeling() {
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative pt-32 overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1920&q=80"
            alt="Luxury bathroom remodel South Jersey"
            fill
            className="object-cover opacity-30"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 to-brand-dark" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/30 rounded-full px-4 py-1.5 mb-6">
            <Bath size={16} className="text-brand-accent" />
            <span className="text-brand-accent text-sm font-semibold">Bathroom Remodeling</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-5 leading-tight">
            Bathroom Remodeling{' '}
            <span className="text-brand-accent">Designed for South Jersey Homes</span>
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto mb-10">
            From hall bath refreshes to spa-worthy master retreats — we turn ordinary bathrooms
            into spaces you love.
          </p>
          <Link
            href="#estimate"
            className="inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-dark text-white font-bold px-10 py-5 rounded-xl text-lg transition-all hover:scale-105"
          >
            Get Free Bathroom Estimate <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* ───────── SERVICES ───────── */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl order-last lg:order-first">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
                alt="Custom bathroom renovation"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div>
              <p className="text-brand-accent font-semibold uppercase tracking-widest text-sm mb-3">
                What We Offer
              </p>
              <h2 className="section-heading mb-5">
                Complete Bathroom Renovation Services
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether you want a simple vanity swap or a complete tear-down and rebuild, GZ Projects
                delivers bathroom remodeling that combines luxury finishes with lasting durability.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((s) => (
                  <div key={s} className="flex items-center gap-3">
                    <CheckCircle size={17} className="text-brand-accent flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── GALLERY ───────── */}
      <section className="section-pad bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-brand-accent font-semibold uppercase tracking-widest text-sm mb-3">Our Work</p>
            <h2 className="section-heading">Bathroom Project Gallery</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryImages.map((img) => (
              <div key={img.label} className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-64">
                  <Image src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white text-sm font-medium">{img.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PROCESS ───────── */}
      <section className="section-pad bg-brand-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-brand-accent font-semibold uppercase tracking-widest text-sm mb-3">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Our Bathroom Remodeling Process</h2>
          </div>
          <div className="space-y-10 relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-brand-accent/20 hidden md:block" />
            {processSteps.map((step, i) => (
              <div key={i} className="flex gap-8 md:gap-12 items-start relative">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-accent flex items-center justify-center font-black text-white text-sm relative z-10">
                  {step.step}
                </div>
                <div className="flex-1 pb-2">
                  <h3 className="text-white font-bold text-xl mb-2">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FORM ───────── */}
      <section id="estimate" className="section-pad bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <EstimateForm
            title="Get Your Free Bathroom Estimate"
            subtitle="Tell us about your project and we'll reach out within 24 hours to schedule your in-home consultation."
          />
        </div>
      </section>

      <FAQSection faqs={faqs} title="Bathroom Remodeling FAQs" />

      <CTASection
        heading="Ready for Your Dream Bathroom?"
        subtext="Free estimates, transparent pricing, and expert craftsmanship across South Jersey."
      />

      <div className="h-16 lg:hidden" />
    </>
  )
}
