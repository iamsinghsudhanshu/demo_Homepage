import { AnimatePresence, motion } from 'framer-motion'
import { useKonami } from '../hooks/useKonami'

const footerLinks = [
  { label: 'Product', href: '#product' },
  { label: 'How it works', href: '#method' },
  { label: 'Pricing', href: '#pricing' },
]

/**
 * Two easter eggs live here, both intentionally quiet:
 * 1. A hover secret on the tiny dot next to the copyright line —
 *    it only reveals itself on hover/focus, never announced.
 * 2. The real Konami code (↑ ↑ ↓ ↓ ← → ← → B A), which unlocks a
 *    short honest note from the person who builds FlowState.
 */
export default function EasterEgg() {
  const { unlocked, reset } = useKonami()

  return (
    <footer className="relative border-t border-ink/8 dark:border-mist/10 py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5 font-display font-semibold text-sm">
          <span className="relative flex h-5 w-5 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-ember-fade opacity-90" />
            <span className="absolute inset-[2.5px] rounded-full bg-paper dark:bg-void" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-focus-500" />
          </span>
          FlowState
        </div>

        <nav className="flex items-center gap-6 text-sm text-ink-faint dark:text-mist-soft">
          {footerLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink dark:hover:text-mist transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <p className="group relative flex items-center gap-1.5 text-xs text-ink-faint dark:text-mist-soft cursor-default">
          © {new Date().getFullYear()} FlowState. Made by one tired developer.
          <span
            tabIndex={0}
            aria-label="hidden note"
            className="h-1.5 w-1.5 rounded-full bg-ink/15 dark:bg-mist/20 outline-none group-hover:bg-focus-500 focus-visible:bg-focus-500 transition-colors"
          />
          <span className="pointer-events-none absolute bottom-full right-0 mb-2 w-48 rounded-lg bg-ink dark:bg-mist text-paper dark:text-void text-[11px] leading-relaxed px-3 py-2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all">
            try ↑ ↑ ↓ ↓ ← → ← → B A somewhere on this page
          </span>
        </p>
      </div>

      <AnimatePresence>
        {unlocked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] grid place-items-center bg-ink/60 dark:bg-void/80 backdrop-blur-sm px-5"
            onClick={reset}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-sm rounded-2xl bg-paper dark:bg-void-raised border border-ink/10 dark:border-mist/15 p-7 text-center shadow-2xl"
            >
              <span className="text-3xl">🐣</span>
              <h3 className="mt-3 font-display font-semibold text-lg">You found the flow state.</h3>
              <p className="mt-2 text-sm text-ink-soft dark:text-mist-soft leading-relaxed">
                Genuinely, thank you for reading the footer closely enough to try this. That's
                the same kind of attention this whole product is trying to protect.
              </p>
              <button
                onClick={reset}
                className="mt-5 inline-flex items-center rounded-full bg-ink dark:bg-mist text-paper dark:text-void px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Back to work
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  )
}
