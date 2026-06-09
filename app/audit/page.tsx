import type { Metadata } from 'next'
import { X, CheckCircle, TrendingUp, Smartphone, Search, Bot, Zap, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Website Audit | GZ Projects',
  description: 'Internal website audit — problems with typical contractor websites and the solutions built into this site.',
  robots: { index: false, follow: false }, // Hidden from search engines
}

const problems = [
  {
    title: 'Weak or Missing Calls-to-Action',
    desc: 'Most contractor sites bury their phone number in the footer and have one generic "Contact Us" button. Visitors leave without knowing what to do next.',
  },
  {
    title: 'No CRM Integration',
    desc: 'Leads from contact forms go to email inboxes and get lost. No automated follow-up, no pipeline tracking, no lead scoring.',
  },
  {
    title: 'No Lead Tracking',
    desc: 'Most contractor websites have zero analytics beyond Google Analytics pageviews. They don\'t know which pages convert, which traffic source brings buyers, or how many form fills happen per month.',
  },
  {
    title: 'No Review Automation',
    desc: 'Happy customers rarely leave reviews unprompted. Without automated review requests post-project, contractors miss out on the most powerful local trust signal available.',
  },
  {
    title: 'Poor Mobile Experience',
    desc: 'Over 70% of contractor website traffic is mobile. Most contractor sites are desktop-first, have tiny click targets, no sticky call buttons, and slow load times on mobile.',
  },
  {
    title: 'Weak Local SEO Structure',
    desc: 'Most contractor sites don\'t use location-based keywords in headings, page titles, or meta descriptions. They\'re invisible in local search for the towns they actually serve.',
  },
  {
    title: 'Generic, Trust-Less Design',
    desc: 'Stock photos, cookie-cutter templates, and missing social proof (reviews, project count, licenses, insurance) make prospects doubt whether the company is real and credible.',
  },
  {
    title: 'No Appointment Booking System',
    desc: 'Prospects have to call during business hours or wait for an email reply. No self-service booking means leads go cold while waiting.',
  },
]

const solutions = [
  {
    icon: TrendingUp,
    title: 'High-Conversion CTA Architecture',
    desc: 'Every page has a clear, prominent primary CTA. Sticky mobile buttons keep call and estimate actions always visible. Multiple touch points throughout each page prevent visitors from leaving without engaging.',
  },
  {
    icon: Bot,
    title: 'GoHighLevel CRM Integration Ready',
    desc: 'All forms are built with GHL-ready field names and data attributes. Connect your GHL webhook URL in one place and every form submission flows directly into your CRM pipeline, triggering automated follow-up sequences.',
  },
  {
    icon: Zap,
    title: 'Automated Lead Follow-Up',
    desc: 'Once connected to GoHighLevel, every new lead gets immediate SMS and email follow-up — even at 2am. Missed call text-back is pre-wired. Speed-to-lead is the #1 predictor of conversion.',
  },
  {
    icon: Users,
    title: 'Review Automation Pipeline',
    desc: 'GHL can trigger automated review requests via SMS after project completion. The review section is built to display and refresh Google reviews automatically once the Places API is connected.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    desc: 'Built mobile-first with sticky call and estimate buttons, large tap targets, fast-loading images, and a streamlined mobile navigation. This site converts on the device your customers actually use.',
  },
  {
    icon: Search,
    title: 'Local SEO Architecture',
    desc: 'Every page has SEO-optimized titles, meta descriptions, H1 and H2 headings with location keywords, service area content, and schema-ready structure. Designed to rank for "[service] South Jersey" queries.',
  },
  {
    icon: CheckCircle,
    title: 'Trust-Building Design System',
    desc: 'Licensing badges, review counts, project galleries, star ratings, and named testimonials are woven throughout every page. Visitors are converted through trust before they ever pick up the phone.',
  },
  {
    icon: Bot,
    title: 'Appointment Booking Ready',
    desc: 'The estimate form can be swapped or augmented with a GoHighLevel calendar widget in minutes, enabling self-service booking 24/7.',
  },
]

const techFeatures = [
  { label: 'Framework', value: 'Next.js 14 (App Router)' },
  { label: 'Styling', value: 'Tailwind CSS (custom design system)' },
  { label: 'Hosting', value: 'Vercel (edge-optimized, free tier)' },
  { label: 'CRM Ready', value: 'GoHighLevel webhook integration' },
  { label: 'Performance', value: 'Image optimization, code splitting, SSR' },
  { label: 'SEO', value: 'Next.js metadata API, structured headings, local keywords' },
  { label: 'Analytics', value: 'Drop-in Google Analytics 4 or GHL tracking' },
  { label: 'Forms', value: 'Native React + GHL webhook, no third-party form service needed' },
]

export default function AuditPage() {
  return (
    <main className="pt-32 bg-white">
      {/* Header */}
      <section className="bg-brand-dark py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-brand-accent text-sm font-semibold">Internal Document — Not Indexed</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-5">
            GZ Projects Website{' '}
            <span className="text-brand-accent">Performance Audit</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Why most contractor websites fail to generate leads — and what this site does
            differently to fix every one of those problems.
          </p>
        </div>
      </section>

      {/* Problems */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-brand-dark mb-3">
              Problems With Most Contractor Websites
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              These are the eight most common reasons contractor websites generate almost no
              leads despite spending money on traffic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {problems.map((p, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 border border-red-100 shadow-sm flex gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <X size={20} className="text-red-500" />
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark mb-1.5">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-white mb-3">
              How This Website{' '}
              <span className="text-brand-accent">Solves Every Problem</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Every problem above has a direct, built-in solution in this site.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {solutions.map((s, i) => {
              const Icon = s.icon
              return (
                <div
                  key={i}
                  className="bg-white/5 border border-white/10 rounded-xl p-6 flex gap-4 hover:bg-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-brand-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={20} className="text-brand-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1.5">{s.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-dark mb-3">Technical Overview</h2>
            <p className="text-gray-500">
              Built on proven, modern technology — fast, secure, and easy to maintain.
            </p>
          </div>
          <div className="bg-brand-dark rounded-2xl overflow-hidden divide-y divide-white/5">
            {techFeatures.map(({ label, value }) => (
              <div key={label} className="flex items-center px-6 py-4">
                <span className="text-gray-400 text-sm w-36 flex-shrink-0">{label}</span>
                <span className="text-white font-medium text-sm">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GHL Integration Guide */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-brand-dark mb-8 text-center">
            GoHighLevel Integration Checklist
          </h2>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="space-y-6">
              {[
                {
                  step: '1',
                  title: 'Connect Estimate Form to GHL Webhook',
                  desc: 'In EstimateForm.tsx, replace the setTimeout in handleSubmit with a fetch() POST to your GoHighLevel webhook URL. All form fields use data-ghl-field attributes for easy mapping.',
                },
                {
                  step: '2',
                  title: 'Set Up Missed Call Text Back',
                  desc: 'In GHL → Settings → Phone Numbers, enable Missed Call Text Back with a pre-written message like "Hi! Thanks for calling GZ Projects. We\'ll call you back shortly — or reply here to get a fast quote!"',
                },
                {
                  step: '3',
                  title: 'Build Your Lead Pipeline',
                  desc: 'Create a pipeline in GHL with stages: New Lead → Contacted → Estimate Scheduled → Proposal Sent → Closed Won / Lost. Map form submissions to "New Lead".',
                },
                {
                  step: '4',
                  title: 'Automate Review Requests',
                  desc: 'Create a GHL workflow: trigger on "Job Completed" tag → wait 3 days → send SMS review request with your Google Maps review link. This runs on autopilot.',
                },
                {
                  step: '5',
                  title: 'Add Google Reviews API',
                  desc: 'Get a Google Places API key, add it to .env.local as GOOGLE_PLACES_API_KEY, and create an API route in app/api/reviews/route.ts to fetch and cache real Google reviews.',
                },
                {
                  step: '6',
                  title: 'Enable Appointment Booking',
                  desc: 'Add the GHL calendar embed script to the contact page or swap the estimate form for a GHL booking widget. Enables self-service scheduling 24/7.',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-5 items-start">
                  <div className="w-8 h-8 rounded-full bg-brand-accent text-white font-bold text-sm flex items-center justify-center flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark mb-1">{item.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="h-16 lg:hidden" />
    </main>
  )
}
