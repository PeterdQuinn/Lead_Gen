import Image from 'next/image'
import SiteNav from './SiteNav'
import BookingEmbed from './BookingEmbed'
import { PLAYBOOK_PDF } from '../lib/booking'
import styles from '../app/playbook.module.css'

const VGLI_RATES = [
  { age: '50 to 54', premium: '$29' },
  { age: '55 to 59', premium: '$50' },
  { age: '60 to 64', premium: '$85' },
  { age: '65 to 69', premium: '$138' },
  { age: '70 to 74', premium: '$215' },
  { age: '75 to 79', premium: '$385' },
  { age: '80 and up', premium: '$440' },
]

const BENEFITS = [
  {
    title: 'Property tax exemption',
    body: 'Starting January 1, 2026, a veteran with a 100% VA service connected disability rating, or total disability based on individual unemployability, may qualify for a full exemption on a primary residence. A rating under 100% may qualify for a partial exemption. File with your County Assessor.',
  },
  {
    title: 'MVD registration waiver',
    body: 'ADOT MVD lists a vehicle license tax exemption for veterans the VA has certified as 100 percent disabled. There is a separate exemption for Purple Heart recipients. Check with ADOT MVD to see if you qualify.',
  },
  {
    title: 'National cemetery burial',
    body: 'For an eligible veteran, a VA national cemetery can provide a gravesite, opening and closing of the grave, perpetual care, and a government headstone or marker at no cost to the family. Funeral home, casket, and cremation costs are separate.',
  },
  {
    title: 'ADVS counselor line',
    body: 'For VA claims, appeals, or discharge paperwork, work with an accredited representative. Arizona Department of Veterans Services Veteran Benefits Counselors help for free. Call 602 535 1215.',
  },
  {
    title: 'Beneficiary check',
    body: 'Look at who is listed on SGLI, VGLI, TSP, and any life insurance through a civilian job. Marriage, divorce, a new baby, or a death in the family can make an old beneficiary the wrong choice. It costs nothing to check.',
  },
]

export default function PlaybookLanding() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <SiteNav tone="forest" bookHref="#schedule" />
        <div className={styles.heroInner}>
          <div>
            <p className={styles.kicker}>Veterans and military families</p>
            <h1>The Veteran Family Playbook</h1>
            <p className={styles.lede}>
              How veteran families actually use life insurance while alive. A free 5 page guide from
              Peter D. Quinn, Independent Licensed Insurance Broker in Mesa, Arizona.
            </p>
            <p className={styles.lede}>
              I am an independent broker. I am not the VA, and I am not the government. If there is a
              free benefit you earned from the VA or the state, you should know about it and use it first.
            </p>
            <div className={styles.actions}>
              <a className={styles.button} href={PLAYBOOK_PDF}>
                Get the 5 page guide
              </a>
              <a className={styles.buttonSecondary} href="#schedule">
                Book a free 30 minute review
              </a>
            </div>
            <p className={styles.fine}>
              The PDF opens right away. NPN 21677883. Call or text <span>480 781 8033</span>.
            </p>
          </div>
          <div className={styles.portrait}>
            <Image
              src="/Peter.Quinn.png"
              alt="Peter D. Quinn, independent insurance broker in Mesa, Arizona"
              fill
              priority
              sizes="(min-width: 900px) 420px, 100vw"
              style={{ objectFit: 'cover' }}
            />
            <span className={styles.badge}>NPN 21677883</span>
          </div>
        </div>
      </section>

      <div className={styles.trustWrap}>
        <ul className={styles.trust}>
          <li>
            <strong>NPN 21677883</strong>
            <span>Licensed independent broker</span>
          </li>
          <li>
            <strong>Mesa, Arizona</strong>
            <span>Home base</span>
          </li>
          <li>
            <strong>5 states</strong>
            <span>Arizona, Ohio, Virginia, South Carolina, and Michigan</span>
          </li>
          <li>
            <strong>40+ A rated carriers</strong>
            <span>Shopped through The Alliance</span>
          </li>
        </ul>
        <p className={styles.notVa}>
          Not affiliated with or endorsed by the U.S. Department of Veterans Affairs, the Department of
          Defense, or the U.S. government.
        </p>
      </div>

      <section className={styles.section} aria-labelledby="inside-title">
        <p className={styles.kicker}>What is inside</p>
        <h2 id="inside-title">Four parts. Plain English.</h2>
        <p className={styles.intro}>
          Scan the guide here, then open the full PDF. The same facts are in the 5 page playbook you can
          keep on your phone.
        </p>

        <article className={styles.block} id="cliff">
          <p className={styles.kicker}>Part 1</p>
          <h3>SGLI, VGLI, and the 240 day cliff</h3>
          <p>
            SGLI generally stays in force for 120 days after you separate. If you apply for VGLI within
            240 days of leaving the military, you do not have to answer health questions. After day 240,
            you have to show evidence of good health.
          </p>
          <p>
            VGLI builds zero cash value and has zero living benefits. It pays when you die, and that is
            it. If a health condition makes private coverage hard to get, keeping VGLI can still be the
            right move.
          </p>
          <h4>VGLI monthly rate per $100,000</h4>
          <p className={styles.legend}>VA rates effective July 1, 2025. Source: VA SGLI and VGLI Handbook.</p>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Age</th>
                  <th scope="col">Monthly premium</th>
                </tr>
              </thead>
              <tbody>
                {VGLI_RATES.map((row) => (
                  <tr key={row.age}>
                    <th scope="row">{row.age}</th>
                    <td>{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className={styles.block} id="alive">
          <p className={styles.kicker}>Part 2</p>
          <h3>How veteran families use life insurance while alive</h3>
          <ul className={styles.points}>
            <li>
              <strong>Living benefits.</strong> Some policies have riders for critical, chronic, or
              terminal illness. If the rider rules are met, part of the death benefit may be paid while
              you are alive. Every carrier writes its rules a little differently.
            </li>
            <li>
              <strong>IUL cash value.</strong> An indexed universal life policy is permanent life
              insurance. Part of what you pay can build cash value over time. An IUL is life insurance,
              not an investment. No return is guaranteed.
            </li>
            <li>
              <strong>Policy loans.</strong> Later on, you can borrow against cash value. Loans charge
              interest, and an unpaid loan lowers what your family gets. If the policy lapses with a
              loan on it, you could owe taxes.
            </li>
            <li>
              <strong>Getting approved with a VA rating.</strong> PTSD, sleep apnea, or a 100% rating
              does not automatically disqualify you. Carriers look at military related conditions very
              differently, which is why shopping more than 40 A rated carriers matters.
            </li>
          </ul>
        </article>

        <article className={styles.block} id="benefits">
          <p className={styles.kicker}>Part 3</p>
          <h3>2026 Arizona veteran free benefits checklist</h3>
          <p>
            Start with the free benefits from the government and the state. You earned them. Knowing
            about them is also a good way to tell who is really trying to help.
          </p>
          <ul className={styles.checklist}>
            {BENEFITS.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </article>

        <article className={styles.block} id="paths">
          <p className={styles.kicker}>Part 4</p>
          <h3>Two clear paths</h3>
          <div className={styles.paths}>
            <div className={styles.path}>
              <p className={styles.kicker}>Protect Your Family</p>
              <h4>Free 30 minute review</h4>
              <p>
                Open to active duty, veterans, and military families in Arizona, Ohio, Virginia, South
                Carolina, and Michigan. We look at what you already have, what it can do while you are
                alive, and whether anything is missing. No obligation.
              </p>
              <a className={styles.button} href="#schedule">
                Book the free review
              </a>
            </div>
            <div className={styles.path}>
              <p className={styles.kicker}>Join the Team</p>
              <h4>Licensed agent recruiting</h4>
              <p>
                For veterans and military spouses who want to get licensed, or who already have a
                license and want to bring it onto the team with The Alliance. Access to more than 40
                carriers. No income is promised.
              </p>
              <a className={styles.button} href="#schedule">
                Book a recruiting call
              </a>
            </div>
          </div>
        </article>

        <div className={styles.actions}>
          <a className={styles.button} href={PLAYBOOK_PDF}>
            Open the full playbook PDF
          </a>
        </div>
      </section>

      <section id="schedule" className={styles.schedule} aria-labelledby="schedule-title">
        <p className={styles.kicker}>Book Peter</p>
        <h2 id="schedule-title">Pick a time on the Quinn Consulting calendar.</h2>
        <p className={styles.intro}>
          Grab the PDF, then book your free 30 minute review or recruiting call right here. Please do
          not submit a Social Security number, medical records, or a DD 214 on this site.
        </p>
        <BookingEmbed />
      </section>

      <section className={styles.disclaimerBand} aria-labelledby="disclaimer-title">
        <h2 id="disclaimer-title">Read this before you book</h2>
        <p>
          Peter D. Quinn is an independent licensed insurance broker, NPN 21677883, licensed in
          Arizona, Ohio, Virginia, South Carolina, and Michigan. He is not affiliated with the VA, the
          DoD, or any government agency. Free benefits come first. This playbook is for education. It
          is not a recommendation to replace SGLI, VGLI, VALife, or any coverage you already have.
          Living benefits, cash value, and policy loans depend on the terms of each policy and the
          issuing carrier. Do not submit a Social Security number, medical records, or a DD 214 on
          this site, through the booking page, by text, or by email. For help with VA claims, contact
          an accredited representative, such as an Arizona Department of Veterans Services Veteran
          Benefits Counselor at 602 535 1215.
        </p>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <h2>
            Quinn <em>Consulting</em>
          </h2>
          <p className={styles.place}>Veterans and military families · Mesa, Arizona</p>
          <p className={styles.npn}>NPN 21677883</p>
          <p className={styles.legal}>
            Peter D. Quinn, Independent Licensed Insurance Broker. Licensed in Arizona, Ohio,
            Virginia, South Carolina, and Michigan. Call or text 480 781 8033.
          </p>
          <div className={styles.footerLinks}>
            <a href={PLAYBOOK_PDF}>Open the playbook PDF</a>
            <a href="/">Home</a>
            <a href="tel:+14807818033">480 781 8033</a>
          </div>
          <div className={styles.legalLinks}>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-and-conditions">Terms and Conditions</a>
          </div>
        </div>
      </footer>

      <div className={styles.sticky} data-booking-bar="">
        <a href={PLAYBOOK_PDF}>Get the playbook</a>
        <a href="#schedule">Book a call</a>
      </div>
    </main>
  )
}
