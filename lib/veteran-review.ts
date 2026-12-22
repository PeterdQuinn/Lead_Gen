// Shared by the veteran review form, the guide above it, and /api/veteran-lead.
import { LICENSED_STATES_LINE, US_STATES, type QualifierResult } from './veterans'

export const AFFILIATIONS = [
  'Veteran',
  'Active duty',
  'Military retiree',
  'Military spouse or family member',
  'Transitioning service member',
] as const

export const HELP_TOPICS = [
  'Supplementing existing military coverage',
  'Protecting my family and mortgage',
  'Final expenses and burial coverage',
  'Coverage after leaving military service',
  'Coverage with pre-existing health conditions',
] as const

export type Affiliation = (typeof AFFILIATIONS)[number]
export type HelpTopic = (typeof HELP_TOPICS)[number]

export const LICENSED_STATES = ['Arizona', 'South Carolina', 'Virginia', 'Ohio', 'Michigan']

export const CONTACT_CONSENT =
  'I agree to be contacted by Peter Quinn by phone call and email regarding my insurance inquiry.'

export const TEXT_CONSENT =
  'Optional: Peter Quinn may also text me about this inquiry, including automated texts. Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help.'

export type ReviewPrefill = {
  affiliation?: Affiliation
  help?: HelpTopic
  state?: string
  context?: string
}

export type VeteranLead = {
  affiliation: Affiliation
  help: HelpTopic
  name: string
  email: string
  phone: string
  state: string
  contactConsent: true
  textConsent: boolean
  context: string
  source: string
}

export type LeadErrors = Partial<Record<'affiliation' | 'help' | 'name' | 'email' | 'phone' | 'state' | 'contactConsent', string>>

export function isLicensedState(state: string) {
  return LICENSED_STATES.includes(state)
}

export function phoneDigits(value: string) {
  const digits = value.replace(/\D/g, '')
  return digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits
}

function text(value: unknown, max: number) {
  return typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max) : ''
}

// The browser and the server run the same checks.
export function checkLead(input: Record<string, unknown>): { lead: VeteranLead | null; errors: LeadErrors } {
  const affiliation = AFFILIATIONS.find((item) => item === input.affiliation)
  const help = HELP_TOPICS.find((item) => item === input.help)
  const state = US_STATES.find((item) => item === input.state)
  const name = text(input.name, 100)
  const email = text(input.email, 160)
  const phone = phoneDigits(text(input.phone, 40))

  const errors: LeadErrors = {}
  if (!affiliation) errors.affiliation = 'Choose your military affiliation.'
  if (!help) errors.help = 'Choose what you would like help with.'
  if (name.length < 2) errors.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Enter an email like name@example.com.'
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(phone)) errors.phone = 'Enter a 10-digit U.S. phone number.'
  if (!state) errors.state = 'Select your state.'
  if (input.contactConsent !== true) errors.contactConsent = 'Check this box so Peter can reply to you.'

  if (Object.keys(errors).length || !affiliation || !help || !state) return { lead: null, errors }
  return {
    errors,
    lead: {
      affiliation,
      help,
      name,
      email,
      phone,
      state,
      contactConsent: true,
      textConsent: input.textConsent === true,
      context: text(input.context, 300),
      source: text(input.source, 300),
    },
  }
}

// The family quiz hands its answers to the form so nothing is asked twice.
export function prefillFromQuiz(result: Extract<QualifierResult, { track: 'protect' }>): ReviewPrefill {
  const affiliation: Affiliation =
    result.serviceStatus === 'Active duty, separating soon'
      ? 'Transitioning service member'
      : result.serviceStatus === 'Military family'
        ? 'Military spouse or family member'
        : 'Veteran'
  let help: HelpTopic | undefined
  if (result.goal === 'Mortgage protection') help = 'Protecting my family and mortgage'
  if (result.goal === 'Replace SGLI or VGLI') {
    help =
      affiliation === 'Transitioning service member'
        ? 'Coverage after leaving military service'
        : 'Supplementing existing military coverage'
  }
  return {
    affiliation,
    help,
    state: result.state,
    context: `Quiz: ${result.goal}, age ${result.ageBracket}`,
  }
}

export const LICENSE_NOTE = `Peter is licensed in ${LICENSED_STATES_LINE}.`

// VA.gov, Veterans' Group Life Insurance, monthly premium for $500,000.
// VA labels these rates July 1, 2025. Checked December 22, 2026.
export const VGLI_SCHEDULE = [
  { age: '29 or younger', monthly: 30 },
  { age: '30 to 34', monthly: 40 },
  { age: '35 to 39', monthly: 50 },
  { age: '40 to 44', monthly: 70 },
  { age: '45 to 49', monthly: 95 },
  { age: '50 to 54', monthly: 145 },
  { age: '55 to 59', monthly: 250 },
  { age: '60 to 64', monthly: 425 },
  { age: '65 to 69', monthly: 690 },
  { age: '70 to 74', monthly: 1075 },
  { age: '75 to 79', monthly: 1925 },
  { age: '80 or older', monthly: 2200 },
]

// Twenty years is four five-year VGLI terms.
export function vgliTwentyYears(index: number) {
  const steps = [0, 1, 2, 3].map((n) => VGLI_SCHEDULE[Math.min(index + n, VGLI_SCHEDULE.length - 1)])
  return { steps, total: steps.reduce((sum, step) => sum + step.monthly * 60, 0) }
}

// SGLI and VGLI windows, counted from the separation date (VA.gov).
export function separationDates(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])]
  const at = (years: number, days: number) => new Date(year + years, month - 1, day + days)
  if (year < 1950 || year > 2100) return null
  return { sgliEnds: at(0, 120), noHealthReview: at(0, 240), lastDay: at(1, 120) }
}
