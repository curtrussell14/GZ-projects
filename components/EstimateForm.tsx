'use client'

import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'

interface EstimateFormProps {
  title?: string
  subtitle?: string
  darkBg?: boolean
}

export default function EstimateForm({
  title = 'Get Your Free Estimate',
  subtitle = 'Fill out the form below and we\'ll get back to you within 24 hours.',
  darkBg = false,
}: EstimateFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: '',
    budget: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    /*
      GOHIGHLEVEL INTEGRATION:
      Replace the timeout below with a fetch() call to your GHL webhook URL.
      Example:
        await fetch('https://services.leadconnectorhq.com/hooks/YOUR_WEBHOOK_ID', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
    */
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  const inputClass = `w-full px-4 py-3 rounded-lg border ${
    darkBg
      ? 'bg-white/10 border-white/20 text-white placeholder-gray-400 focus:border-brand-accent'
      : 'bg-white border-gray-200 text-brand-dark placeholder-gray-400 focus:border-brand-accent'
  } focus:outline-none focus:ring-1 focus:ring-brand-accent transition-colors`

  const labelClass = `block text-sm font-medium mb-1.5 ${darkBg ? 'text-gray-200' : 'text-gray-700'}`

  if (submitted) {
    return (
      <div className="text-center py-16">
        <CheckCircle size={64} className="text-brand-accent mx-auto mb-4" />
        <h3 className={`text-2xl font-bold mb-3 ${darkBg ? 'text-white' : 'text-brand-dark'}`}>
          Request Received!
        </h3>
        <p className={darkBg ? 'text-gray-300' : 'text-gray-600'}>
          Thank you, {formData.name}! We&apos;ll reach out within 24 hours to discuss your project.
        </p>
      </div>
    )
  }

  return (
    <div>
      {title && (
        <div className="mb-8">
          <h2 className={`text-3xl font-bold mb-3 ${darkBg ? 'text-white' : 'text-brand-dark'}`}>
            {title}
          </h2>
          <p className={darkBg ? 'text-gray-300' : 'text-gray-600'}>{subtitle}</p>
        </div>
      )}

      {/* GoHighLevel-ready form — data-ghl-* attributes for easy webhook mapping */}
      <form
        onSubmit={handleSubmit}
        data-form-name="gz-projects-estimate"
        data-ghl-form="true"
        className="space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className={labelClass}>
              Full Name <span className="text-brand-accent">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="John Smith"
              className={inputClass}
              data-ghl-field="firstName"
            />
          </div>
          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone Number <span className="text-brand-accent">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="(856) 000-0000"
              className={inputClass}
              data-ghl-field="phone"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address <span className="text-brand-accent">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className={inputClass}
            data-ghl-field="email"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="projectType" className={labelClass}>
              Project Type <span className="text-brand-accent">*</span>
            </label>
            <select
              id="projectType"
              name="projectType"
              required
              value={formData.projectType}
              onChange={handleChange}
              className={inputClass}
              data-ghl-field="projectType"
            >
              <option value="">Select a service...</option>
              <option value="kitchen-remodeling">Kitchen Remodeling</option>
              <option value="bathroom-remodeling">Bathroom Remodeling</option>
              <option value="home-addition">Home Addition</option>
              <option value="basement-finishing">Basement Finishing</option>
              <option value="whole-home-renovation">Whole Home Renovation</option>
              <option value="custom">Custom Project</option>
            </select>
          </div>
          <div>
            <label htmlFor="budget" className={labelClass}>
              Estimated Budget
            </label>
            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className={inputClass}
              data-ghl-field="budget"
            >
              <option value="">Select budget range...</option>
              <option value="under-15k">Under $15,000</option>
              <option value="15k-30k">$15,000 – $30,000</option>
              <option value="30k-60k">$30,000 – $60,000</option>
              <option value="60k-100k">$60,000 – $100,000</option>
              <option value="over-100k">Over $100,000</option>
              <option value="unsure">Not Sure Yet</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            Tell Us About Your Project
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe your project goals, timeline, and any specific details..."
            className={inputClass}
            data-ghl-field="message"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-brand-accent hover:bg-brand-accent-dark disabled:opacity-70 text-white font-bold py-4 px-8 rounded-lg transition-all duration-200 flex items-center justify-center gap-3 text-lg"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send size={20} />
              Send My Estimate Request
            </>
          )}
        </button>

        <p className={`text-xs text-center ${darkBg ? 'text-gray-400' : 'text-gray-500'}`}>
          🔒 Your information is 100% private. We never share or sell your data.
        </p>
      </form>
    </div>
  )
}
