import { motion } from 'framer-motion'

const included = [
  'Unlimited focus sessions',
  'Weekly hours log',
  'Up to 10 blocked sites or apps',
  'Export your data as CSV, any time',
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-20 sm:py-28 border-t border-ink/8 dark:border-mist/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[1fr_1.1fr] gap-12 items-center"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-focus-500">Pricing</span>
            <h2 className="mt-3 font-display font-semibold text-3xl sm:text-4xl tracking-tight">
              Free during the beta. That's not a trick.
            </h2>
            <p className="mt-4 text-ink-soft dark:text-mist-soft leading-relaxed max-w-md">
              FlowState is pre-launch. Every current user is here because they replied to a
              tweet or a friend sent this page — that's the honest size of things right now.
              A paid plan is planned once the core product earns it, with a heads-up before
              anything changes for people already using it.
            </p>
          </div>

          <div className="rounded-2xl border border-ink/8 dark:border-mist/10 bg-white dark:bg-void-raised p-7 sm:p-9 shadow-[0_30px_80px_-40px_rgba(18,20,28,0.3)] dark:shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]">
            <div className="flex items-baseline gap-2">
              <span className="font-display font-semibold text-4xl">$0</span>
              <span className="text-sm text-ink-faint dark:text-mist-soft">/ during beta</span>
            </div>
            <ul className="mt-6 space-y-3">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-soft dark:text-mist-soft">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 mt-0.5 shrink-0 text-focus-500">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#top"
              className="mt-7 block text-center rounded-full bg-ink dark:bg-mist text-paper dark:text-void px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Start your first session
            </a>
            <p className="mt-3 text-center text-xs text-ink-faint dark:text-mist-soft">
              50+ beta testers so far. No card, no auto-upgrade.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
