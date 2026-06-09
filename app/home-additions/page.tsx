import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, ArrowRight, Home } from 'lucide-react'
import EstimateForm from '@/components/EstimateForm'
import CTASection from '@/components/CTASection'
import FAQSection from '@/components/FAQSection'

export const metadata: Metadata = {
  title: 'Home Additions South Jersey | GZ Projects',
  description:
    'Room additions, second-story additions, garage conversions & in-law suites in South Jersey. Expert home addition construction in Camden & Gloucester County, NJ. Free estimates.',
}

const additionTypes = [
  {
    title: 'Room Additions',
    desc: 'Add a master suite, family room, home office, or any room your family needs. We match existing architecture perfectly.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=700&q=80',
    features: ['Foundation to roof construction', 'Matches existing exterior', 'Full mechanical systems', 'Custom interior finishes'],
  },
  {
    title: 'Second-Story Additions',
    desc: 'Double your living space without losing yard space. Second-story additions are the most cost-effective way to add square footage.',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=700&q=80',
    features: ['Structural engineering included', 'Full staircase design', 'Bedroom & bath additions', 'Seamless roof integration'],
  },
  {
    title: 'Garage Conversions',
    desc: 'Transform your underutilized garage into a stunning living space — office, gym, studio, or guest suite.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=700&q=80',
    features: ['Insulation & HVAC', 'Custom flooring & walls', 'Electrical & lighting', 'Permit-ready plans'],
  },
  {
    title: 'In-Law Suites',
    desc: 'Create comfortable, private living space for family with a fully independent in-law suite or accessory dwelling unit.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?auto=format&fit=crop&w=700&q=80',
    features: ['Private entrance options', 'Full kitchen & bath', 'Independent utilities', 'ADA-accessible design'],
  },
]

const processSteps = [
  {
    step: '01',
    title: 'Site Visit & Feasibility',
    desc: 'We visit your home to evaluate the space, discuss your vision, and confirm structural feasibility.',
  },
  {
    step: '02',
    title: 'Design & Engineering',
    desc: 'We work with architects and structural engineers to create code-compliant plans for your municipality.',
  },
  {
    step: '03',
    title: 'Permitting',
    desc: 'We handle all permit applications, municipality submissions, and inspection scheduling on your behalf.',
  },
  {
    step: '04',
    title: 'Foundation & Framing',
    desc: 'Ground is broken, foundation poured, and framing completed. The addition takes shape.',
  },
  {
    step: '05',
    title: 'Mechanical Systems',
    desc: 'Rough plumbing, electrical, HVAC, and insulation are installed and inspected.',
  },
  {
    step: '06',
    title: 'Interior Finishes & Completion',
    desc: 'Drywall, flooring, trim, paint, fixtures, and final inspections. Your addition is complete.',
  },
]

const faqs = [
  {
    question: 'How long does a home addition take?',
    answer:
      'A room addition typically takes 3–6 months from permit approval to completion. Second-story additions may take 5–8 months. Timeline depends on size, complexity, municipality permit processing times, and seasonal weather.',
  },
  {
    question: 'How much does a home addition cost in South Jersey?',
    answer:
      'Home additions in South Jersey typically range from $150–$350+ per square foot, fully finished. A 400 sq ft room addition might cost $80,000–$140,000 depending on finishes. We provide a detailed, transparent quote after our site visit.',
  },
  {
    question: 'Do you handle the permits?',
    answer:
      'Yes — we manage the entire permit process. We work with architects, structural engineers, and your municipality to ensure all work is fully permitted, inspected, and code-compliant.',
  },
  {
    question: 'Will the addition match my existing home?',
    answer:
      'Absolutely. We carefully match your existing exterior materials — siding, roofing, windows, and trim — so the addition looks like it was always part of the home. Seamless integration is a priority on every project.',
  },
  {
    question: 'Can I add a bathroom to the addition?',
    answer:
      'Yes. We handle all plumbing rough-in and can add full bathrooms, powder rooms, or wet bars as part of your addition. Our team manages plumbing, electrical, and HVAC all in-house.',
  },
  {
    question: 'Do I need to move out during a home addition?',
    answer:
      'Most clients stay in their homes during an addition. We secure and weatherproof the connection point between your existing home and the addition to prevent any impact on your living space.',
  },
]

export default function HomeAdditions() {
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative pt-32 overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1920&q=80"
            alt="Home addition South Jersey"
            fill
            className="object-cover opacity-25"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 to-brand-dark" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/30 rounded-full px-4 py-1.5 mb-6">
            <Home size={16} className="text-brand-accent" />
            <span className="text-brand-accent text-sm font-semibold">Home Additions</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-5 leading-tight">
            Expand Your Home,{' '}
            <span className="text-brand-accent">Expand Your Life</span>
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto mb-10">
            Room additions, second stories, garage conversions, and in-law suites — built to match
            your home and exceed your expectations.
          </p>
          <Link
            href="#estimate"
            className="inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-dark text-white font-bold px-10 py-5 rounded-xl text-lg transition-all hover:scale-105"
          >
            Discuss My Addition <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* ───────── ADDITION TYPES ───────── */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-brand-accent font-semibold uppercase tracking-widest text-sm mb-3">What We Build</p>
            <h2 className="section-heading">Types of Home Additions We Build</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {additionTypes.map((type, i) => (
              <div key={type.title} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-56">
                  <Image src={type.image} alt={type.title} fill className="object-cover" unoptimized />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 to-transparent" />
                  <div className="absolute bottom-4 left-5">
                    <h3 className="text-white font-bold text-2xl">{type.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 leading-relaxed mb-5">{type.desc}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {type.features.map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <CheckCircle size={15} className="text-brand-accent flex-shrink-0" />
                        <span className="text-gray-600 text-sm">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── GALLERY ───────── */}
      <section className="section-pad bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-brand-accent font-semibold uppercase tracking-widest text-sm mb-3">Our Work</p>
            <h2 className="section-heading">Home Addition Gallery</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { src: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=700&q=80', label: 'Room Addition – Gloucester Township, NJ' },
              { src: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=700&q=80', label: 'Second Story – Washington Township, NJ' },
              { src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=700&q=80', label: 'Garage Conversion – Blackwood, NJ' },
              { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?auto=format&fit=crop&w=700&q=80', label: 'In-Law Suite – Cherry Hill, NJ' },
              { src: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=700&q=80', label: 'Master Suite Addition – Deptford, NJ' },
              { src: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=700&q=80', label: 'Sunroom Addition – Sicklerville, NJ' },
            ].map((img) => (
              <div key={img.label} className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-64">
                  <Image src={img.src} alt={img.label} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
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
            <h2 className="text-3xl md:text-4xl font-bold text-white">Our Home Addition Process</h2>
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
            title="Discuss Your Home Addition"
            subtitle="Tell us about your project and we'll reach out within 24 hours to discuss feasibility and next steps."
          />
        </div>
      </section>

      <FAQSection faqs={faqs} title="Home Addition FAQs" />

      <CTASection
        heading="Ready to Add More Space?"
        subtext="Free consultations, expert design, and full-service construction from foundation to final finish."
      />

      <div className="h-16 lg:hidden" />
    </>
  )
}
