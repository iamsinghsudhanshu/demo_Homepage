import { motion } from 'framer-motion'

const features = [
  {
    title: 'One timer, honestly kept',
    body:
      'Start a session and FlowState tracks it start to finish — including the times you stopped early. Nothing gets rounded up to make your day look better.',
    glyph: 'ring',
  },
  {
    title: 'Blocks the obvious stuff',
    body:
      'You choose a short list of sites and apps to mute during a session. FlowState just enforces it — no AI guessing what counts as a distraction for you.',
    glyph: 'shield',
  },
  {
    title: 'A record, not a scoreboard',
    body:
      "Your week shows up as hours, not points. There's no streak to lose, no rank to fall in — just a plain log you can look back on.",
    glyph: 'chart',
  },
  {
    title: 'Works when you close the tab',
    body:
      'Sessions keep running in the background. Come back and FlowState will have logged exactly what happened while you were away — good or short.',
    glyph: 'window',
  },
]

function Glyph({ type }) {
  const common = 'h-5 w-5 text-focus-500'
  switch (type) {
    case 'ring':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}>
          <circle cx="12" cy="12" r="7.5" />
          <path strokeLinecap="round" d="M12 8v4l2.4 1.4" />
        </svg>
      )
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
          <path strokeLinecap="round" d="M9 12l2 2 4-4" />
        </svg>
      )
    case 'chart':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}>
          <path strokeLinecap="round" d="M5 19V10M12 19V5M19 19v-7" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}>
          <rect x="3.5" y="5" width="17" height="14" rx="2.2" />
          <path strokeLinecap="round" d="M3.5 9h17" />
        </svg>
      )
  }
}

export default function Features() {
  return (
    <section id="method" className="relative py-20 sm:py-28 border-t border-ink/8 dark:border-mist/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-focus-500">
            How it works
          </span>
          <h2 className="mt-3 font-display font-semibold text-3xl sm:text-4xl tracking-tight">
            Four small mechanics. That's the whole product.
          </h2>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-ink/8 dark:border-mist/10 bg-white/60 dark:bg-void-raised/60 p-6 sm:p-7 transition-shadow hover:shadow-[0_20px_50px_-25px_rgba(91,95,239,0.35)]"
            >
              <div className="h-10 w-10 rounded-xl bg-focus-50 dark:bg-focus-700/20 grid place-items-center">
                <Glyph type={f.glyph} />
              </div>
              <h3 className="mt-5 font-display font-semibold text-lg">{f.title}</h3>
              <p className="mt-2 text-sm text-ink-soft dark:text-mist-soft leading-relaxed">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
