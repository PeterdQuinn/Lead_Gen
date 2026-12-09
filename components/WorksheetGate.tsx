'use client'

import { useState } from 'react'
import { CALL_TEXT_CONSENT, downloadWorksheet, submitLead, WORKSHEET_PATH } from '../lib/lead'

function formatPhone(val: string) {
  const digits = val.replace(/\D/g, '').slice(0, 10)
  if (digits.length >= 7) return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
  if (digits.length >= 4) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  if (digits.length >= 1) return `(${digits}`
  return ''
}

export default function WorksheetGate() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [ready, setReady] = useState(false)

  const inputClass = (field: string) =>
    `w-full bg-white/10 border rounded-lg px-4 py-3 text-white text-sm placeholder-[#8FA0BE] outline-none focus:ring-2 focus:ring-[#C9A84C] ${
      errors[field] ? 'border-red-400' : 'border-white/15'
    }`

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError('')
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = 'Name is required'
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'A valid email is required'
    if (phone.replace(/\D/g, '').length < 10) next.phone = 'A valid phone number is required'
    if (!consent) next.consent = 'Consent is required to send the worksheet'
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    try {
      await submitLead({
        subject: `Worksheet request, ${name.trim()}`,
        from_name: 'Wealth Assessment Worksheet',
        name: name.trim(),
        email: email.trim(),
        phone,
        message: `Please follow up with the High Earner Wealth Assessment worksheet. File: https://www.peterdquinn.com${WORKSHEET_PATH}`,
        consent: CALL_TEXT_CONSENT,
      })
      downloadWorksheet()
      setReady(true)
    } catch {
      setSubmitError('Something went wrong sending your request. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (ready) {
    return (
      <div className="mt-auto">
        <p className="text-[#D7E0F0] text-base leading-relaxed mb-4">
          Your worksheet is downloading, and a copy of this request was emailed so I can follow up.
        </p>
        <a
          href={WORKSHEET_PATH}
          download
          className="inline-flex items-center justify-center font-bold text-base px-6 py-4 rounded-xl bg-[#C9A84C] text-[#0A1428] hover:bg-[#E8C97A]"
        >
          Download the worksheet again
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-auto space-y-3">
      <input className={inputClass('name')} name="name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      {errors.name && <p className="text-red-300 text-xs">{errors.name}</p>}
      <input className={inputClass('email')} name="email" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      {errors.email && <p className="text-red-300 text-xs">{errors.email}</p>}
      <input className={inputClass('phone')} name="phone" type="tel" placeholder="Phone" value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} />
      {errors.phone && <p className="text-red-300 text-xs">{errors.phone}</p>}
      <label className="flex items-start gap-3 text-left text-xs leading-relaxed text-[#A9B6CE]">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-[#C9A84C]" />
        <span>{CALL_TEXT_CONSENT}</span>
      </label>
      {errors.consent && <p className="text-red-300 text-xs">{errors.consent}</p>}
      {submitError && <p className="text-red-300 text-sm">{submitError}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full font-bold text-base px-6 py-4 rounded-xl bg-[#C9A84C] text-[#0A1428] hover:bg-[#E8C97A] disabled:opacity-60"
      >
        {loading ? 'Sending…' : 'Email me the worksheet'}
      </button>
    </form>
  )
}
