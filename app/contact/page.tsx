import type { Metadata } from 'next'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import EstimateForm from '@/components/EstimateForm'

export const metadata: Metadata = {
  title: 'Contact GZ Projects | Free Estimate South Jersey',
  description:
    'Contact GZ Projects for a free remodeling estimate. Serving Blackwood, Gloucester Township, Cherry Hill, Washington Township, Deptford, and all of Camden & Gloucester County, NJ.',
}

const contactInfo = [
  {
    icon: Phone,
    label: 'Call or Text',
    value: '(856) 123-4567',
    sub: 'Mon–Fri 7am–6pm · Sat 8am–4pm',
    href: 'tel:+18561234567',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'info@gzprojects.com',
    sub: 'We reply within 24 hours',
    href: 'mailto:info@gzprojects.com',
  },
  {
    icon: MapPin,
    label: 'Service Area',
    value: 'South Jersey',
    sub: 'Camden & Gloucester County, NJ',
    href: null,
  },
]

const hours = [
  { day: 'Monday – Friday', time: '7:00 AM – 6:00 PM' },
  { day: 'Saturday', time: '8:00 AM – 4:00 PM' },
  { day: 'Sunday', time: 'Closed' },
]

const serviceAreas = [
  'Blackwood', 'Gloucester Township', 'Washington Township',
  'Deptford', 'Cherry Hill', 'Sicklerville',
  'Sewell', 'Turnersville', 'Williamstown',
  'Berlin', 'Voorhees', 'Haddonfield',
  'Collingswood', 'Moorestown', 'Mount Laurel',
]

export default function ContactPage() {
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="bg-brand-dark pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-brand-accent font-semibold uppercase tracking-widest text-sm mb-4">
            Let&apos;s Connect
          </p>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-5">
            Get Your <span className="text-brand-accent">Free Estimate</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Fill out the form below, call us directly, or send an email. We respond to every
            inquiry within 24 hours.
          </p>
        </div>
      </section>

      {/* ───────── MAIN CONTACT SECTION ───────── */}
      <section className="section-pad bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left: Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              {/* Contact Cards */}
              {contactInfo.map(({ icon: Icon, label, value, sub, href }) => (
                <div key={label} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-brand-accent/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-brand-accent" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-brand-dark font-bold text-lg hover:text-brand-accent transition-colors block"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-brand-dark font-bold text-lg">{value}</p>
                      )}
                      <p className="text-gray-500 text-sm mt-0.5">{sub}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Business Hours */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-accent/10 flex items-center justify-center">
                    <Clock size={20} className="text-brand-accent" />
                  </div>
                  <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold">
                    Business Hours
                  </p>
                </div>
                <div className="space-y-2.5">
                  {hours.map(({ day, time }) => (
                    <div key={day} className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">{day}</span>
                      <span
                        className={`font-semibold ${
                          time === 'Closed' ? 'text-gray-400' : 'text-brand-dark'
                        }`}
                      >
                        {time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Area List */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-4">
                  Service Area
                </p>
                <div className="grid grid-cols-2 gap-y-2">
                  {serviceAreas.map((area) => (
                    <div key={area} className="flex items-center gap-1.5 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-accent flex-shrink-0" />
                      {area}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-md border border-gray-100">
              <EstimateForm
                title="Request a Free Estimate"
                subtitle="Describe your project below and we'll get back to you within 24 hours."
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── MAP PLACEHOLDER ───────── */}
      <section className="bg-white pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-100 rounded-2xl h-72 flex items-center justify-center border border-gray-200 relative overflow-hidden">
            {/* Placeholder for Google Maps embed */}
            <div className="text-center z-10 relative">
              <MapPin size={48} className="text-brand-accent mx-auto mb-3" />
              <h3 className="text-brand-dark font-bold text-xl mb-1">GZ Projects</h3>
              <p className="text-gray-500">Serving all of South Jersey</p>
              <p className="text-gray-400 text-sm mt-1">Camden & Gloucester County, NJ</p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-brand-accent text-sm font-semibold hover:underline"
              >
                Get Directions →
              </a>
            </div>
            {/* Grid overlay for map feel */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(#C4922A 1px, transparent 1px), linear-gradient(90deg, #C4922A 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
          </div>
          <p className="text-center text-gray-400 text-sm mt-4">
            📍 Replace this with your Google Maps embed for full local SEO benefit
          </p>
        </div>
      </section>

      <div className="h-16 lg:hidden" />
    </>
  )
}
