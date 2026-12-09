'use client'

import Image from 'next/image'
import SiteNav from '../components/SiteNav'
import styles from './home.module.css'
import SectionVideo from '../components/SectionVideo'
import HighIncomeCTA from '../components/HighIncomeCTA'
import ClusterLinks from '../components/seo/ClusterLinks'

import { BOOKING_URL } from '../lib/booking'
import BookingEmbed from '../components/BookingEmbed'

function CtaButton({
  label = 'Book a free call',
  className = '',
}: {
  label?: string
  className?: string
}) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block font-bold text-base md:text-lg px-8 md:px-10 py-4 md:py-5 rounded-xl transition-all active:scale-[0.98] text-center bg-[#C9A84C] text-[#0A1428] hover:bg-[#E8C97A] shadow-2xl shadow-[#C9A84C]/30 ${className}`}
    >
      {label}
    </a>
  )
}

function RepeatCta() {
  return (
    <section className="relative max-w-4xl mx-auto px-6 py-8 z-10 text-center">
      <p className="text-[#A9B6CE] text-lg md:text-xl max-w-2xl mx-auto mb-5 leading-relaxed">
        Talk with a licensed insurance broker about protecting your family and planning your future.
      </p>
      <CtaButton />
    </section>
  )
}

const livingBenefits = [
  {
    title: 'Critical Illness',
    body: 'If you are diagnosed with a covered critical illness, a living benefit may be available while you are living. What is paid depends on the policy and the issuing carrier.',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21C12 21 4 14.5 4 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8 2.5C20 14.5 12 21 12 21z" />
        <path d="M12 9v5M9.5 11.5h5" />
      </svg>
    ),
  },
  {
    title: 'Chronic Illness',
    body: 'If a covered chronic illness limits daily activities, a living benefit may help with income. Availability depends on the policy and the issuing carrier.',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h4l2 5 4-10 2 5h6" />
      </svg>
    ),
  },
  {
    title: 'Terminal Illness',
    body: 'Access your death benefit early, on your own terms.',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: 'Disability',
    body: 'If a covered injury or illness keeps you from working, disability coverage is designed to help replace income. Benefits depend on the policy and the issuing carrier.',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
    ),
  },
]

const products = [
  {
    title: 'Term Life',
    body: 'Protection for a set number of years if your family depends on your income. Some policies can include a living benefit for a covered critical illness. What is included depends on the policy and the issuing carrier.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l7 3v6c0 4-3 7-7 8-4-1-7-4-7-8V6l7-3z" />
      </svg>
    ),
  },
  {
    title: 'I.U.L.',
    body: 'Indexed Universal Life (I.U.L.) can build tax-advantaged cash value linked to a market index. The design helps protect against market losses. Guarantees depend on the policy and the issuing carrier.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l5-5 4 4 8-8" />
        <path d="M16 8h4v4" />
      </svg>
    ),
  },
  {
    title: 'Mortgage Protection',
    body: 'Mortgage protection is designed to help cover the mortgage if you die or have a covered serious illness. Whether a benefit is paid depends on the policy and the issuing carrier.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10l9-7 9 7" />
        <path d="M5 9v11h14V9" />
        <path d="M10 20v-6h4v6" />
      </svg>
    ),
  },
  {
    title: 'Whole Life',
    body: 'Whole life can build cash value you may borrow against or leave to your family. Guarantees depend on the policy and the issuing carrier.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3 6 6 .9-4.5 4.3 1.1 6.3L12 16.8 6.4 19.5l1.1-6.3L3 8.9 9 8z" />
      </svg>
    ),
  },
  {
    title: 'Disability Income',
    body: 'If a covered injury or illness keeps you from working, disability income coverage is designed to help replace part of your paycheck. Benefits depend on the policy and the issuing carrier.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="12" rx="2" />
        <path d="M3 11h18M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
    ),
  },
]

const objections = [
  {
    q: 'Is there a consultation fee?',
    a: 'There is no charge for the initial consultation.',
  },
  {
    q: 'What happens on the call?',
    a: 'We discuss your goals, review your questions, and consider useful next steps. You decide whether to move forward.',
  },
  {
    q: 'How long does it take?',
    a: 'Plan for 30 minutes, at a time that works for you.',
  },
]

export default function Home() {
  return (
    <main className={`${styles.home} min-h-screen bg-[#0A1428] text-white font-sans overflow-hidden pb-24 md:pb-0`}>
      {/* gold glow top */}
      <div className="absolute top-0 left-0 right-0 h-[620px] bg-gradient-to-b from-[#C9A84C]/12 to-transparent pointer-events-none" />

      {/* NAV */}
      <SiteNav />

      {/* HERO */}
      <section className={`${styles.hero} relative max-w-4xl mx-auto px-6 pt-10 md:pt-14 pb-20 text-center z-10`}>
        <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 border border-[#C9A84C]/30 text-[#E8C97A] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 bg-[#C9A84C] rounded-full animate-pulse" />
          Independent insurance · Personal guidance
        </div>

        <h1 className="text-4xl md:text-6xl font-display leading-[1.04] tracking-wide mb-7">
          Protect what matters.{' '}
          <span className="text-[#C9A84C]">Plan for what’s next.</span>
        </h1>

        <p className="text-lg md:text-2xl text-[#A9B6CE] max-w-2xl mx-auto leading-relaxed mb-4">
          Personal guidance on life insurance and living benefits.
          Work directly with Peter Quinn to understand your options.
        </p>

        <p className="text-lg md:text-2xl text-white max-w-2xl mx-auto leading-relaxed mb-8">
          Talk with a licensed insurance broker about protecting your family and planning your future.
        </p>
        <div className={styles.heroActions}>
          <CtaButton />
        </div>
        <p className="text-sm text-[#7B8AA6] mt-5">A complimentary 30 minute conversation. No obligation.</p>
      </section>

      {/* WHO I AM */}
      <section className={`${styles.about} relative max-w-4xl mx-auto px-6 py-14 z-10`}>
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 md:gap-10 items-center md:items-start">
          <div className="flex-shrink-0">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden ring-2 ring-[#C9A84C]/40 shadow-2xl shadow-[#C9A84C]/10">
              <Image
                src="/Peter.Quinn.png"
                alt="Peter Quinn. A personal approach."
                fill
                sizes="(min-width: 768px) 20rem, 16rem"
                className="object-cover"
                priority
              />
            </div>
          </div>
          <div className="text-center md:text-left">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C9A84C] font-bold">Meet your broker</span>
            <h2 className="font-display text-3xl md:text-4xl tracking-wide mt-3 mb-5">
              Peter Quinn. A personal approach.
            </h2>
            <p className="text-[#A9B6CE] text-base md:text-lg leading-relaxed mb-4">
              Based in <span className="text-white font-medium">Mesa, Arizona</span>, I work with the{' '}
              <span className="text-white font-medium">Alliance Group Living Benefits IMO</span>. I’m{' '}
              <span className="text-white font-medium">an independent insurance broker</span>, with access to multiple companies. I compare{' '}
              <span className="text-[#C9A84C] font-semibold">30+ carriers</span> to help you explore coverage around your priorities.
            </p>
            <p className="text-[#A9B6CE] text-base md:text-lg leading-relaxed mb-4">
              Licensed in Arizona, South Carolina, Virginia, Ohio, and Michigan.
            </p>
            <p className="text-[#A9B6CE] text-base md:text-lg leading-relaxed">
              We start with your family, your existing coverage, and what you want to achieve. Then we talk through the options together.
            </p>
          </div>
        </div>

        {/* Intro video, autoplays as it scrolls into view, tap for sound */}
        <SectionVideo />
      </section>

      <section className="relative max-w-4xl mx-auto px-6 py-10 z-10">
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-12">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C9A84C] font-bold">Why I do this</span>
          <h2 className="font-display text-3xl md:text-4xl tracking-wide mt-3 mb-5">This work is personal.</h2>
          <p className="text-[#A9B6CE] text-base md:text-lg leading-relaxed mb-4">
            I am a dad, and I work in special education. I have volunteered with the Paralyzed Veterans of America since I was 16. My father, also named Peter Quinn, is a quadriplegic wounded veteran.
          </p>
          <p className="text-[#A9B6CE] text-base md:text-lg leading-relaxed">
            That is why I sit down with families and talk about protection that can be there while you are living, not only after you are gone.
          </p>
        </div>
      </section>

      <RepeatCta />

      <section className={styles.pathways} aria-label="Find your next step">
        <div className={styles.pathwayIntro}>
          <span>START WITH WHAT MATTERS TO YOU</span>
          <h2>Find your next step.</h2>
        </div>
        <div className={styles.pathwayGrid}>
          <a href="#living-benefits">
            <span>01 / PROTECT YOUR FAMILY</span>
            <h3>Coverage for real life.</h3>
            <p>Explore living benefits and protection for your family, home, and income.</p>
            <strong>Explore protection ↓</strong>
          </a>
          <a href="/high-income-strategy">
            <span>02 / PLAN YOUR NEXT CHAPTER</span>
            <h3>Build your wealth strategy.</h3>
            <p>Earning $150k+? Start with the High Income Strategy Assessment.</p>
            <strong>Take the assessment →</strong>
          </a>
          <a href="/iul">
            <span>03 / GET INFORMED</span>
            <h3>Understand your options.</h3>
            <p>Read the IUL guide, compare retirement options, and bring your questions.</p>
            <strong>Browse the guides →</strong>
          </a>
        </div>
      </section>

      {/* HIGH INCOME DOORWAY, routes the right people into the dedicated funnel */}
      <HighIncomeCTA className={styles.wealth} />

      {/* LIVING BENEFITS, green accents */}
      <section id="living-benefits" className={`${styles.benefits} relative max-w-5xl mx-auto px-6 py-16 z-10`}>
        <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-[#22C55E]/8 to-transparent pointer-events-none rounded-3xl" />
        <div className="relative text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#4ADE80] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5">
            The Living Benefit
          </span>
          <h2 className="font-display text-4xl md:text-5xl tracking-wide mb-4">
            Protection for <span className="text-[#4ADE80]">the life you’re living.</span>
          </h2>
          <p className="text-white text-lg md:text-xl font-semibold max-w-2xl mx-auto mb-2">
            Understand the living benefits available with your coverage.
          </p>
          <p className="text-[#A9B6CE] text-lg max-w-2xl mx-auto">
            We’ll review how your policy works, what it includes, and where you may want additional protection.
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-5">
          {livingBenefits.map((b) => (
            <div
              key={b.title}
              className="bg-[#22C55E]/[0.04] border border-[#22C55E]/20 rounded-2xl p-7 hover:border-[#22C55E]/50 hover:bg-[#22C55E]/[0.07] transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-[#22C55E]/10 border border-[#22C55E]/25 text-[#4ADE80] flex items-center justify-center mb-5">
                {b.icon}
              </div>
              <h3 className="font-display text-2xl tracking-wide mb-2">{b.title}</h3>
              <p className="text-[#A9B6CE] text-sm leading-relaxed">{b.body}</p>
            </div>
          ))}
        </div>

      </section>

      <RepeatCta />

      {/* PRODUCTS */}
      <section className={`${styles.products} relative max-w-6xl mx-auto px-6 py-16 z-10`}>
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C9A84C] font-bold">What I Offer</span>
          <h2 className="font-display text-4xl md:text-5xl tracking-wide mt-3 mb-4">Explore your coverage options.</h2>
          <p className="text-[#A9B6CE] text-lg max-w-2xl mx-auto">
            From your first policy to a broader strategy, start with the priorities that matter to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p) => (
            <div
              key={p.title}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#C9A84C]/40 hover:bg-white/[0.05] transition-all"
            >
              <div className="w-11 h-11 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 text-[#C9A84C] flex items-center justify-center mb-4">
                {p.icon}
              </div>
              <h3 className="font-display text-2xl tracking-wide mb-2">{p.title}</h3>
              <p className="text-[#8FA0BE] text-sm leading-relaxed mb-4">{p.body}</p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-bold text-sm px-4 py-2 rounded-lg bg-[#C9A84C] text-[#0A1428] hover:bg-[#E8C97A]"
              >
                Book a free call
              </a>
            </div>
          ))}
        </div>
      </section>

      <RepeatCta />

      <section className={`${styles.process} relative mx-auto`} aria-labelledby="process-title">
        <div className={styles.pathwayIntro}>
          <span>WORKING TOGETHER</span>
          <h2 id="process-title">Thoughtful guidance. Clear next steps.</h2>
        </div>
        <div className={styles.processGrid}>
          <div><span>01</span><h3>Start with a conversation.</h3><p>Tell me about your family, your priorities, and the questions you want to answer.</p></div>
          <div><span>02</span><h3>Understand your options.</h3><p>We’ll review your existing coverage and discuss options in language that makes sense.</p></div>
          <div><span>03</span><h3>Choose your next step.</h3><p>Take the time you need to decide. When you’re ready, I’ll help you move forward.</p></div>
        </div>
      </section>

      {/* OBJECTION CRUSHER */}
      <section className={`${styles.faq} relative max-w-5xl mx-auto px-6 py-16 z-10`}>
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C9A84C] font-bold">Before we meet</span>
          <h2 className="font-display text-4xl md:text-5xl tracking-wide mt-3">A few things to know.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {objections.map((o) => (
            <div key={o.q} className="bg-white/[0.03] border border-white/10 rounded-2xl p-7 hover:border-[#C9A84C]/40 transition-all">
              <h3 className="font-display text-2xl tracking-wide text-[#E8C97A] mb-3">{o.q}</h3>
              <p className="text-[#A9B6CE] text-base leading-relaxed">{o.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={`${styles.closing} relative max-w-4xl mx-auto px-6 py-16 z-10`}>
        <div className="bg-white/[0.03] border border-[#C9A84C]/30 rounded-3xl p-9 md:p-16 text-center">
          <h2 className="font-display text-4xl md:text-6xl tracking-wide leading-[1.05] mb-6">
            Your next chapter starts <span className="text-[#C9A84C]">with a conversation.</span>
          </h2>
          <p className="text-[#A9B6CE] text-lg md:text-xl max-w-2xl mx-auto mb-9">
            Bring your questions about coverage, your family, or your longer-term plans.
            We’ll take the time to understand what matters to you.
          </p>
          <CtaButton />
          <p className="text-sm text-[#7B8AA6] mt-5">30 minutes · Complimentary · No obligation</p>
        </div>
      </section>

      <section id="schedule" className={styles.scheduling} aria-labelledby="scheduling-title">
        <div className={styles.pathwayIntro}>
          <span>LET’S TALK</span>
          <h2 id="scheduling-title">Choose a time that works for you.</h2>
          <p>A complimentary 30-minute conversation about your priorities and next steps.</p>
        </div>
        <BookingEmbed url={BOOKING_URL} />
      </section>

      {/* FOOTER */}
      <footer className="relative border-t border-white/10 py-12 px-6 text-center z-10">
        <ClusterLinks />
        <p className="font-display text-2xl tracking-wide mb-1">
          Quinn <span className="text-[#C9A84C]">Consulting</span>
        </p>
        <p className="text-[#7B8AA6] text-xs uppercase tracking-[0.2em] mb-5">Mesa, Arizona</p>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[11px] uppercase tracking-widest text-[#8FA0BE] mb-6">
          <span>Family Protection</span>
          <span className="text-[#C9A84C]">·</span>
          <span>Living Benefits</span>
          <span className="text-[#C9A84C]">·</span>
          <span>Wealth Strategy</span>
        </div>
        <p className="text-[#7B8AA6] text-xs mb-3">Licensed Independent Broker · Alliance Group</p>
        <p className="text-[#7B8AA6] text-xs leading-relaxed mb-2">
          Licensed in Arizona, South Carolina, Virginia, Ohio, and Michigan.
        </p>
        <p className="text-[#7B8AA6] text-xs leading-relaxed mb-6">NPN 21677883</p>
        <div className="flex items-center justify-center gap-5 text-sm mb-6">
          <a
            href="https://www.instagram.com/quinn_wealth_consulting?utm_source=qr&stkn=N256aXYzMzAxamR3"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D6BD72] hover:text-white transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://www.tiktok.com/@quinn_consult?_r=1&_t=ZT-99eXwwRCO6g"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D6BD72] hover:text-white transition-colors"
          >
            TikTok
          </a>
        </div>
        <div className="flex items-center justify-center gap-4 text-xs mb-6">
          <a href="/privacy-policy" className="text-[#D6BD72] hover:text-white underline underline-offset-4">Privacy Policy</a>
          <span className="text-[#4ADE80]">·</span>
          <a href="/terms-and-conditions" className="text-[#D6BD72] hover:text-white underline underline-offset-4">Terms &amp; Conditions</a>
        </div>
        <p className="text-[#5E6E8A] text-xs max-w-lg mx-auto leading-relaxed">
          © {new Date().getFullYear()} Quinn Consulting. For informational purposes only. Not financial, tax, or legal
          advice. Insurance products and benefits are subject to suitability, eligibility, and licensing requirements.
        </p>
      </footer>

      {/* MOBILE STICKY CTA */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden z-50 bg-[#0A1428]/95 backdrop-blur border-t border-[#C9A84C]/30 p-3">
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-[#C9A84C] text-[#0A1428] font-bold text-center py-4 rounded-xl active:scale-[0.98] transition-transform"
        >
          Book a free call
        </a>
      </div>
    </main>
  )
}
