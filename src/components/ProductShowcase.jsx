import { useState } from 'react'
import { motion } from 'framer-motion'

const navItems = [
  { label: 'Today', icon: 'dot' },
  { label: 'Sessions', icon: 'list' },
  { label: 'Insights', icon: 'bars' },
  { label: 'Blocklist', icon: 'shield' },
]

const week = [
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 3.75 },
  { day: 'Wed', hours: 1.5 },
  { day: 'Thu', hours: 4.25 },
  { day: 'Fri', hours: 2.0 },
  { day: 'Sat', hours: 0.75 },
  { day: 'Sun', hours: 1.25 },
]

const sessions = [
  { time: '9:02 AM', label: 'Spec for the export flow', length: '50 min', tag: 'Deep' },
  { time: '11:20 AM', label: 'Inbox triage', length: '20 min', tag: 'Shallow' },
  { time: '1:45 PM', label: 'Refactor billing module', length: '90 min', tag: 'Deep' },
  { time: '4:10 PM', label: 'Design review notes', length: '25 min', tag: 'Shallow' },
]

function NavGlyph({ icon, active }) {
  const cls = `h-4 w-4 ${active ? 'text-focus-500' : 'text-ink-faint dark:text-mist-soft'}`
  if (icon === 'dot')
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls}>
        <circle cx="12" cy="12" r="5" fill="currentColor" />
      </svg>
    )
  if (icon === 'list')
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls}>
        <path strokeLinecap="round" d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />
      </svg>
    )
  if (icon === 'bars')
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls}>
        <path strokeLinecap="round" d="M5 19V10M12 19V5M19 19v-7" />
      </svg>
    )
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
    </svg>
  )
}

export default function ProductShowcase() {
  const [activeNav, setActiveNav] = useState('Today')
  const [activeDay, setActiveDay] = useState(week[3])
  const maxHours = Math.max(...week.map((d) => d.hours))

  return (
    <section id="product" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-focus-500">
            The dashboard
          </span>
          <h2 className="mt-3 font-display font-semibold text-3xl sm:text-4xl tracking-tight">
            Everything you need, nothing you don't.
          </h2>
          <p className="mt-4 text-ink-soft dark:text-mist-soft leading-relaxed">
            One screen shows today's sessions, the week's shape, and what got blocked while you
            worked. This is the actual layout — try clicking a bar or a session row below.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-12 rounded-[1.75rem] border border-ink/8 dark:border-mist/10 bg-white dark:bg-void-raised shadow-[0_40px_100px_-40px_rgba(18,20,28,0.35)] dark:shadow-[0_40px_100px_-40px_rgba(0,0,0,0.7)] overflow-hidden"
        >
          <div className="grid md:grid-cols-[200px_1fr]">
            {/* sidebar */}
            <div className="border-b md:border-b-0 md:border-r border-ink/8 dark:border-mist/10 p-5 flex md:flex-col gap-1 overflow-x-auto thin-scroll">
              {navItems.map((item) => {
                const active = item.label === activeNav
                return (
                  <button
                    key={item.label}
                    onClick={() => setActiveNav(item.label)}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-focus-50 dark:bg-focus-700/20 text-ink dark:text-mist'
                        : 'text-ink-faint dark:text-mist-soft hover:bg-ink/5 dark:hover:bg-mist/5'
                    }`}
                  >
                    <NavGlyph icon={item.icon} active={active} />
                    {item.label}
                  </button>
                )
              })}

              <div className="hidden md:block mt-auto pt-6">
                <div className="rounded-xl bg-ink/[0.03] dark:bg-mist/[0.04] p-3">
                  <p className="text-[11px] font-medium text-ink-faint dark:text-mist-soft">
                    Distractions blocked today
                  </p>
                  <p className="mt-1 font-mono text-xl font-semibold text-ember-500">14</p>
                </div>
              </div>
            </div>

            {/* main panel */}
            <div className="p-5 sm:p-8">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display font-semibold text-lg">This week's focus</h3>
                <span className="text-xs text-ink-faint dark:text-mist-soft font-mono">sample data</span>
              </div>

              {/* interactive bar chart */}
              <div className="mt-6 flex items-end gap-3 sm:gap-4 h-36">
                {week.map((d) => {
                  const active = d.day === activeDay.day
                  return (
                    <button
                      key={d.day}
                      onClick={() => setActiveDay(d)}
                      className="group flex-1 flex flex-col items-center gap-2 h-full justify-end"
                      aria-label={`${d.day}: ${d.hours} hours of deep work`}
                    >
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${(d.hours / maxHours) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className={`w-full rounded-lg ${
                          active
                            ? 'bg-gradient-to-t from-focus-500 to-ember-500'
                            : 'bg-ink/10 dark:bg-mist/15 group-hover:bg-ink/20 dark:group-hover:bg-mist/25'
                        }`}
                      />
                      <span
                        className={`text-[11px] font-medium ${
                          active ? 'text-ink dark:text-mist' : 'text-ink-faint dark:text-mist-soft'
                        }`}
                      >
                        {d.day}
                      </span>
                    </button>
                  )
                })}
              </div>

              <p className="mt-3 text-sm text-ink-soft dark:text-mist-soft">
                <span className="font-mono font-semibold text-ink dark:text-mist">
                  {activeDay.hours.toFixed(2)}h
                </span>{' '}
                of protected focus on {activeDay.day}.
              </p>

              {/* session list — a real timeline, so timestamps double as order */}
              <div className="mt-7 border-t border-ink/8 dark:border-mist/10 pt-5">
                <h4 className="text-sm font-semibold mb-3">Today's sessions</h4>
                <ul className="space-y-1">
                  {sessions.map((s) => (
                    <li key={s.time}>
                      <div className="group flex items-center gap-4 rounded-xl px-3 py-2.5 -mx-3 hover:bg-ink/[0.03] dark:hover:bg-mist/[0.05] transition-colors">
                        <span className="w-16 shrink-0 font-mono text-xs text-ink-faint dark:text-mist-soft">
                          {s.time}
                        </span>
                        <span className="flex-1 text-sm text-ink dark:text-mist truncate">{s.label}</span>
                        <span
                          className={`hidden sm:inline text-[11px] font-medium px-2 py-0.5 rounded-full ${
                            s.tag === 'Deep'
                              ? 'bg-focus-50 dark:bg-focus-700/20 text-focus-600 dark:text-focus-200'
                              : 'bg-ink/5 dark:bg-mist/10 text-ink-faint dark:text-mist-soft'
                          }`}
                        >
                          {s.tag}
                        </span>
                        <span className="w-14 shrink-0 text-right font-mono text-xs text-ink-faint dark:text-mist-soft">
                          {s.length}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
