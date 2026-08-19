import { useEffect, useRef, useState } from 'react'

const CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

export function useKonami() {
  const [unlocked, setUnlocked] = useState(false)
  const progress = useRef(0)

  useEffect(() => {
    const handler = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      const expected = CODE[progress.current]

      if (key === expected) {
        progress.current += 1
        if (progress.current === CODE.length) {
          setUnlocked(true)
          progress.current = 0
        }
      } else {
        progress.current = key === CODE[0] ? 1 : 0
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return { unlocked, reset: () => setUnlocked(false) }
}
