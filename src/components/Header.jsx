import { useState } from 'react'
import { motion } from 'framer-motion'

function SunIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="4.2" />
      <path
        strokeLinecap="round"
        d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.55 1.55M17.85 17.85l1.55 1.55M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.55-1.55M17.85 6.15l1.55-1.55"
      />
    </svg>
  )
}

function MoonIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.2 14.6a8.4 8.4 0 1 1-10.8-10.8 6.7 6.7 0 0 0 10.8 10.8Z"
      />
    </svg>
  )
}

function MenuIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function CloseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

const links = [
  { label: 'Product', href: '#product' },
  { label: 'How it works', href: '#method' },
  { label: 'Pricing', href: '#pricing' },
]

export default function Header({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-ink/5 dark:border-mist/10 bg-paper/80 dark:bg-void/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 font-display font-semibold text-lg tracking-tight">
          <span className="relative flex h-6 w-6 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-ember-fade opacity-90" />
            <span className="absolute inset-[3px] rounded-full bg-paper dark:bg-void" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-focus-500" />
          </span>
          FlowState
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-soft dark:text-mist-soft">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink dark:hover:text-mist transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-9 w-9 grid place-items-center rounded-full border border-ink/10 dark:border-mist/15 text-ink-soft dark:text-mist-soft hover:text-focus-500 hover:border-focus-400/50 transition-colors"
          >
            {theme === 'dark' ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
          </button>

          <a
            href="#cta"
            className="hidden sm:inline-flex items-center rounded-full bg-ink dark:bg-mist text-paper dark:text-void px-4 py-2 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Start a session
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden h-9 w-9 grid place-items-center rounded-full border border-ink/10 dark:border-mist/15"
          >
            {open ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <motion.nav
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="md:hidden border-t border-ink/5 dark:border-mist/10 px-5 py-4 flex flex-col gap-4 text-sm font-medium bg-paper dark:bg-void"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-ink-soft dark:text-mist-soft">
              {l.label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => setOpen(false)}
            className="inline-flex justify-center rounded-full bg-ink dark:bg-mist text-paper dark:text-void px-4 py-2.5 font-semibold"
          >
            Start a session
          </a>
        </motion.nav>
      )}
    </header>
  )
}
