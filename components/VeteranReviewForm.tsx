'use client'

import { useEffect, useId, useRef, useState } from 'react'
import BookingEmbed from './BookingEmbed'
import { BOOKING_URL } from '../lib/booking'
import { submitLead } from '../lib/lead'
import { trackInquiry } from '../lib/meta'
import { US_STATES } from '../lib/veterans'
import {
  AFFILIATIONS,
  CONTACT_CONSENT,
  HELP_TOPICS,
  LICENSE_NOTE,
  TEXT_CONSENT,
  checkLead,
  isLicensedState,
  type LeadErrors,
  type ReviewPrefill,
  type VeteranLead,
} from '../lib/veteran-review'
import home from '../app/home.module.css'
import styles from './VeteranReview.module.css'

const EMPTY = { affiliation: '', help: '', name: '', email: '', phone: '', state: '' }
type Field = keyof typeof EMPTY

function campaign() {
  const params = new URLSearchParams(window.location.search)
  return ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']
    .filter((key) => params.get(key))
    .map((key) => `${key.slice(4)}=${params.get(key)?.slice(0, 60)}`)
    .join(', ')
}

function emailLead(lead: VeteranLead) {
  return submitLead({
    subject: `Veteran coverage review: ${lead.name}, ${lead.state}`,
    from_name: 'Veteran Protection Review',
    name: lead.name,
    email: lead.email,
    phone: lead.phone.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3'),
    state: isLicensedState(lead.state) ? lead.state : `${lead.state} (NOT one of your licensed states)`,
    affiliation: lead.affiliation,
    help_with: lead.help,
    details: lead.context || 'None',
    came_from: lead.source || 'Direct or unknown',
    contact_consent: CONTACT_CONSENT,
    text_consent: lead.textConsent ? `YES. ${TEXT_CONSENT}` : 'NO. Do not text.',
  })
}

async function saveToCrm(lead: VeteranLead) {
  const response = await fetch('/api/veteran-lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  })
  if (!response.ok) throw new Error('CRM did not save')
}

export default function VeteranReviewForm({ prefill }: { prefill: { values: ReviewPrefill; id: number } | null }) {
  const id = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const [values, setValues] = useState(EMPTY)
  const [context, setContext] = useState('')
  const [contactConsent, setContactConsent] = useState(false)
  const [textConsent, setTextConsent] = useState(false)
  const [trap, setTrap] = useState('')
  const [errors, setErrors] = useState<LeadErrors>({})
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const [sent, setSent] = useState<{ firstName: string; licensed: boolean } | null>(null)

  useEffect(() => {
    if (!prefill) return
    const next = prefill.values
    setValues((current) => ({
      ...current,
      affiliation: next.affiliation ?? current.affiliation,
      help: next.help ?? current.help,
      state: next.state ?? current.state,
    }))
    if (next.context) setContext(next.context)
  }, [prefill])

  useEffect(() => {
    if (sent) doneRef.current?.focus()
  }, [sent])

  function change(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (sending) return
    setFailed(false)
    const result = checkLead({ ...values, contactConsent, textConsent, context, source: campaign() })
    setErrors(result.errors)
    if (!result.lead) {
      const first = Object.keys(result.errors)[0]
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    const done = { firstName: result.lead.name.split(' ')[0], licensed: isLicensedState(result.lead.state) }
    if (trap) {
      setSent(done)
      return
    }
    setSending(true)
    // Either one is enough to reach Peter, so one outage does not lose a lead.
    const results = await Promise.allSettled([emailLead(result.lead), saveToCrm(result.lead)])
    setSending(false)
    if (results.every((item) => item.status === 'rejected')) {
      setFailed(true)
      return
    }
    trackInquiry()
    setSent(done)
  }

  const describe = (field: keyof LeadErrors) => ({
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${id}-${field}-error` : undefined,
  })
  const problem = (field: keyof LeadErrors) =>
    errors[field] ? <p id={`${id}-${field}-error`} className={styles.error}>{errors[field]}</p> : null

  const select = (field: Field, label: string, options: readonly string[]) => (
    <div className={styles.field}>
      <label htmlFor={`${id}-${field}`}>{label}</label>
      <select id={`${id}-${field}`} name={field} className={home.select} value={values[field]} onChange={(event) => change(field, event.target.value)} {...describe(field)}>
        <option value="">Choose one</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
      {problem(field)}
    </div>
  )
  const input = (field: Field, label: string, type: string, autoComplete: string) => (
    <div className={styles.field}>
      <label htmlFor={`${id}-${field}`}>{label}</label>
      <input id={`${id}-${field}`} name={field} type={type} autoComplete={autoComplete} value={values[field]} onChange={(event) => change(field, event.target.value)} {...describe(field)} />
      {problem(field)}
    </div>
  )

  return (
    <section id="review" className={styles.review} aria-labelledby="review-title">
      <div className={styles.reviewInner}>
        <div className={styles.pitch}>
          <h2 id="review-title" tabIndex={-1}>You’ve served. Now let’s protect what matters most.</h2>
          <p>Personalized life insurance guidance for veterans and military families.</p>
          <ul>
            <li>Understand the coverage you already have</li>
            <li>See supplemental private options from 40+ carriers</li>
            <li>Talk with Peter, an independent licensed insurance professional</li>
          </ul>
        </div>

        <div className={styles.card}>
          {sent ? (
            <div>
              <h3 ref={doneRef} tabIndex={-1}>Got it, {sent.firstName}. Peter has your request.</h3>
              {sent.licensed ? (
                <>
                  <p>Pick a time now and skip the phone tag. If none of these work, he will contact you.</p>
                  <BookingEmbed url={BOOKING_URL} />
                </>
              ) : (
                <p>{LICENSE_NOTE} He will let you know whether he can help where you live.</p>
              )}
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate>
              <h3>Free Veteran &amp; Military Family Protection Review</h3>
              {select('affiliation', 'Military affiliation', AFFILIATIONS)}
              {select('help', 'What would you like help with?', HELP_TOPICS)}
              {input('name', 'Full name', 'text', 'name')}
              {input('email', 'Email', 'email', 'email')}
              {input('phone', 'Phone', 'tel', 'tel')}
              {select('state', 'State', US_STATES)}
              {values.state && !isLicensedState(values.state) && <p className={styles.small}>{LICENSE_NOTE} You can still send this, and he will tell you whether he can help.</p>}

              <div className={styles.trap} aria-hidden="true">
                <label htmlFor={`${id}-company`}>Company website</label>
                <input id={`${id}-company`} name="company_website" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
              </div>

              <label className={styles.check}>
                <input
                  type="checkbox"
                  name="contactConsent"
                  checked={contactConsent}
                  onChange={(event) => {
                    setContactConsent(event.target.checked)
                    setErrors((current) => ({ ...current, contactConsent: undefined }))
                  }}
                  {...describe('contactConsent')}
                />
                <span>{CONTACT_CONSENT}</span>
              </label>
              {problem('contactConsent')}
              <label className={styles.check}>
                <input type="checkbox" name="textConsent" checked={textConsent} onChange={(event) => setTextConsent(event.target.checked)} />
                <span>{TEXT_CONSENT}</span>
              </label>

              {failed && (
                <p className={styles.error} role="alert">
                  Your request did not go through. Try again, or{' '}
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">book a time on Peter’s calendar</a>.
                </p>
              )}
              <button type="submit" className={home.button} disabled={sending}>
                {sending ? 'Sending…' : 'Request my free coverage review'}
              </button>
              <p className={styles.small}>
                Independent insurance services. Not affiliated with the VA or Department of Defense. No obligation to
                purchase. Coverage is not guaranteed. <a href="/privacy-policy">Privacy Policy</a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
