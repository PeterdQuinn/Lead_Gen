'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import SiteNav from './SiteNav'
import SectionVideo from './SectionVideo'
import BookingEmbed from './BookingEmbed'
import Qualifier from './Qualifier'
import VeteranGuide from './VeteranGuide'
import VeteranReviewForm from './VeteranReviewForm'
import { BOOKING_HOURS, BOOKING_URL, PLAYBOOK_PATH, PLAYBOOK_PDF } from '../lib/booking'
import { trackCalendarOpened } from '../lib/meta'
import { prefillFromQuiz, type ReviewPrefill } from '../lib/veteran-review'
import {
  SGLI_FACE,
  SGLI_PREMIUM,
  SGLI_SHARE,
  SGLI_WINDOW,
  VALIFE_CAP,
  VALIFE_COUNT,
  VETERAN_AGE_LABEL,
  VETERAN_AGE_SHARE,
  LICENSED_STATES_LINE,
  VETERAN_COUNT,
  VETERAN_COUNT_LABEL,
  VGLI_COUNT,
  VGLI_RATES,
  VGLI_SHARE,
  buildBrief,
  type QualifierResult,
  type Track,
} from '../lib/veterans'
import styles from '../app/home.module.css'

const PRIVATE_OPTIONS = [
  {
    title: 'Level private coverage',
    body: 'Level private coverage Peter can shop, as an alternative to a premium that steps up every five years. Whether a premium stays level, and what it costs, depends on the product and on underwriting. This page does not quote a private rate.',
  },
  {
    title: 'Mortgage protection',
    body: 'Protection designed to help with the mortgage if you die or, on some policies, if you have a covered serious illness. Whether a benefit is paid depends on the policy and the issuing carrier.',
  },
  {
    title: 'Living benefits',
    body: 'Riders that may pay while you are living after a covered critical, chronic, or terminal illness. VGLI includes none of these. Availability and the amount paid depend on the policy and the issuing carrier.',
  },
  {
    title: 'Indexed universal life',
    body: 'Permanent insurance Peter can shop, including the kind of policy he owns after 1035-exchanging coverage he has held since age 18. Cash value and any index credit depend on the policy. No return is guaranteed.',
  },
]

const FAQS = [
  {
    q: 'Is there a charge for the call?',
    a: 'No. The appointment is a complimentary 30 minutes, and you are not obligated to apply for anything.',
  },
  {
    q: 'When can I book?',
    a: `${BOOKING_HOURS}, on the Quinn Consulting booking calendar. Use the calendar on this page or open it in its own window.`,
  },
  {
    q: 'Will this page quote a private premium?',
    a: 'No. Private rates are not listed because they depend on underwriting, the state, and the issuing carrier. The VGLI figures are published program costs, not a promise that a private policy will cost less.',
  },
  {
    q: 'Is this the VA?',
    a: 'No. Quinn Consulting is not affiliated with or endorsed by the U.S. Department of Veterans Affairs or the U.S. government.',
  },
]

export default function VeteransHome() {
  const [launch, setLaunch] = useState<{ track: Track; id: number } | null>(null)
  const [brief, setBrief] = useState<QualifierResult | null>(null)
  const [prefill, setPrefill] = useState<{ values: ReviewPrefill; id: number } | null>(null)
  const [showSticky, setShowSticky] = useState(true)
  const pendingScroll = useRef(false)

  useEffect(() => {
    // Hide the bar while the visitor is on the form or the calendar.
    const onScreen = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target)
        else onScreen.delete(entry.target)
      }
      setShowSticky(onScreen.size === 0)
    }, { rootMargin: '-25% 0px -25% 0px' })
    for (const id of ['review', 'schedule']) {
      const target = document.getElementById(id)
      if (target) observer.observe(target)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!brief || !pendingScroll.current) return
    pendingScroll.current = false
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('schedule')?.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'start',
    })
    document.getElementById('schedule-title')?.focus({ preventScroll: true })
  }, [brief])

  // Runs after the quiz moves focus, so the form is where the visitor lands.
  useEffect(() => {
    if (!prefill) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('review')?.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'start',
    })
    document.getElementById('review-title')?.focus({ preventScroll: true })
  }, [prefill])

  function openQualifier(track: Track) {
    setLaunch({ track, id: Date.now() })
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('qualifier')?.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  function requestReview(values: ReviewPrefill) {
    setPrefill({ values, id: Date.now() })
  }

  function handleComplete(result: QualifierResult) {
    // Family answers go to the review form, which asks how to reach them.
    if (result.track === 'protect') requestReview(prefillFromQuiz(result))
    else pendingScroll.current = true
    setBrief(result)
  }

  const call = brief ? buildBrief(brief) : null

  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <SiteNav tone="forest" />
        <div className={styles.heroInner}>
          <div>
            <p className={styles.kicker}>Veterans only · Mesa, Arizona</p>
            <h1>Built by a Veteran Family, For Veteran Families</h1>
            <p className={styles.lede}>
              Peter’s entire family served in the military. His uncles served in multiple wars, and family
              members died of war-related causes. His mother is a service-connected disabled veteran. His
              father is a disabled veteran who was part of Paralyzed Veterans of America.
            </p>
            <p className={styles.lede}>
              Peter has volunteered helping homeless and disabled veterans since age 18. He still has past
              and current friends serving. He has owned his own life insurance policy since age 18,
              1035-exchanged into an IUL.
            </p>
            <p className={styles.lede}>
              Independent broker with The Alliance in Mesa, Arizona. NPN 21677883. Licensed in{' '}
              {LICENSED_STATES_LINE}. He shops 40+ A-rated carriers so veterans see their real options,
              instead of being stuck with one carrier or with coverage that expires.
            </p>
            <div className={styles.actions}>
              <a className={styles.button} href="#review">
                Request my free coverage review
              </a>
              <a className={styles.buttonSecondary} href={PLAYBOOK_PATH}>
                Get the Veteran Family Playbook
              </a>
              <a className={styles.buttonSecondary} href="#schedule">
                Book a complimentary 30 minute call
              </a>
            </div>
            <p className={styles.fine}>{BOOKING_HOURS}. No obligation.</p>
          </div>
          <div className={styles.portrait}>
            <Image
              src="/Peter.Quinn.png"
              alt="Peter Quinn, independent insurance broker in Mesa, Arizona"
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
          <li className={styles.trustWide}>
            <strong>Licensed in 5 states</strong>
            <span>{LICENSED_STATES_LINE}</span>
          </li>
          <li>
            <strong>40+ A-rated carriers</strong>
            <span>Shopped through The Alliance</span>
          </li>
        </ul>
        <p className={styles.notVa}>
          Not affiliated with or endorsed by the U.S. Department of Veterans Affairs or the U.S. government.
        </p>
      </div>

      <section className={styles.playbookBand} aria-labelledby="playbook-title">
        <div className={styles.playbookInner}>
          <p className={styles.kicker}>Free 5 page guide</p>
          <h2 id="playbook-title">The Veteran Family Playbook</h2>
          <p className={styles.intro}>
            SGLI, VGLI, and the 240 day cliff. How families use a policy while they are alive. The 2026
            Arizona veteran free benefits checklist. Then two paths: protect your family, or join the team.
          </p>
          <div className={styles.actions}>
            <a className={styles.button} href={PLAYBOOK_PATH}>
              Open the playbook page
            </a>
            <a className={styles.buttonQuiet} href={PLAYBOOK_PDF}>
              Download the PDF
            </a>
          </div>
        </div>
      </section>

      <VeteranGuide onRequest={requestReview} />
      <VeteranReviewForm prefill={prefill} />

      <section className={styles.section} aria-labelledby="story-title">
        <div className={styles.storyGrid}>
          <div>
            <p className={styles.kicker}>Why veterans only</p>
            <h2 id="story-title">His whole family served.</h2>
            <p className={styles.intro}>
              Peter Quinn is a dad in Mesa, Arizona, and he also works in special education. The practice is
              for veterans, people on active duty, and military families who want protection looked at by
              someone who is not tied to a single carrier.
            </p>
          </div>
          <ul className={styles.facts}>
            <li>
              <b>Entire family</b>
              <span>
                The entire family served in the military. Uncles served in multiple wars. Family members
                died of war-related causes.
              </span>
            </li>
            <li>
              <b>His mother</b>
              <span>A service-connected disabled veteran.</span>
            </li>
            <li>
              <b>His father</b>
              <span>A disabled veteran who was part of Paralyzed Veterans of America.</span>
            </li>
            <li>
              <b>Since age 18</b>
              <span>
                Peter has volunteered helping homeless and disabled veterans since age 18. He still has past
                and current friends serving.
              </span>
            </li>
            <li>
              <b>His own policy</b>
              <span>
                He has owned his own life insurance policy since age 18, 1035-exchanged into an IUL.
              </span>
            </li>
            <li>
              <b>Licensed</b>
              <span>
                {LICENSED_STATES_LINE}. NPN 21677883. Mesa, Arizona. Independent broker with The Alliance,
                shopping 40+ A-rated carriers.
              </span>
            </li>
          </ul>
        </div>
        <SectionVideo />
        <p className={styles.videoNote}>A short introduction from Peter. Sound stays off until you turn it on.</p>
      </section>

      <section id="compare" className={styles.compare} aria-labelledby="compare-title">
        <div className={styles.compareInner}>
          <p className={styles.kicker}>SGLI, VGLI, and VALife</p>
          <h2 id="compare-title">SGLI ends. VGLI steps up every five years.</h2>
          <p className={styles.intro}>
            These are verified program facts, shown so a veteran can see the shape of SGLI and VGLI before a
            conversation. They are not a private quote, and they are not a promise that another policy will
            cost less.
          </p>

          <div className={styles.statGrid}>
            <div className={styles.stat}>
              <b>{VETERAN_COUNT}</b>
              <span>{VETERAN_COUNT_LABEL}</span>
            </div>
            <div className={styles.stat}>
              <b>{VETERAN_AGE_SHARE}</b>
              <span>{VETERAN_AGE_LABEL}</span>
            </div>
            <div className={styles.stat}>
              <b>{SGLI_SHARE}</b>
              <span>of active duty carry {SGLI_FACE} SGLI</span>
            </div>
            <div className={styles.stat}>
              <b>{SGLI_PREMIUM}</b>
              <span>
                for that {SGLI_FACE}. It expires {SGLI_WINDOW} after separation.
              </span>
            </div>
          </div>

          <div className={styles.rateLayout}>
            <div>
              <p className={styles.intro}>
                Only {VGLI_COUNT} veterans carry VGLI ({VGLI_SHARE}). Only {VALIFE_COUNT} carry VALife, and
                VALife is capped at {VALIFE_CAP}. VGLI for {SGLI_FACE} jumps every five years. Every
                age band is in the cost guide above.
              </p>
              <h3 className={styles.rateHeading}>VGLI for {SGLI_FACE}</h3>
              <p className={styles.rateLegend}>
                Verified monthly premium. Zero cash value. Zero living benefits.
              </p>
              <ul className={styles.rateCards}>
                {VGLI_RATES.map((row) => (
                  <li key={row.age} className={styles.rateCard}>
                    <p className={styles.rateAge}>Age {row.age}</p>
                    <p className={styles.ratePremium}>{row.premium}</p>
                    <p className={styles.rateMeta}>
                      <b>{SGLI_FACE} VGLI</b>
                    </p>
                    <p className={styles.rateMeta}>
                      Cash value <b>None</b>
                    </p>
                    <p className={styles.rateMeta}>
                      Living benefits <b>None</b>
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.private}>
              <p className={styles.kicker}>Across 40+ carriers</p>
              <h3>What Peter can shop</h3>
              <p>
                A private review is a look at options. It is not a guaranteed rate, a guaranteed return, or
                a guarantee you will be approved.
              </p>
              <ul>
                {PRIVATE_OPTIONS.map((option) => (
                  <li key={option.title}>
                    <strong>{option.title}</strong>
                    <p>{option.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className={styles.disclaimer}>
            Coverage, rates, cash value, and living benefits depend on underwriting, state availability, and
            the issuing carrier. Indexed universal life is insurance, not an investment. Nothing here is tax,
            legal, or financial advice. SGLI, VGLI, and VALife figures can change and are not an offer from
            Quinn Consulting.
          </p>
          <div className={styles.actions}>
            <a className={styles.button} href="#qualifier">
              See which path fits
            </a>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-label="Choose a path">
        <p className={styles.kicker}>Where to start</p>
        <h2>Protect the family, or join the team.</h2>
        <div className={styles.paths}>
          <article id="protect" className={styles.path}>
            <p className={styles.kicker}>Protect</p>
            <h3>Family coverage</h3>
            <p>
              For active duty members separating soon, veterans, and military families. The qualifier asks
              about service status, the goal (replace SGLI or VGLI, mortgage protection, living benefits, or
              IUL), age bracket, and state, then fills in your free coverage review for you.
            </p>
            <button type="button" className={styles.button} onClick={() => openQualifier('protect')}>
              Start the family qualifier
            </button>
          </article>
          <article id="team" className={styles.path}>
            <p className={styles.kicker}>Team</p>
            <h3>Veterans and military spouses</h3>
            <p>
              For veterans and military spouses who want a flexible career on Peter’s Alliance team, with
              access to 40+ carriers. The qualifier asks who you are, what you want, and your state, then
              books the same calendar. No income is promised.
            </p>
            <button type="button" className={styles.button} onClick={() => openQualifier('team')}>
              Start the team qualifier
            </button>
          </article>
        </div>
      </section>

      <section id="qualifier" className={styles.qualifierBand} aria-labelledby="qualifier-title">
        <Qualifier launch={launch} onComplete={handleComplete} />
      </section>

      <section id="schedule" className={styles.schedule} aria-labelledby="schedule-title">
        <p className={styles.kicker}>Book Peter</p>
        <h2 id="schedule-title" tabIndex={-1}>
          Choose a time that works.
        </h2>
        <p className={styles.note}>
          {BOOKING_HOURS}. Thirty complimentary minutes. The button opens the Quinn Consulting calendar
          on its own. The calendar below is the same booking page, embedded here.
        </p>

        {call && (
          <aside className={styles.brief} aria-label="What this call will cover">
            <p className={styles.kicker}>{call.title}</p>
            <p className={styles.summary}>{call.summary}</p>
            <div className={styles.briefActions}>
              <a className={styles.button} href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={trackCalendarOpened}>
                Open Peter’s calendar
              </a>
              <a className={styles.buttonQuiet} href="#qualifier">
                Change answers
              </a>
            </div>
            <ol>
              {call.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ol>
          </aside>
        )}

        {!call && (
          <p className={styles.note}>
            You can book without the qualifier. The questions only tell Peter what to prepare.{' '}
            <a className={styles.link} href="#qualifier">
              Take the 60-second qualifier
            </a>
            .
          </p>
        )}

        <BookingEmbed url={BOOKING_URL} />
      </section>

      <section className={styles.faq} aria-labelledby="faq-title">
        <h2 id="faq-title">Before you book</h2>
        {FAQS.map((item) => (
          <div key={item.q} className={styles.faqItem}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <h2>
            Quinn <em>Consulting</em>
          </h2>
          <p className={styles.place}>Veterans only · Mesa, Arizona</p>
          <p className={styles.npn}>NPN 21677883</p>
          <p className={styles.legal}>
            Licensed independent broker with The Alliance. Licensed in {LICENSED_STATES_LINE}. Shops 40+
            A-rated carriers where appointed. NPN 21677883. Mesa, Arizona.
          </p>
          <div className={styles.footerLinks}>
            <a
              href="https://www.instagram.com/quinn_wealth_consulting?utm_source=qr&stkn=N256aXYzMzAxamR3"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://www.tiktok.com/@quinn_consult?_r=1&_t=ZT-99eXwwRCO6g"
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok
            </a>
          </div>
          <div className={styles.legalLinks}>
            <a href={PLAYBOOK_PATH}>Veteran Family Playbook</a>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-and-conditions">Terms &amp; Conditions</a>
          </div>
          <p className={styles.legal}>
            © {new Date().getFullYear()} Quinn Consulting. Peter Quinn, NPN 21677883, is an independent
            insurance broker in Mesa, Arizona. Coverage, rates, cash value, and living benefits depend on
            underwriting, state availability, and the issuing carrier. No premium, approval, or return is
            guaranteed. Indexed universal life is insurance, not an investment. This site is for
            informational purposes only and is not tax, legal, or financial advice. Quinn Consulting is not
            affiliated with or endorsed by the U.S. Department of Veterans Affairs or the U.S. government.
          </p>
        </div>
      </footer>

      {showSticky && (
        <div className={styles.sticky} data-booking-bar="">
          <a href="#review">Free coverage review</a>
          <a href="#schedule">Book a call</a>
        </div>
      )}
    </main>
  )
}
