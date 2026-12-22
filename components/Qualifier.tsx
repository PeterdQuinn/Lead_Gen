'use client'

import { useEffect, useId, useRef, useState } from 'react'
import {
  AGE_BRACKETS,
  LICENSED_STATES_LINE,
  PROTECT_GOALS,
  PROTECT_SERVICE,
  TEAM_INTERESTS,
  TEAM_ROLES,
  US_STATES,
  type QualifierResult,
  type Track,
} from '../lib/veterans'
import styles from '../app/home.module.css'

type ChoiceStep = {
  kind: 'choice'
  key: 'serviceStatus' | 'goal' | 'ageBracket' | 'role' | 'interest'
  prompt: string
  hint: string
  options: readonly string[]
}

type StateStep = {
  kind: 'state'
  prompt: string
  hint: string
}

type Step = ChoiceStep | StateStep

const PROTECT_STEPS: Step[] = [
  {
    kind: 'choice',
    key: 'serviceStatus',
    prompt: 'Which describes you?',
    hint: 'Four quick questions. This does not submit an application.',
    options: PROTECT_SERVICE,
  },
  {
    kind: 'choice',
    key: 'goal',
    prompt: 'What do you want help with first?',
    hint: 'Peter will start the call here. He can still walk through the other options.',
    options: PROTECT_GOALS,
  },
  {
    kind: 'choice',
    key: 'ageBracket',
    prompt: 'What is your age bracket?',
    hint: 'Used only to prepare the conversation. It is not a quote.',
    options: AGE_BRACKETS,
  },
  {
    kind: 'state',
    prompt: 'Which state do you live in?',
    hint: `Peter is licensed in ${LICENSED_STATES_LINE}. If he cannot discuss coverage where you live, he will say so on the call.`,
  },
]

const TEAM_STEPS: Step[] = [
  {
    kind: 'choice',
    key: 'role',
    prompt: 'Which describes you?',
    hint: 'This path is for veterans and military spouses interested in the team.',
    options: TEAM_ROLES,
  },
  {
    kind: 'choice',
    key: 'interest',
    prompt: 'What are you interested in?',
    hint: 'Income, appointments, and production results are not guaranteed.',
    options: TEAM_INTERESTS,
  },
  {
    kind: 'state',
    prompt: 'Which state do you live in?',
    hint: `Peter is licensed in ${LICENSED_STATES_LINE}. He will tell you whether he can bring you onto the team from where you live.`,
  },
]

function stepsFor(track: Track): Step[] {
  return track === 'protect' ? PROTECT_STEPS : TEAM_STEPS
}

function isService(value: string): value is (typeof PROTECT_SERVICE)[number] {
  return (PROTECT_SERVICE as readonly string[]).includes(value)
}
function isGoal(value: string): value is (typeof PROTECT_GOALS)[number] {
  return (PROTECT_GOALS as readonly string[]).includes(value)
}
function isAge(value: string): value is (typeof AGE_BRACKETS)[number] {
  return (AGE_BRACKETS as readonly string[]).includes(value)
}
function isRole(value: string): value is (typeof TEAM_ROLES)[number] {
  return (TEAM_ROLES as readonly string[]).includes(value)
}
function isInterest(value: string): value is (typeof TEAM_INTERESTS)[number] {
  return (TEAM_INTERESTS as readonly string[]).includes(value)
}

export default function Qualifier({
  launch,
  onComplete,
}: {
  launch: { track: Track; id: number } | null
  onComplete: (result: QualifierResult) => void
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const controlsRef = useRef<HTMLDivElement>(null)
  const firstFocus = useRef(true)
  const stateFieldId = useId()
  const [phase, setPhase] = useState<'choose' | 'questions' | 'done'>('choose')
  const [track, setTrack] = useState<Track | null>(null)
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [stateName, setStateName] = useState('')

  useEffect(() => {
    if (!launch) return
    setPhase('questions')
    setTrack(launch.track)
    setStepIndex(0)
    setAnswers({})
    setStateName('')
  }, [launch])

  useEffect(() => {
    if (firstFocus.current) {
      firstFocus.current = false
      return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    controlsRef.current?.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'center',
    })
    headingRef.current?.focus({ preventScroll: true })
  }, [phase, stepIndex, track])

  function reset() {
    setPhase('choose')
    setTrack(null)
    setStepIndex(0)
    setAnswers({})
    setStateName('')
  }

  function begin(next: Track) {
    setTrack(next)
    setPhase('questions')
    setStepIndex(0)
    setAnswers({})
    setStateName('')
  }

  function finish(nextAnswers: Record<string, string>, nextTrack: Track) {
    const state = nextAnswers.state
    if (!state) return
    if (nextTrack === 'protect') {
      const serviceStatus = nextAnswers.serviceStatus
      const goal = nextAnswers.goal
      const ageBracket = nextAnswers.ageBracket
      if (!serviceStatus || !goal || !ageBracket) return
      if (!isService(serviceStatus) || !isGoal(goal) || !isAge(ageBracket)) return
      setPhase('done')
      onComplete({ track: 'protect', serviceStatus, goal, ageBracket, state })
      return
    }
    const role = nextAnswers.role
    const interest = nextAnswers.interest
    if (!role || !interest) return
    if (!isRole(role) || !isInterest(interest)) return
    setPhase('done')
    onComplete({ track: 'team', role, interest, state })
  }

  const steps = track ? stepsFor(track) : []
  const step = steps[stepIndex]
  const progress = steps.length ? Math.round(((stepIndex + 1) / steps.length) * 100) : 0

  return (
    <div className={styles.qualifierCard}>
      <p className={styles.kicker}>60-second qualifier</p>
      <h2 ref={headingRef} tabIndex={-1} id="qualifier-title">
        {phase === 'choose' && 'Two paths. About a minute.'}
        {phase === 'questions' && step?.prompt}
        {phase === 'done' && (track === 'protect' ? 'One step left.' : 'Your call brief is ready.')}
      </h2>

      {phase === 'choose' && (
        <>
          <p className={styles.note}>
            Tell Peter whether you want family coverage or a conversation about joining the team.
            Family coverage ends at your free review. Team opens his booking calendar.
          </p>
          <div className={styles.choose}>
            <button type="button" className={styles.track} onClick={() => begin('protect')}>
              <small>Protect</small>
              <strong>Family coverage</strong>
              <span>SGLI, VGLI, mortgage protection, living benefits, or IUL.</span>
            </button>
            <button type="button" className={styles.track} onClick={() => begin('team')}>
              <small>Team</small>
              <strong>Join the practice</strong>
              <span>Veterans and military spouses exploring a flexible career.</span>
            </button>
          </div>
        </>
      )}

      {phase === 'questions' && step && (
        <div aria-live="polite">
          <p className={styles.stepCount}>
            Question {stepIndex + 1} of {steps.length}
            {track === 'protect' ? ' · Family coverage' : ' · Team'}
          </p>
          <div className={styles.progress} aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </div>
          <p className={styles.note}>{step.hint}</p>

          <div ref={controlsRef}>
          {step.kind === 'choice' ? (
            <div className={styles.choices}>
              {step.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={styles.choice}
                  onClick={() => {
                    const next = { ...answers, [step.key]: option }
                    setAnswers(next)
                    if (stepIndex < steps.length - 1) setStepIndex(stepIndex + 1)
                  }}
                >
                  {option}
                  <span aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          ) : (
            <form
              className={styles.stateForm}
              onSubmit={(event) => {
                event.preventDefault()
                if (!track || !stateName) return
                finish({ ...answers, state: stateName }, track)
              }}
            >
              <label htmlFor={stateFieldId}>State</label>
              <select
                id={stateFieldId}
                className={styles.select}
                value={stateName}
                required
                onChange={(event) => setStateName(event.target.value)}
              >
                <option value="">Select your state</option>
                {US_STATES.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              <button type="submit" className={styles.button} disabled={!stateName}>
                {!stateName
                  ? 'Select your state to continue'
                  : track === 'protect'
                    ? 'Continue to my free review'
                    : 'See the call brief and book'}
              </button>
            </form>
          )}

          <button type="button" className={styles.ghost} onClick={() => (stepIndex === 0 ? reset() : setStepIndex(stepIndex - 1))}>
            Back
          </button>
          </div>
        </div>
      )}

      {phase === 'done' && (
        <>
          <p className={styles.note}>
            {track === 'protect'
              ? 'Your answers are filled in on the review form. Add how Peter can reach you and send it.'
              : `The scheduling section has a short brief of what the 30 minutes will cover, the embedded
            calendar, and a button that opens Peter’s weekday schedule in its own window.`}
          </p>
          <div className={styles.doneActions}>
            <a className={styles.button} href={track === 'protect' ? '#review' : '#schedule'}>
              {track === 'protect' ? 'Finish my free review' : 'Go to the calendar'}
            </a>
            <button type="button" className={styles.ghost} onClick={reset}>
              Start over
            </button>
          </div>
        </>
      )}
    </div>
  )
}
