'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import CTASection from '@/components/CTASection'

const categories = ['All', 'Kitchens', 'Bathrooms', 'Additions', 'Renovations']

const projects = [
  {
    id: 1,
    title: 'Open Concept Kitchen Transformation',
    category: 'Kitchens',
    location: 'Blackwood, NJ',
    budget: '$45,000',
    duration: '6 weeks',
    beforeImg: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=700&q=80',
    afterImg: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=700&q=80',
    description: 'Complete gut renovation opening the kitchen to the living room. New custom cabinets, quartz countertops, island, and all-new appliances.',
    tags: ['Custom Cabinets', 'Quartz', 'Island', 'Open Concept'],
  },
  {
    id: 2,
    title: 'Spa Master Bathroom Retreat',
    category: 'Bathrooms',
    location: 'Cherry Hill, NJ',
    budget: '$32,000',
    duration: '4 weeks',
    beforeImg: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=700&q=80',
    afterImg: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80',
    description: 'Outdated master bath transformed into a luxurious spa retreat with custom tile shower, freestanding tub, and heated floors.',
    tags: ['Custom Tile', 'Freestanding Tub', 'Heated Floors', 'Frameless Glass'],
  },
  {
    id: 3,
    title: 'Family Room Addition',
    category: 'Additions',
    location: 'Gloucester Township, NJ',
    budget: '$120,000',
    duration: '4 months',
    beforeImg: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=700&q=80',
    afterImg: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=700&q=80',
    description: 'Expanded the first floor with a 500 sq ft family room addition, including cathedral ceiling, gas fireplace, and custom built-ins.',
    tags: ['Room Addition', 'Cathedral Ceiling', 'Fireplace', 'Built-Ins'],
  },
  {
    id: 4,
    title: 'Full Home Interior Renovation',
    category: 'Renovations',
    location: 'Washington Township, NJ',
    budget: '$85,000',
    duration: '10 weeks',
    beforeImg: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=700&q=80',
    afterImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
    description: 'Complete first-floor renovation including new hardwood floors, open staircase, kitchen refresh, and full repaint throughout.',
    tags: ['Hardwood Floors', 'Open Staircase', 'Full Repaint', 'Kitchen Refresh'],
  },
  {
    id: 5,
    title: 'Guest Bathroom Modernization',
    category: 'Bathrooms',
    location: 'Deptford, NJ',
    budget: '$14,000',
    duration: '2 weeks',
    beforeImg: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=700&q=80',
    afterImg: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=700&q=80',
    description: 'Dated guest bath refreshed with new large-format tile, floating vanity, frameless mirror, and modern fixtures.',
    tags: ['Large Format Tile', 'Floating Vanity', 'Modern Fixtures'],
  },
  {
    id: 6,
    title: 'Dark & Dramatic Kitchen',
    category: 'Kitchens',
    location: 'Sicklerville, NJ',
    budget: '$58,000',
    duration: '7 weeks',
    beforeImg: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=700&q=80',
    afterImg: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=700&q=80',
    description: 'Bold two-tone kitchen with charcoal lower cabinets, white uppers, waterfall quartz island, and gold hardware throughout.',
    tags: ['Two-Tone', 'Waterfall Island', 'Gold Hardware', 'Induction Range'],
  },
  {
    id: 7,
    title: 'In-Law Suite Addition',
    category: 'Additions',
    location: 'Voorhees, NJ',
    budget: '$95,000',
    duration: '5 months',
    beforeImg: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=700&q=80',
    afterImg: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?auto=format&fit=crop&w=700&q=80',
    description: 'Complete in-law suite with private entrance, kitchenette, full bathroom, bedroom, and living area for multi-generational living.',
    tags: ['Private Entrance', 'Kitchenette', 'Full Bath', 'In-Law Suite'],
  },
  {
    id: 8,
    title: 'Basement Entertainment Space',
    category: 'Renovations',
    location: 'Haddonfield, NJ',
    budget: '$42,000',
    duration: '6 weeks',
    beforeImg: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=700&q=80',
    afterImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
    description: 'Unfinished basement transformed into a full entertainment space with wet bar, home theater area, and half bath.',
    tags: ['Wet Bar', 'Home Theater', 'Half Bath', 'LVP Flooring'],
  },
  {
    id: 9,
    title: 'Hall Bathroom Complete Redo',
    category: 'Bathrooms',
    location: 'Turnersville, NJ',
    budget: '$11,500',
    duration: '2 weeks',
    beforeImg: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=700&q=80',
    afterImg: 'https://images.unsplash.com/photo-1620626011761-996317702782?auto=format&fit=crop&w=700&q=80',
    description: 'Tired hall bath given a full renovation with subway tile shower surround, new vanity, and updated lighting.',
    tags: ['Subway Tile', 'New Vanity', 'Updated Lighting'],
  },
]

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative pt-32 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <p className="text-brand-accent font-semibold uppercase tracking-widest text-sm mb-4">Our Portfolio</p>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-5">
            Projects We&apos;re{' '}
            <span className="text-brand-accent">Proud Of</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Browse our completed remodeling projects across South Jersey. Real homes, real
            transformations.
          </p>
        </div>
      </section>

      {/* ───────── FILTER + GRID ───────── */}
      <section className="section-pad bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${
                  activeCategory === cat
                    ? 'bg-brand-accent text-white shadow-lg shadow-brand-accent/30'
                    : 'bg-white text-gray-600 hover:text-brand-dark border border-gray-200 hover:border-brand-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group"
              >
                {/* Before / After */}
                <div className="relative h-60 overflow-hidden">
                  {/* After image (default visible) */}
                  <Image
                    src={project.afterImg}
                    alt={`${project.title} - After`}
                    fill
                    className="object-cover group-hover:opacity-0 transition-opacity duration-500"
                    unoptimized
                  />
                  {/* Before image (visible on hover) */}
                  <Image
                    src={project.beforeImg}
                    alt={`${project.title} - Before`}
                    fill
                    className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    unoptimized
                  />

                  {/* Labels */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 bg-brand-dark/80 text-white text-xs font-semibold rounded-full backdrop-blur-sm">
                      After ↔ Hover to see Before
                    </span>
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-3 right-3 z-10">
                    <span className="px-3 py-1 bg-brand-accent text-white text-xs font-bold rounded-full">
                      {project.category.slice(0, -1)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-bold text-brand-dark text-lg mb-1 group-hover:text-brand-accent transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-1 text-gray-400 text-sm mb-3">
                    <MapPin size={13} />
                    {project.location}
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex justify-between text-xs text-gray-400 pt-4 border-t border-gray-100">
                    <span>Investment: <span className="font-semibold text-gray-600">{project.budget}</span></span>
                    <span>Duration: <span className="font-semibold text-gray-600">{project.duration}</span></span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No projects in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="section-pad bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="section-heading mb-4">Your Project Could Be Next</h2>
          <p className="text-gray-600 mb-8">
            Ready to transform your home? Get a free, no-obligation estimate and let&apos;s talk
            about what&apos;s possible.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-dark text-white font-bold px-10 py-5 rounded-xl text-lg transition-all hover:scale-105"
          >
            Start My Project <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <CTASection />
      <div className="h-16 lg:hidden" />
    </>
  )
}
