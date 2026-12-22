import { CONTACT_CONSENT, TEXT_CONSENT, checkLead, isLicensedState, type VeteranLead } from '../../../lib/veteran-review'

// Saves a veteran review request to GoHighLevel. Needs two server-only values
// in Vercel: GHL_PRIVATE_TOKEN (Private Integration, contacts.write) and
// GHL_LOCATION_ID. The email alert is sent separately by the form.
const API = 'https://services.leadconnectorhq.com'

const AFFILIATION_TAGS: Record<VeteranLead['affiliation'], string> = {
  Veteran: 'veteran',
  'Active duty': 'active-duty',
  'Military retiree': 'military-retiree',
  'Military spouse or family member': 'military-family',
  'Transitioning service member': 'transitioning',
}

function sameOrigin(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin) return false
  try {
    return new URL(origin).host === request.headers.get('host')
  } catch {
    return false
  }
}

async function ghl(path: string, token: string, body: unknown) {
  const response = await fetch(`${API}${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      Version: '2021-07-28',
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`GoHighLevel ${path.split('/').pop()} returned ${response.status}`)
  return response.json()
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return Response.json({ saved: false }, { status: 403 })

  let input: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > 6000) return Response.json({ saved: false }, { status: 413 })
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object')
    input = parsed as Record<string, unknown>
  } catch {
    return Response.json({ saved: false }, { status: 400 })
  }

  const { lead, errors } = checkLead(input)
  if (!lead) return Response.json({ saved: false, errors }, { status: 422 })

  const token = process.env.GHL_PRIVATE_TOKEN
  const locationId = process.env.GHL_LOCATION_ID
  if (!token || !locationId) return Response.json({ saved: false, reason: 'not-connected' }, { status: 503 })

  try {
    const [firstName, ...rest] = lead.name.split(/\s+/)
    // Tags are left out here because an upsert replaces a contact's tags.
    const result = await ghl('/contacts/upsert', token, {
      locationId,
      firstName,
      lastName: rest.join(' '),
      email: lead.email,
      phone: `+1${lead.phone}`,
      state: lead.state,
      country: 'US',
      source: 'peterdquinn.com veteran review',
    })
    const id: unknown = result?.contact?.id
    if (typeof id !== 'string') throw new Error('GoHighLevel returned no contact id')

    const note = [
      'Free Veteran & Military Family Protection Review',
      `Affiliation: ${lead.affiliation}`,
      `Wants help with: ${lead.help}`,
      `State: ${lead.state}`,
      lead.context && `More: ${lead.context}`,
      lead.source && `Came from: ${lead.source}`,
      `Agreed ${new Date().toISOString()}: ${CONTACT_CONSENT}`,
      lead.textConsent ? `Agreed to texts: ${TEXT_CONSENT}` : 'Did NOT agree to texts.',
    ]
      .filter(Boolean)
      .join('\n')

    // The note goes first, so it is there when a tag starts the automation.
    const details = [() => ghl(`/contacts/${encodeURIComponent(id)}/notes`, token, { body: note })]
    details.push(() =>
      ghl(`/contacts/${encodeURIComponent(id)}/tags`, token, {
        tags: [
          'veteran-lead',
          AFFILIATION_TAGS[lead.affiliation],
          lead.textConsent ? 'text-consent-yes' : 'text-consent-no',
          isLicensedState(lead.state) ? 'licensed-state' : 'state-not-licensed',
        ],
      }),
    )
    for (const step of details) {
      await step().catch((error: unknown) => console.error('veteran-lead detail failed:', error instanceof Error ? error.message : 'unknown'))
    }
    return Response.json({ saved: true })
  } catch (error) {
    // Status only. Never log a visitor's details.
    console.error('veteran-lead failed:', error instanceof Error ? error.message : 'unknown')
    return Response.json({ saved: false }, { status: 502 })
  }
}
