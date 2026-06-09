import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, ArrowRight, ChefHat } from 'lucide-react'
import EstimateForm from '@/components/EstimateForm'
import CTASection from '@/components/CTASection'
import FAQSection from '@/components/FAQSection'

export const metadata: Metadata = {
  title: 'Kitchen Remodeling South Jersey | GZ Projects',
  description:
    'Expert kitchen remodeling in South Jersey. Custom cabinets, granite & quartz countertops, islands, and full gut renovations in Blackwood, Cherry Hill, Gloucester Township & beyond. Free estimate.',
}

const benefits = [
  'Custom cabinet design & installation',
  'Granite, quartz & marble countertops',
  'Kitchen island & peninsula design',
  'Full layout reconfiguration',
  'Hardwood & tile flooring',
  'Backsplash tile & design',
  'Under-cabinet & recessed lighting',
  'Plumbing fixture upgrades',
  'Appliance installation',
  'Paint & finishing work',
]

const processSteps = [
  {
    step: '01',
    title: 'Free In-Home Consultation',
    desc: 'We visit your home, discuss your vision, take measurements, and review your goals and budget together.',
  },
  {
    step: '02',
    title: 'Design & Proposal',
    desc: 'We create a detailed written proposal with design concepts, material selections, and a full project timeline.',
  },
  {
    step: '03',
    title: 'Material Selection',
    desc: 'Choose cabinets, countertops, tile, flooring, and fixtures from our vetted supplier network.',
  },
  {
    step: '04',
    title: 'Construction Phase',
    desc: 'Our skilled crew begins the remodel. Daily clean-up, clear communication, and minimal disruption.',
  },
  {
    step: '05',
    title: 'Final Walkthrough',
    desc: 'We walk you through every detail of your new kitchen and ensure everything is perfect before we leave.',
  },
]

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=700&q=80',
    alt: 'Modern white kitchen remodel',
    label: 'Modern White Kitchen – Blackwood, NJ',
  },
  {
    src: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=700&q=80',
    alt: 'Dark shaker cabinet kitchen',
    label: 'Dark Shaker Cabinets – Cherry Hill, NJ',
  },
  {
    src: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?auto=format&fit=crop&w=700&q=80',
    alt: 'Open concept kitchen with island',
    label: 'Open Concept Island – Washington Township, NJ',
  },
  {
    src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=700&q=80',
    alt: 'Farmhouse kitchen renovation',
    label: 'Farmhouse Style – Gloucester Township, NJ',
  },
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=80',
    alt: 'Contemporary kitchen with quartz',
    label: 'Quartz Countertops – Deptford, NJ',
  },
  {
    src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=700&q=80',
    alt: 'Custom two-tone kitchen',
    label: 'Two-Tone Design – Sicklerville, NJ',
  },
]

const faqs = [
  {
    question: 'How long does a kitchen remodel take?',
    answer:
      'Most kitchen remodels take 3–8 weeks depending on the scope. A simple refresh (cabinets, counters, backsplash) may take 2–3 weeks, while a full gut renovation with layout changes can take 6–10 weeks. We provide a detailed timeline in your project proposal.',
  },
  {
    question: 'How much does a kitchen remodel cost in South Jersey?',
    answer:
      'Kitchen remodels in South Jersey typically range from $15,000 for a mid-range refresh to $75,000+ for a luxury full renovation. The biggest factors are cabinet quality, countertop material, layout changes, and appliance choices. We provide transparent, detailed quotes with no hidden fees.',
  },
  {
    question: 'Do I need to move out during a kitchen remodel?',
    answer:
      'Most clients stay in their homes during a kitchen remodel. We section off the work area and maintain a clean, safe jobsite daily. We\'ll discuss strategies to keep disruption minimal — including a temporary kitchen setup if needed.',
  },
  {
    question: 'Do you handle permits for kitchen projects?',
    answer:
      'Yes. If your project requires structural changes, electrical upgrades, or plumbing work, we obtain all necessary permits from your municipality. We handle the paperwork so you don\'t have to.',
  },
  {
    question: 'Can you work with my existing layout or do you require a full gut?',
    answer:
      'Both! We can work with your existing layout for a more budget-friendly remodel, or reconfigure the layout entirely for maximum functionality. We\'ll recommend the best approach based on your goals and budget.',
  },
  {
    question: 'Are you licensed and insured in New Jersey?',
    answer:
      'Yes. GZ Projects is fully licensed as a home improvement contractor in New Jersey and carries comprehensive liability insurance and workers\' compensation. We\'re happy to provide our license number and proof of insurance.',
  },
]

export default function KitchenRemodeling() {
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative pt-32 overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1920&q=80"
            alt="Kitchen remodeling South Jersey"
            fill
            className="object-cover opacity-30"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 to-brand-dark" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/30 rounded-full px-4 py-1.5 mb-6">
            <ChefHat size={16} className="text-brand-accent" />
            <span className="text-brand-accent text-sm font-semibold">Kitchen Remodeling</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-5 leading-tight">
            South Jersey&apos;s Kitchen{' '}
            <span className="text-brand-accent">Remodeling Experts</span>
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto mb-10">
            From minor refreshes to complete gut renovations — we build kitchens that are beautiful,
            functional, and built to last.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#estimate"
              className="inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-dark text-white font-bold px-10 py-5 rounded-xl text-lg transition-all hover:scale-105"
            >
              Get Free Kitchen Estimate <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── BENEFITS ───────── */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-brand-accent font-semibold uppercase tracking-widest text-sm mb-3">
                Full-Service Kitchen Remodeling
              </p>
              <h2 className="section-heading mb-5">
                Everything Your Kitchen Needs, Under One Roof
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                GZ Projects handles every phase of your kitchen remodel — from design and demo to
                final install and punch list. No subcontractor juggling, no miscommunication.
                One team, one point of contact, one flawless kitchen.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {benefits.map((b) => (
                  <div key={b} className="flex items-center gap-3">
                    <CheckCircle size={17} className="text-brand-accent flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=800&q=80"
                alt="Custom kitchen remodel South Jersey"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── GALLERY ───────── */}
      <section className="section-pad bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-brand-accent font-semibold uppercase tracking-widest text-sm mb-3">
              Our Work
            </p>
            <h2 className="section-heading">Kitchen Project Gallery</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryImages.map((img) => (
              <div key={img.label} className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-64">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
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
            <p className="text-brand-accent font-semibold uppercase tracking-widest text-sm mb-3">
              How It Works
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Our Kitchen Remodeling Process
            </h2>
          </div>
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-brand-accent/20 hidden md:block" />
            <div className="space-y-10">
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
        </div>
      </section>

      {/* ───────── ESTIMATE FORM ───────── */}
      <section id="estimate" className="section-pad bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <EstimateForm
            title="Get Your Free Kitchen Estimate"
            subtitle="Tell us about your project and we'll reach out within 24 hours to schedule your in-home consultation."
          />
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <FAQSection faqs={faqs} title="Kitchen Remodeling FAQs" />

      <CTASection
        heading="Let's Design Your Dream Kitchen"
        subtext="Free estimates. No obligation. Just a conversation about making your kitchen the best room in your home."
      />

      <div className="h-16 lg:hidden" />
    </>
  )
}
