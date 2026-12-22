'use client'

import { useId, useState } from 'react'
import {
  VGLI_SCHEDULE,
  separationDates,
  vgliTwentyYears,
  type Affiliation,
  type ReviewPrefill,
} from '../lib/veteran-review'
import home from '../app/home.module.css'
import styles from './VeteranReview.module.css'

type Situation = {
  tab: string
  affiliation: Affiliation
  help?: ReviewPrefill['help']
  title: string
  facts: { lead: string; body: string }[]
  dates?: boolean
}

const SITUATIONS: Situation[] = [
  {
    tab: 'Still serving',
    affiliation: 'Active duty',
    help: 'Supplementing existing military coverage',
    title: 'SGLI covers you now. It leaves when you do.',
    facts: [
      { lead: 'SGLI tops out at $500,000.', body: 'Add up the mortgage, the kids, and the years of income your family would need. If the total is higher, that gap is what extra coverage is for.' },
      { lead: 'It ends 120 days after you separate.', body: 'A private policy belongs to you, so it does not end because your service did.' },
      { lead: 'Your health on the day you apply matters.', body: 'Private insurers usually ask health questions. Comparing before you need it gives you more time to choose.' },
    ],
  },
  {
    tab: 'Getting out',
    affiliation: 'Transitioning service member',
    help: 'Coverage after leaving military service',
    title: 'Three dates decide your options.',
    facts: [
      { lead: 'Day 120: SGLI ends.', body: 'VA keeps your coverage going for 120 days after you separate. Then it stops.' },
      { lead: 'Day 240: the no-health-question window closes.', body: 'Apply for VGLI by then and VA does not review your health. If you have a health condition, this can be the most important date on the list.' },
      { lead: '1 year and 120 days: VGLI closes.', body: 'Between day 240 and this date you can still apply, but you have to show good health.' },
    ],
    dates: true,
  },
  {
    tab: 'Already out',
    affiliation: 'Veteran',
    help: 'Protecting my family and mortgage',
    title: 'Check what you have before you add to it.',
    facts: [
      { lead: 'VGLI goes up every five years.', body: 'It has no cash value. In return, you can renew it for life no matter what happens to your health.' },
      { lead: 'A VA rating can open another door.', body: 'VALife offers up to $40,000 with no health questions if you are 80 or younger with a service-connected rating, even 0%. Full coverage starts after two years.' },
      { lead: 'Private coverage can hold one price.', body: 'Level term keeps the same payment for a set number of years. Approval and price depend on your health and the carrier.' },
    ],
  },
  {
    tab: 'Retired',
    affiliation: 'Military retiree',
    help: 'Final expenses and burial coverage',
    title: 'The later years are when VGLI costs the most.',
    facts: [
      { lead: '$425 a month at 60. $1,075 at 70.', body: 'Those are VA’s published prices for $500,000. You can also lower the amount you carry to lower the bill.' },
      { lead: 'You may need less than you think.', body: 'If the house is paid off and the kids are grown, the goal may be final expenses, not a full income.' },
      { lead: 'Do not cancel anything first.', body: 'Keep current coverage until a new policy is approved and in force. You may not be able to get the old one back.' },
    ],
  },
  {
    tab: 'Spouse or family',
    affiliation: 'Military spouse or family member',
    help: 'Protecting my family and mortgage',
    title: 'Know what happens to your household’s coverage.',
    facts: [
      { lead: 'Find every policy.', body: 'Write down whose life it covers, how much it pays, who gets the money, and when it ends.' },
      { lead: 'Spouse coverage has a deadline too.', body: 'After separation, a spouse covered under Family SGLI has 120 days to move to a policy with a participating private insurer.' },
      { lead: 'Your income and care count.', body: 'If the family would struggle without you, you may need coverage of your own.' },
    ],
  },
]

const money = (value: number) => `$${value.toLocaleString('en-US')}`
const longDate = (date: Date) => date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

export default function VeteranGuide({ onRequest }: { onRequest: (prefill: ReviewPrefill) => void }) {
  const id = useId()
  const [active, setActive] = useState(2)
  const [separation, setSeparation] = useState('')
  const [band, setBand] = useState(4)

  const situation = SITUATIONS[active]
  const dates = separationDates(separation)
  const cost = vgliTwentyYears(band)

  return (
    <section id="guide" className={styles.guide} aria-labelledby="guide-title">
      <div className={styles.inner}>
        <h2 id="guide-title">Where are you right now?</h2>
        <p className={home.intro}>Pick one. You will see what changes for you and what to check first.</p>

        <div className={styles.tabs} role="group" aria-label="Your situation">
          {SITUATIONS.map((item, index) => (
            <button key={item.tab} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
              {item.tab}
            </button>
          ))}
        </div>

        <div className={styles.panel} aria-live="polite">
          <h3>{situation.title}</h3>
          <ul className={styles.lessons}>
            {situation.facts.map((fact) => (
              <li key={fact.lead}>
                <strong>{fact.lead}</strong>
                <p>{fact.body}</p>
              </li>
            ))}
          </ul>

          {situation.dates && (
            <div className={styles.tool}>
              <label htmlFor={`${id}-date`}>Your separation date</label>
              <input id={`${id}-date`} type="date" value={separation} onChange={(event) => setSeparation(event.target.value)} />
              {dates && (
                <dl className={styles.dates}>
                  <div><dt>SGLI ends</dt><dd>{longDate(dates.sgliEnds)}</dd></div>
                  <div><dt>VGLI with no health questions, apply by</dt><dd>{longDate(dates.noHealthReview)}</dd></div>
                  <div><dt>Last day to apply for VGLI</dt><dd>{longDate(dates.lastDay)}</dd></div>
                </dl>
              )}
              <p className={styles.small}>Estimates for active duty separation. Confirm your dates with VA.</p>
            </div>
          )}

          <button
            type="button"
            className={home.button}
            onClick={() => onRequest({ affiliation: situation.affiliation, help: situation.help })}
          >
            Review my options for free
          </button>
        </div>

        <div className={styles.cost}>
          <div>
            <h3>What VGLI costs over the next 20 years</h3>
            <p className={home.intro}>For $500,000 of coverage, at the prices VA publishes today.</p>
            <label htmlFor={`${id}-age`}>Your age</label>
            <select id={`${id}-age`} className={home.select} value={band} onChange={(event) => setBand(Number(event.target.value))}>
              {VGLI_SCHEDULE.map((row, index) => (
                <option key={row.age} value={index}>{row.age}</option>
              ))}
            </select>
          </div>
          <div aria-live="polite">
            <p className={styles.total}>{money(cost.total)}</p>
            <ol className={styles.steps}>
              {cost.steps.map((step, index) => (
                <li key={index}>
                  <span>{index === 0 ? 'Years 1 to 5' : `Years ${index * 5 + 1} to ${index * 5 + 5}`}</span>
                  <b>{money(step.monthly)}/mo</b>
                </li>
              ))}
            </ol>
          </div>
          <p className={styles.small}>
            Assumes you start at the beginning of your age band and VA prices do not change. VGLI can still be the
            right choice, especially with a health condition. This is not a quote for private coverage. Sources:{' '}
            <a href="https://www.va.gov/life-insurance/options-eligibility/vgli/" target="_blank" rel="noopener noreferrer">VGLI</a>{' '}
            and{' '}
            <a href="https://www.va.gov/life-insurance/options-eligibility/valife/" target="_blank" rel="noopener noreferrer">VALife</a>{' '}
            on VA.gov, checked December 22, 2026.
          </p>
        </div>
      </div>
    </section>
  )
}
