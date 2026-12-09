// Web3Forms access key is a public form id. Their docs allow it in client code.
export const WEB3FORMS_ACCESS_KEY = 'c9f42ece-864f-4195-8866-2223e3060141'

export const WORKSHEET_PATH = '/documents/High_Earner_Wealth_Assessment.pdf'

export const CALL_TEXT_CONSENT =
  'I agree that Peter Quinn may call and text me about this request. Consent is not a condition of purchase. Message and data rates may apply. Reply STOP to opt out.'

export async function submitLead(payload: Record<string, string>) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      ...payload,
    }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Submission failed')
  }
}

export function downloadWorksheet() {
  const link = document.createElement('a')
  link.href = WORKSHEET_PATH
  link.download = 'High_Earner_Wealth_Assessment.pdf'
  document.body.appendChild(link)
  link.click()
  link.remove()
}
