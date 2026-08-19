import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const SESSION_SECONDS = 25 * 60
const RADIUS = 92
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/**
 * FlowRing — the page's signature element.
 * A real, working 25-minute focus timer, not a decorative loop.
 * Clicking it starts an honest countdown; the ring fills at the same
 * rate the minutes actually pass. Nothing here is sped up for effect.
 */
function FlowRing() {
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setElapsed((e) => {
          if (e + 1 >= SESSION_SECONDS) {
            clearInterval(intervalRef.current)
            setRunning(false)
            return SESSION_SECONDS
          }
          return e + 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const progress = elapsed / SESSION_SECONDS
  const dashOffset = CIRCUMFERENCE * (1 - progress)
  const remaining = SESSION_SECONDS - elapsed
  const complete = elapsed >= SESSION_SECONDS

  const toggle = () => {
    if (complete) {
      setElapsed(0)
      setRunning(true)
      return
    }
    setRunning((r) => !r)
  }

  return (
    <div className="relative flex flex-col items-center">
      <button
        onClick={toggle}
        className="relative h-64 w-64 sm:h-72 sm:w-72 grid place-items-center rounded-full group focus-visible:outline-offset-8"
        aria-label={running ? 'Pause focus session' : 'Start a 25 minute focus session'}
      >
        {running && (
          <span className="absolute -inset-3 rounded-full bg-focus-400/20 blur-2xl animate-pulse-ring" />
        )}

        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
          <circle
            cx="100"
            cy="100"
            r={RADIUS}
            fill="none"
            strokeWidth="6"
            className="stroke-ink/8 dark:stroke-mist/10"
          />
          <defs>
            <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5B5FEF" />
              <stop offset="60%" stopColor="#7B7FFA" />
              <stop offset="100%" stopColor="#FF8A4C" />
            </linearGradient>
          </defs>
          <circle
            cx="100"
            cy="100"
            r={RADIUS}
            fill="none"
            stroke="url(#ringGradient)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 1s linear' }}
          />
        </svg>

        <div className="absolute flex flex-col items-center gap-2">
          <span className="font-mono text-4xl sm:text-5xl font-medium tabular-nums tracking-tight">
            {formatTime(complete ? 0 : remaining)}
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-ink-faint dark:text-mist-soft">
            {complete ? 'Session complete' : running ? 'In flow — tap to pause' : 'Tap to start focusing'}
          </span>
        </div>
      </button>

      <p className="mt-5 max-w-[15rem] text-center text-xs text-ink-faint dark:text-mist-soft">
        Real timer, not a mockup. This is the same ring that runs inside the app.
      </p>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-ink/10 dark:border-mist/15 px-3 py-1 text-xs font-medium text-ink-soft dark:text-mist-soft"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-focus-500" />
            Built by one person, in the open
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 font-display font-semibold text-4xl sm:text-6xl leading-[1.05] tracking-tight text-balance"
          >
            A quiet place to do your <span className="text-gradient">best work.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-lg text-lg text-ink-soft dark:text-mist-soft leading-relaxed"
          >
            FlowState times your deep work, mutes the apps that break it, and keeps a plain
            record of the hours you actually protected. No streak-shaming, no leaderboards.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              id="cta"
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full bg-ink dark:bg-mist text-paper dark:text-void px-6 py-3.5 text-sm font-semibold shadow-glow hover:opacity-90 transition-opacity"
            >
              Start your first session — free
            </a>
            <a
              href="#product"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft dark:text-mist-soft hover:text-ink dark:hover:text-mist transition-colors"
            >
              See the dashboard ↓
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 text-xs text-ink-faint dark:text-mist-soft"
          >
            Trusted by 50+ beta testers. No credit card. No fake logos below this line — promise.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto"
        >
          <div className="animate-drift">
            <div className="rounded-[2rem] border border-ink/8 dark:border-mist/10 bg-white/60 dark:bg-void-raised/60 backdrop-blur-xl p-8 sm:p-10 shadow-[0_30px_80px_-30px_rgba(18,20,28,0.25)] dark:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
              <FlowRing />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
