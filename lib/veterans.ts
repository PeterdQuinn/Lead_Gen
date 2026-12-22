// Verified comparison facts for the Veterans Only page.
// Do not add premiums, participation counts, or carrier quotes that are not in this file.

export const VETERAN_COUNT = '17.59M'
export const VETERAN_COUNT_LABEL = 'U.S. veterans'
export const VETERAN_AGE_SHARE = '45.8%'
export const VETERAN_AGE_LABEL = 'are age 65 or older'

export const SGLI_SHARE = '96.86%'
export const SGLI_FACE = '$500k'
export const SGLI_PREMIUM = '$26/mo'
export const SGLI_WINDOW = '120 days'

export const VGLI_COUNT = '454,931'
export const VGLI_SHARE = '<3%'
export const VALIFE_COUNT = '67,219'
export const VALIFE_CAP = '$40k'

export const LICENSED_STATES_LINE =
  'Arizona, South Carolina, Virginia, Ohio, and Michigan'

export const VGLI_RATES: { age: string; premium: string }[] = [
  { age: '30–34', premium: '$40/mo' },
  { age: '40–44', premium: '$70/mo' },
  { age: '50–54', premium: '$145/mo' },
  { age: '60–64', premium: '$425/mo' },
  { age: '65–69', premium: '$690/mo' },
  { age: '70–74', premium: '$1,075/mo' },
]

export const PROTECT_SERVICE = [
  'Active duty, separating soon',
  'Veteran',
  'Military family',
] as const

export const PROTECT_GOALS = [
  'Replace SGLI or VGLI',
  'Mortgage protection',
  'Living benefits',
  'Indexed universal life (IUL)',
] as const

export const AGE_BRACKETS = ['18–29', '30–39', '40–49', '50–59', '60–69', '70+'] as const

export const TEAM_ROLES = [
  'Veteran',
  'Military spouse',
  'Veteran and military spouse',
] as const

export const TEAM_INTERESTS = [
  'A flexible career',
  'Building a business with 40+ carriers',
  'Seeing if the Alliance team is a fit',
] as const

export const US_STATES = [
  'Alabama',
  'Alaska',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'District of Columbia',
  'Florida',
  'Georgia',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
] as const

export type Track = 'protect' | 'team'

export type QualifierResult =
  | {
      track: 'protect'
      serviceStatus: (typeof PROTECT_SERVICE)[number]
      goal: (typeof PROTECT_GOALS)[number]
      ageBracket: (typeof AGE_BRACKETS)[number]
      state: string
    }
  | {
      track: 'team'
      role: (typeof TEAM_ROLES)[number]
      interest: (typeof TEAM_INTERESTS)[number]
      state: string
    }

export type CallBrief = {
  title: string
  summary: string
  points: string[]
}

export function buildBrief(result: QualifierResult): CallBrief {
  if (result.track === 'protect') {
    const separating = result.serviceStatus === 'Active duty, separating soon'
    return {
      title: 'Family coverage call',
      summary: `${result.serviceStatus} · ${result.goal} · Age ${result.ageBracket} · ${result.state}`,
      points: [
        `Your service status (${result.serviceStatus}) and the goal you chose: ${result.goal}.`,
        separating
          ? 'The 120 days after separation, when $500k of SGLI at $26/mo ends. Replacement coverage is not guaranteed.'
          : 'Any SGLI, VGLI, or VALife you already have. VGLI has zero cash value and zero living benefits, and the $500k premium steps up every five years.',
        `Age bracket ${result.ageBracket}, living in ${result.state}. Peter is licensed in ${LICENSED_STATES_LINE} and will confirm he can discuss coverage where you live.`,
        `What he can shop across 40+ A-rated carriers through The Alliance, with ${result.goal} first: level private coverage, mortgage protection, living benefits for a covered critical, chronic, or terminal illness, and indexed universal life.`,
        'No private premium is quoted on this page or promised on the call. Coverage, rates, and living benefits depend on underwriting, state availability, and the issuing carrier.',
      ],
    }
  }

  return {
    title: 'Team conversation',
    summary: `${result.role} · ${result.interest} · ${result.state}`,
    points: [
      `Who you are (${result.role}) and what you want: ${result.interest}.`,
      'What it is like to build a flexible career on Peter’s Alliance team, shopping 40+ A-rated carriers for veteran families.',
      `You live in ${result.state}. Peter is licensed in ${LICENSED_STATES_LINE}. Licensing is by state, and he will tell you whether he can bring you onto the team from where you live.`,
      'This is a fit conversation, not a job offer. Income, appointments, and production results are not guaranteed.',
      'Thirty complimentary minutes, weekdays from 3:30 to 7:00 PM MST. You are not obligated to take a next step.',
    ],
  }
}
