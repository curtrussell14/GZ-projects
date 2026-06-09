import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react'

const serviceLinks = [
  { name: 'Kitchen Remodeling', href: '/kitchen-remodeling' },
  { name: 'Bathroom Remodeling', href: '/bathroom-remodeling' },
  { name: 'Home Additions', href: '/home-additions' },
  { name: 'Basement Finishing', href: '/#services' },
  { name: 'Whole Home Renovations', href: '/#services' },
  { name: 'Custom Remodeling', href: '/#services' },
]

const serviceAreas = [
  'Blackwood, NJ',
  'Gloucester Township, NJ',
  'Washington Township, NJ',
  'Deptford, NJ',
  'Cherry Hill, NJ',
  'Sicklerville, NJ',
  'Camden County, NJ',
  'Gloucester County, NJ',
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-dark text-gray-400">
      {/* Top Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-brand-accent rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-black text-xl">GZ</span>
              </div>
              <div>
                <div className="text-white font-bold text-xl">
                  GZ <span className="text-brand-accent">Projects</span>
                </div>
                <div className="text-gray-500 text-xs tracking-widest uppercase">
                  Remodeling & Construction
                </div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Professional remodeling and construction services throughout South Jersey. Transforming homes
              with quality craftsmanship since day one.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 bg-white/5 hover:bg-brand-accent rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/5 hover:bg-brand-accent rounded-lg flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/5 hover:bg-brand-accent rounded-lg flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-brand-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              Service Areas
            </h3>
            <ul className="space-y-3">
              {serviceAreas.map((area) => (
                <li key={area} className="text-sm flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-brand-accent flex-shrink-0" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+18561234567"
                  className="flex items-start gap-3 hover:text-brand-accent transition-colors text-sm group"
                >
                  <Phone size={16} className="mt-0.5 text-brand-accent flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">(856) 123-4567</div>
                    <div className="text-xs text-gray-500">Mon–Fri 7am–6pm</div>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@gzprojects.com"
                  className="flex items-start gap-3 hover:text-brand-accent transition-colors text-sm"
                >
                  <Mail size={16} className="mt-0.5 text-brand-accent flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">info@gzprojects.com</div>
                    <div className="text-xs text-gray-500">We reply within 24 hours</div>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin size={16} className="mt-0.5 text-brand-accent flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">South Jersey</div>
                    <div className="text-xs text-gray-500">
                      Camden & Gloucester County, NJ
                    </div>
                  </div>
                </div>
              </li>
            </ul>

            <div className="mt-6 pt-6 border-t border-white/10">
              <h4 className="text-white text-sm font-medium mb-2">Business Hours</h4>
              <div className="text-xs space-y-1">
                <div className="flex justify-between">
                  <span>Mon – Fri</span>
                  <span className="text-white">7:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-white">8:00 AM – 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-white">Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-600">
            © {year} GZ Projects LLC. All rights reserved. Licensed & Insured in New Jersey.
          </p>
          <div className="flex gap-6 text-xs">
            <Link href="/contact" className="hover:text-brand-accent transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-brand-accent transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
