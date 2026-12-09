'use client'

import { useState } from 'react'
import { CALL_TEXT_CONSENT, submitLead } from '../lib/lead'

const incomeRanges = [
  'Under $150,000',
  '$150,000 to $250,000',
  '$250,000 to $500,000',
  '$500,000 to $1,000,000',
  '$1,000,000+',
]

const topics = [
  'Family protection',
  'Retirement income',
  'Taxes',
  'Living benefits',
]

const labelClass = 'block text-sm font-semibold text-[#1A1A2E] mb-2'

function formatPhone(val: string) {
  const digits = val.replace(/\D/g, '').slice(0, 10)
  if (digits.length >= 7) return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
  if (digits.length >= 4) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  if (digits.length >= 1) return `(${digits}`
  return ''
}

export default function HighEarnerForm({ bookingUrl }: { bookingUrl: string }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [income, setIncome] = useState('')
  const [topic, setTopic] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const inputClass = (field: string) =>
    `w-full bg-[#F8F8F8] border rounded-lg px-4 py-3 text-[#1A1A2E] text-sm placeholder-[#B0B0C0] outline-none transition-all focus:ring-2 focus:ring-[#C9A84C] focus:border-transparent ${
      errors[field] ? 'border-red-400' : 'border-[#E0DDD6]'
    }`

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError('')
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = 'Required'
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Valid email required'
    if (phone.replace(/\D/g, '').length < 10) next.phone = 'Valid phone required'
    if (!consent) next.consent = 'Please agree before sending'
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById('assessment-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    setLoading(true)
    try {
      await submitLead({
        subject: `New High Income Strategy Assessment, ${name.trim()}`,
        from_name: 'High Income Strategy Assessment',
        name: name.trim(),
        email: email.trim(),
        phone,
        'Household income': income || 'Not provided',
        Topic: topic || 'Not provided',
        consent: CALL_TEXT_CONSENT,
      })
      setSubmitted(true)
      document.getElementById('assessment-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch {
      setSubmitError('Something went wrong sending your assessment. Please try again, or book a call directly.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div id="assessment-card" className="text-center py-6">
        <h3 className="text-2xl md:text-3xl font-display tracking-wide text-[#1A1A2E] mb-3">
          Your assessment has been received
        </h3>
        <p className="text-[#5A5A72] text-base md:text-lg max-w-lg mx-auto mb-7 leading-relaxed">
          I will review what you sent and follow up. The next step is a conversation about your priorities.
        </p>
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#C9A84C] text-[#1A1A2E] font-bold px-8 py-4 rounded-xl hover:bg-[#E8C97A] transition-colors text-lg"
        >
          Book a free call
        </a>
      </div>
    )
  }

  return (
    <form id="assessment-card" onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label className={labelClass} htmlFor="assess-name">Name</label>
        <input id="assess-name" className={inputClass('name')} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>
      <div>
        <label className={labelClass} htmlFor="assess-email">Email</label>
        <input id="assess-email" type="email" className={inputClass('email')} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>
      <div>
        <label className={labelClass} htmlFor="assess-phone">Phone</label>
        <input id="assess-phone" type="tel" className={inputClass('phone')} value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} placeholder="(555) 000-0000" />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>
      <div>
        <label className={labelClass} htmlFor="assess-income">Household income</label>
        <select id="assess-income" className={inputClass('income')} value={income} onChange={(e) => setIncome(e.target.value)}>
          <option value="">Select</option>
          {incomeRanges.map((range) => <option key={range}>{range}</option>)}
        </select>
      </div>
      <div>
        <label className={labelClass} htmlFor="assess-topic">What should we talk about?</label>
        <select id="assess-topic" className={inputClass('topic')} value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="">Select</option>
          {topics.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-[#5A5A72]">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-[#C9A84C]" />
        <span>{CALL_TEXT_CONSENT}</span>
      </label>
      {errors.consent && <p className="text-red-500 text-xs">{errors.consent}</p>}
      {submitError && <p className="text-center text-red-500 text-sm">{submitError}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#C9A84C] hover:bg-[#E8C97A] disabled:opacity-60 text-[#1A1A2E] font-bold py-4 rounded-lg text-lg"
      >
        {loading ? 'Submitting…' : 'Submit assessment'}
      </button>
      <p className="text-center text-xs text-[#9A9A9A]">
        Your information is confidential and used only to prepare for your conversation.
      </p>
    </form>
  )
}
