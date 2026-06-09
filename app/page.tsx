import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight, Phone, CheckCircle, Star, MapPin,
  ChefHat, Bath, Home, Layers, Hammer, Wrench,
  Shield, Award, Clock, Sparkles,
} from 'lucide-react'
import EstimateForm from '@/components/EstimateForm'
import CTASection from '@/components/CTASection'
import ScrollReveal from '@/components/ScrollReveal'
import AnimatedCounter from '@/components/AnimatedCounter'

export const metadata: Metadata = {
  title: 'GZ Projects | South Jersey Remodeling & Construction',
  description:
    "South Jersey's trusted remodeling contractor. Kitchen remodeling, bathroom renovations, home additions, and basement finishing in Blackwood, Gloucester Township, Cherry Hill, Deptford & beyond.",
}

/* ─── DATA ─────────────────────────────────────────────────────── */

const marqueeItems = [
  'Kitchen Remodeling', 'Bathroom Renovation', 'Home Additions',
  'Basement Finishing', 'Second-Story Additions', 'In-Law Suites',
  'Custom Tile Work', 'Whole Home Renovation', 'Garage Conversions',
  'South Jersey\'s Premier Contractor', 'Licensed & Insured',
]

const stats = [
  { value: 150, suffix: '+', label: 'Projects Completed', sub: 'across South Jersey' },
  { value: 8, suffix: '+', label: 'Years in Business', sub: 'serving Camden & Gloucester County' },
  { value: 100, suffix: '%', label: 'Client Satisfaction', sub: 'based on Google reviews' },
  { value: 5, suffix: '.0★', label: 'Google Rating', sub: 'from verified homeowners', prefix: '' },
]

const services = [
  {
    num: '01', icon: ChefHat,
    title: 'Kitchen Remodeling',
    description: 'Custom cabinets, premium countertops, kitchen islands, and full gut renovations that transform the heart of your home.',
    href: '/kitchen-remodeling',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80',
  },
  {
    num: '02', icon: Bath,
    title: 'Bathroom Remodeling',
    description: 'From hall bath refreshes to spa-worthy master retreats — custom tile, walk-in showers, and luxury finishes.',
    href: '/bathroom-remodeling',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80',
  },
  {
    num: '03', icon: Home,
    title: 'Home Additions',
    description: 'Room additions, second stories, garage conversions, and in-law suites — built to match and enhance your existing home.',
    href: '/home-additions',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=600&q=80',
  },
  {
    num: '04', icon: Layers,
    title: 'Basement Finishing',
    description: 'Transform your unfinished basement into stunning living space — home theaters, bars, home offices, and gyms.',
    href: '/#contact',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?auto=format&fit=crop&w=600&q=80',
  },
  {
    num: '05', icon: Hammer,
    title: 'Whole Home Renovations',
    description: 'Complete interior transformations from floor to ceiling. New hardwood, fresh layouts, and fully updated spaces.',
    href: '/#contact',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
  },
  {
    num: '06', icon: Wrench,
    title: 'Custom Remodeling',
    description: 'Mudrooms, laundry rooms, sunrooms, and unique custom builds. If you can imagine it, we can build it.',
    href: '/#contact',
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=600&q=80',
  },
]

const featuredProjects = [
  {
    title: 'Open Concept Kitchen',
    location: 'Blackwood, NJ',
    category: 'Kitchen',
    value: '$52,000',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=85',
    desc: 'Complete gut renovation — custom white shaker cabinets, quartz waterfall island, and all-new layout opening to the living room.',
    large: true,
  },
  {
    title: 'Spa Master Bathroom',
    location: 'Cherry Hill, NJ',
    category: 'Bathroom',
    value: '$38,000',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=85',
    desc: 'Freestanding tub, custom tile shower with frameless glass, and heated stone floors.',
    large: false,
  },
  {
    title: 'Two-Story Addition',
    location: 'Gloucester Township, NJ',
    category: 'Addition',
    value: '$145,000',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=600&q=85',
    desc: 'Master suite + family room addition with cathedral ceiling and gas fireplace.',
    large: false,
  },
]

const whyUs = [
  { icon: Shield, title: 'Licensed & Fully Insured', desc: 'NJ Home Improvement Contractor license and comprehensive liability coverage on every job.' },
  { icon: Award, title: 'Premium Craftsmanship', desc: 'We use A-grade materials, skilled tradespeople, and industry-best installation practices throughout.' },
  { icon: Clock, title: 'On Time, Every Time', desc: 'We set realistic timelines, communicate proactively, and deliver on the date we promised.' },
  { icon: Sparkles, title: 'Design-Forward Thinking', desc: "We don't just build — we help you design. Our team guides you from concept to material selection." },
  { icon: CheckCircle, title: 'Clean & Respectful Jobsite', desc: 'Daily cleanup, dust barriers, and total respect for your home and your family\'s routine.' },
]

const processSteps = [
  { num: '01', title: 'Free Consultation', desc: 'We visit your home, measure, discuss your vision, and review your budget together.' },
  { num: '02', title: 'Design & Proposal', desc: 'Written proposal with design concepts, material selections, pricing, and timeline.' },
  { num: '03', title: 'Expert Build', desc: 'Our licensed crew starts work. Daily clean-up, clear updates, minimal disruption.' },
  { num: '04', title: 'Final Walkthrough', desc: 'We inspect every detail together before we call the project complete.' },
]

const reviews = [
  {
    name: 'Michael R.',
    location: 'Blackwood, NJ',
    project: 'Kitchen Remodel',
    rating: 5,
    text: 'GZ Projects completely transformed our kitchen. The craftsmanship is outstanding and they stayed on budget and on schedule. We couldn\'t be happier with the result — it feels like a completely new home.',
  },
  {
    name: 'Sarah T.',
    location: 'Cherry Hill, NJ',
    project: 'Master Bathroom',
    rating: 5,
    text: 'From start to finish, the team was professional, clean, and communicated every step of the way. Our master bath looks like something from a magazine. Worth every penny.',
  },
  {
    name: 'James & Lisa K.',
    location: 'Washington Township, NJ',
    project: 'Home Addition',
    rating: 5,
    text: 'We added a full in-law suite and couldn\'t be more impressed. Quality work, fair pricing, and the project was completed ahead of schedule. GZ Projects exceeded every expectation.',
  },
]

const serviceAreas = [
  'Blackwood', 'Gloucester Township', 'Washington Township', 'Deptford',
  'Cherry Hill', 'Sicklerville', 'Sewell', 'Turnersville',
  'Williamstown', 'Berlin', 'Voorhees', 'Haddonfield',
]

/* ─── PAGE ──────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>

      {/* ═══════════════════════════════════════════════════════════
          HERO — Full viewport, serif display type, split overlay
      ══════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background photo */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85"
            alt="Luxury renovated South Jersey home"
            fill className="object-cover" priority unoptimized
          />
          {/* Directional overlay: very dark left, lighter right */}
          <div className="absolute inset-0 img-overlay-side" />
          {/* Extra vignette bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
        </div>

        {/* Gold top stripe */}
        <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-gold z-10" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 lg:pt-36">
          <div className="max-w-2xl xl:max-w-3xl">

            {/* Badge */}
            <div className="animate-hero-1">
              <span className="badge-gold">
                <span className="accent-dot" />
                South Jersey&rsquo;s Premier Contractor
              </span>
            </div>

            {/* Display headline — Playfair Display serif */}
            <h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[1.08] tracking-tight text-white mt-6 mb-6 animate-hero-2">
              Transform Your Home<br />
              With Quality{' '}
              <span className="text-gold-gradient italic">Craftsmanship</span>
            </h1>

            <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 animate-hero-3 max-w-xl">
              Kitchens, Bathrooms, Additions & Full Renovations Throughout{' '}
              <span className="text-white font-semibold">South Jersey</span>
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-hero-4">
              <Link
                href="/contact"
                className="btn-gold text-base font-bold px-9 py-4 shadow-gold-lg"
              >
                Get Free Estimate
                <ArrowRight size={18} />
              </Link>
              <a
                href="tel:+18561234567"
                className="btn-outline-white text-base font-bold px-9 py-4"
              >
                <Phone size={18} className="text-brand-accent" />
                (856) 123-4567
              </a>
            </div>

            {/* Trust row */}
            <div className="flex flex-wrap gap-x-8 gap-y-3 animate-hero-5">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-brand-accent text-brand-accent" />
                  ))}
                </div>
                <span className="text-gray-300 text-sm font-medium">5.0 Google</span>
              </div>
              {['Licensed & Insured', 'Free Estimates', '150+ Projects'].map((t) => (
                <div key={t} className="flex items-center gap-2 text-gray-300 text-sm">
                  <CheckCircle size={14} className="text-brand-accent" />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 opacity-50">
          <div className="w-px h-10 bg-gradient-to-b from-white/60 to-transparent animate-pulse" />
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════
          MARQUEE TICKER
      ══════════════════════════════════════════════════════════════ */}
      <div className="bg-brand-charcoal border-y border-white/6 py-4 overflow-hidden">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <div key={i} className="flex items-center gap-6 pr-6 flex-shrink-0">
              <span className="text-gray-300 text-sm font-medium whitespace-nowrap tracking-wide">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>


      {/* ═══════════════════════════════════════════════════════════
          STATS — Animated counters on dark background
      ══════════════════════════════════════════════════════════════ */}
      <section className="bg-brand-dark py-20 relative overflow-hidden">
        {/* Subtle background texture */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/8 rounded-2xl overflow-hidden">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 120} direction="up">
                <div className="bg-brand-dark px-8 py-10 text-center group hover:bg-brand-charcoal transition-colors duration-300">
                  <div className="font-display text-5xl lg:text-6xl font-bold text-brand-accent mb-3 tabular-nums leading-none">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      prefix={stat.prefix ?? ''}
                      duration={2000}
                    />
                  </div>
                  <div className="text-white font-semibold text-sm mb-1">{stat.label}</div>
                  <div className="text-gray-500 text-xs">{stat.sub}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════
          SERVICES — Numbered cards with staggered reveal
      ══════════════════════════════════════════════════════════════ */}
      <section id="services" className="section-pad bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <ScrollReveal direction="up">
            <div className="max-w-xl mb-16">
              <div className="section-label">What We Build</div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-dark leading-tight">
                Our Remodeling <span className="italic">Services</span>
              </h2>
              <div className="gold-divider mt-5" />
              <p className="section-subheading">
                From single-room refreshes to complete home transformations. We handle every
                phase with expert craftsmanship and dedicated project management.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const Icon = service.icon
              return (
                <ScrollReveal key={service.title} delay={i * 80} direction="up">
                  <Link
                    href={service.href}
                    className="group relative bg-white rounded-2xl overflow-hidden block shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-400"
                  >
                    {/* Number callout */}
                    <div className="absolute top-5 right-5 font-display text-6xl font-black text-gray-100 leading-none select-none z-0 group-hover:text-brand-accent/10 transition-colors duration-500">
                      {service.num}
                    </div>

                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill className="object-cover group-hover:scale-105 transition-transform duration-700"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 w-9 h-9 rounded-lg bg-brand-accent flex items-center justify-center shadow-lg">
                        <Icon size={18} className="text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 p-6">
                      <h3 className="font-bold text-brand-dark text-lg mb-2 group-hover:text-brand-accent transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-4">
                        {service.description}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-brand-accent text-sm font-semibold group-hover:gap-3 transition-all duration-300">
                        Learn More <ArrowRight size={14} />
                      </span>
                    </div>

                    {/* Gold bottom border on hover */}
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
                  </Link>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════
          FEATURED PROJECTS — Magazine-style layout
      ══════════════════════════════════════════════════════════════ */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
            <ScrollReveal direction="left">
              <div>
                <div className="section-label">Our Portfolio</div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-dark leading-tight">
                  Featured <span className="italic text-gold-gradient">Projects</span>
                </h2>
                <div className="gold-divider mt-5" />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-brand-accent font-semibold text-sm hover:gap-4 transition-all duration-300 group border border-brand-accent/20 hover:border-brand-accent px-5 py-2.5 rounded-full hover:bg-brand-accent/5"
              >
                View All Projects
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </ScrollReveal>
          </div>

          {/* Magazine grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-5 lg:h-[560px]">
            {featuredProjects.map((project, i) => (
              <ScrollReveal
                key={project.title}
                delay={i * 100}
                direction={i === 0 ? 'left' : 'right'}
                className={i === 0 ? 'lg:col-span-2 lg:row-span-2 h-72 lg:h-full' : 'h-64 lg:h-auto'}
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden group cursor-pointer shadow-premium hover:shadow-premium-hover transition-shadow duration-500">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    unoptimized
                  />
                  <div className="absolute inset-0 img-overlay-dark" />

                  {/* Category pill */}
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-accent bg-brand-dark/80 border border-brand-accent/30 backdrop-blur-sm px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
                    <h3 className={`font-display text-white font-bold leading-tight mb-1 ${i === 0 ? 'text-2xl lg:text-3xl' : 'text-xl'}`}>
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-gray-300 text-xs mb-2">
                      <MapPin size={12} /> {project.location}
                    </div>
                    {i === 0 && (
                      <p className="text-gray-400 text-sm leading-relaxed hidden sm:block mb-3 max-w-sm">
                        {project.desc}
                      </p>
                    )}
                    <div className="inline-flex items-center gap-1.5 text-brand-accent text-xs font-bold bg-brand-accent/10 border border-brand-accent/20 px-3 py-1 rounded-full">
                      Project Value: {project.value}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════
          WHY GZ PROJECTS — Split layout
      ══════════════════════════════════════════════════════════════ */}
      <section className="section-pad bg-brand-light overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left: Photo */}
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="relative h-[520px] rounded-2xl overflow-hidden shadow-dark-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1607400201515-c2c41c08a2bd?auto=format&fit=crop&w=800&q=85"
                    alt="GZ Projects craftsmanship in progress"
                    fill className="object-cover" unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 to-transparent" />
                </div>
                {/* Floating stat card */}
                <div className="absolute -bottom-6 -right-4 lg:-right-10 bg-brand-dark text-white rounded-2xl p-5 shadow-dark-lg border border-white/8">
                  <div className="font-display text-4xl font-bold text-brand-accent">150+</div>
                  <div className="text-white font-semibold text-sm mt-0.5">Projects Completed</div>
                  <div className="text-gray-500 text-xs">across South Jersey</div>
                </div>
                {/* Gold accent frame */}
                <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-brand-accent rounded-tl-2xl opacity-60" />
              </div>
            </ScrollReveal>

            {/* Right: Differentiators */}
            <div>
              <ScrollReveal direction="right">
                <div className="section-label">Why Choose Us</div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-dark leading-tight mb-3">
                  Built on Trust.<br />
                  <span className="italic text-gold-gradient">Delivered with Care.</span>
                </h2>
                <div className="gold-divider mb-8" />
              </ScrollReveal>

              <div className="space-y-6">
                {whyUs.map((item, i) => {
                  const Icon = item.icon
                  return (
                    <ScrollReveal key={item.title} delay={i * 100} direction="right">
                      <div className="flex gap-5 group">
                        <div className="flex-shrink-0">
                          <div className="w-11 h-11 rounded-xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center group-hover:bg-brand-accent group-hover:border-brand-accent transition-all duration-300">
                            <Icon size={20} className="text-brand-accent group-hover:text-white transition-colors duration-300" />
                          </div>
                        </div>
                        <div>
                          <h3 className="font-bold text-brand-dark mb-1 group-hover:text-brand-accent transition-colors duration-300">
                            {item.title}
                          </h3>
                          <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </ScrollReveal>
                  )
                })}
              </div>

              <ScrollReveal delay={500} direction="right">
                <div className="mt-10">
                  <Link
                    href="/contact"
                    className="btn-gold inline-flex font-bold text-sm"
                  >
                    Start Your Project <ArrowRight size={16} />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════
          PROCESS — 4-step horizontal timeline
      ══════════════════════════════════════════════════════════════ */}
      <section className="section-pad bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, #C4922A 0, #C4922A 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center mb-16">
              <div className="section-label justify-center">How It Works</div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight">
                Our Process, <span className="italic text-gold-gradient">Simplified</span>
              </h2>
              <div className="gold-divider gold-divider-center mt-5" />
              <p className="text-gray-400 mt-5 max-w-xl mx-auto">
                From first call to final reveal — a clear, transparent process designed around you.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {processSteps.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 120} direction="up">
                <div className="relative group">
                  {/* Connector line (desktop only) */}
                  {i < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full z-0" style={{ width: 'calc(100% - 4rem)' }}>
                      <div className="h-px bg-gradient-to-r from-brand-accent to-brand-accent/10 ml-8" />
                    </div>
                  )}

                  <div className="relative z-10 bg-white/4 border border-white/8 rounded-2xl p-7 hover:bg-white/8 hover:border-brand-accent/30 transition-all duration-400">
                    {/* Step number circle */}
                    <div className="w-14 h-14 rounded-xl bg-brand-accent/10 border border-brand-accent/30 flex items-center justify-center mb-5 group-hover:bg-brand-accent group-hover:border-brand-accent transition-all duration-400">
                      <span className="font-display font-bold text-brand-accent text-lg group-hover:text-white transition-colors duration-400">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════
          REVIEWS — Premium testimonial cards
      ══════════════════════════════════════════════════════════════ */}
      <section className="section-pad bg-white relative overflow-hidden">
        {/* Decorative background accent */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-accent/4 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-brand-accent/3 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center mb-14">
              <div className="section-label justify-center">Client Reviews</div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-dark leading-tight">
                What South Jersey <span className="italic text-gold-gradient">Homeowners</span> Say
              </h2>
              <div className="gold-divider gold-divider-center mt-5" />
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={22} className="fill-brand-accent text-brand-accent" />
                  ))}
                </div>
                <div>
                  <span className="font-display font-bold text-2xl text-brand-dark">5.0</span>
                  <span className="text-gray-400 text-sm ml-2">average · Google Reviews</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {reviews.map((review, i) => (
              <ScrollReveal key={review.name} delay={i * 100} direction="up">
                <div className="relative bg-white rounded-2xl p-8 border border-gray-100 group hover:border-brand-accent/20 hover:shadow-premium-hover transition-all duration-400"
                  style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.08)' }}>

                  {/* Large decorative quote */}
                  <div className="absolute top-5 right-6 font-display text-8xl font-black text-gray-50 leading-none select-none group-hover:text-brand-accent/5 transition-colors duration-500">
                    &rdquo;
                  </div>

                  <div className="relative z-10">
                    <div className="flex gap-0.5 mb-5">
                      {[...Array(review.rating)].map((_, j) => (
                        <Star key={j} size={15} className="fill-brand-accent text-brand-accent" />
                      ))}
                    </div>

                    <p className="text-gray-600 leading-relaxed text-[15px] mb-7">
                      &ldquo;{review.text}&rdquo;
                    </p>

                    <div className="flex items-center justify-between border-t border-gray-100 pt-5">
                      <div>
                        <div className="font-bold text-brand-dark">{review.name}</div>
                        <div className="text-gray-400 text-xs flex items-center gap-1 mt-0.5">
                          <MapPin size={11} /> {review.location}
                        </div>
                      </div>
                      <span className="text-xs text-brand-accent font-semibold bg-brand-accent/8 border border-brand-accent/15 px-3 py-1 rounded-full">
                        {review.project}
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={300} direction="up">
            <div className="text-center mt-10">
              <a href="#" className="inline-flex items-center gap-2 text-gray-400 hover:text-brand-accent text-sm transition-colors group">
                Read all Google Reviews
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════
          SERVICE AREA
      ══════════════════════════════════════════════════════════════ */}
      <section className="section-pad bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div>
                <div className="section-label">Where We Work</div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-dark leading-tight mb-5">
                  Proudly Serving<br />
                  <span className="italic text-gold-gradient">South Jersey</span>
                </h2>
                <div className="gold-divider mb-7" />
                <p className="text-gray-600 leading-relaxed mb-8 max-w-md">
                  GZ Projects serves homeowners throughout Camden and Gloucester County,
                  New Jersey. If you&apos;re nearby and don&apos;t see your town, reach out — we likely cover it.
                </p>
                <div className="grid grid-cols-2 gap-y-3 gap-x-6 mb-8">
                  {serviceAreas.map((area) => (
                    <div key={area} className="flex items-center gap-2.5 group">
                      <span className="w-5 h-5 rounded-full bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-accent transition-colors duration-300">
                        <CheckCircle size={11} className="text-brand-accent group-hover:text-white transition-colors duration-300" />
                      </span>
                      <span className="text-gray-600 text-sm">{area}</span>
                    </div>
                  ))}
                </div>
                <Link href="/contact" className="btn-gold inline-flex font-bold text-sm">
                  Check If We Serve You <ArrowRight size={16} />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="relative">
                <div className="bg-white rounded-2xl overflow-hidden h-80 lg:h-[440px] flex items-center justify-center border border-gray-100 relative shadow-premium">
                  <Image
                    src="https://images.unsplash.com/photo-1569336415962-a4bd9f69c07b?auto=format&fit=crop&w=800&q=80"
                    alt="South Jersey service area"
                    fill className="object-cover opacity-30" unoptimized
                  />
                  <div className="relative z-10 text-center">
                    <div className="w-16 h-16 rounded-full bg-brand-accent flex items-center justify-center mx-auto mb-4 shadow-gold animate-float">
                      <MapPin size={28} className="text-white" />
                    </div>
                    <p className="font-display font-bold text-brand-dark text-2xl">South Jersey</p>
                    <p className="text-gray-500 text-sm mt-1">Camden & Gloucester County</p>
                  </div>
                </div>
                {/* Decorative corner */}
                <div className="absolute -bottom-4 -right-4 w-20 h-20 border-r-2 border-b-2 border-brand-accent rounded-br-2xl opacity-40" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════
          LEAD FORM — Dark split layout
      ══════════════════════════════════════════════════════════════ */}
      <section id="contact" className="section-pad bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

            {/* Left: Info — 2/5 */}
            <ScrollReveal direction="left" className="lg:col-span-2">
              <div className="text-white lg:sticky lg:top-36">
                <div className="section-label">Get Started Today</div>
                <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-5">
                  Let&apos;s Build<br />
                  <span className="italic text-gold-gradient">Something Great</span>
                </h2>
                <div className="gold-divider mb-7" />
                <p className="text-gray-400 leading-relaxed mb-8">
                  Fill out the form and our team will reach out within 24 hours to discuss
                  your project and schedule a free in-home consultation.
                </p>

                <div className="space-y-4 mb-10">
                  {[
                    'Free in-home estimate — no obligation',
                    'Detailed written proposal & timeline',
                    'Licensed & insured crew on every job',
                    'Transparent pricing, zero hidden fees',
                    'Dedicated project manager assigned',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 group">
                      <div className="w-6 h-6 rounded-full bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-accent transition-all duration-300">
                        <CheckCircle size={13} className="text-brand-accent group-hover:text-white transition-colors duration-300" />
                      </div>
                      <span className="text-gray-300 text-sm">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="p-5 bg-white/5 border border-white/10 rounded-xl">
                  <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">Prefer to call?</p>
                  <a href="tel:+18561234567" className="flex items-center gap-3 text-white group">
                    <div className="w-10 h-10 rounded-xl bg-brand-accent/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-accent transition-all duration-300">
                      <Phone size={18} className="text-brand-accent group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <div className="font-bold text-lg text-brand-accent">(856) 123-4567</div>
                      <div className="text-xs text-gray-500">Mon–Fri 7am–6pm · Sat 8am–4pm</div>
                    </div>
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Form — 3/5 */}
            <ScrollReveal direction="right" className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-dark-lg">
                <EstimateForm title="" subtitle="" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════════════════════════ */}
      <CTASection
        heading="Ready To Start Your Project?"
        subtext="Join dozens of South Jersey homeowners who chose GZ Projects to transform their homes. Free estimates — no pressure."
      />

      {/* Mobile bottom spacer for sticky bar */}
      <div className="h-16 lg:hidden" />
    </>
  )
}
