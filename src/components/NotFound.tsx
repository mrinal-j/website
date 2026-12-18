import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Navbar } from '~/components/Navbar'
import styles from './NotFound.module.css'

/* ------------------------------------------------------------
   Page not found: a three reel slot machine that spins through
   the About page photos and lands on 4, 0, 4, each number cut
   out of a photo. The reels are decoration only (hidden from
   screen readers); the label, headline and buttons are plain
   text that never moves. With reduced motion turned on, the
   reels skip the spin and show 404 straight away.
   ------------------------------------------------------------ */

const PHOTOS = Array.from(
  { length: 28 },
  (_, i) => `/images/about-photo-${String(i + 1).padStart(2, '0')}.webp`,
)
const DIGITS = ['4', '0', '4']
/** Photos that fly past before each reel lands. */
const SPIN_CELLS = 14

const shuffle = <T,>(list: T[]) =>
  list
    .map((v) => [Math.random(), v] as const)
    .sort((a, b) => a[0] - b[0])
    .map(([, v]) => v)

const prefersStill = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function NotFound() {
  // Each reel is a list of photos; the last one is the photo inside its number.
  // The first render is fixed (no randomness) so server and browser agree.
  const [strips, setStrips] = useState<string[][]>(() =>
    DIGITS.map((_, i) => [PHOTOS[i * 9]]),
  )
  const [spinId, setSpinId] = useState(0)
  const stripRefs = useRef<(HTMLDivElement | null)[]>([])
  const spinning = useRef(false)

  const spin = useCallback(() => {
    if (spinning.current) return
    spinning.current = true
    const still = prefersStill()
    setStrips((prev) =>
      prev.map((strip) => {
        const current = strip[strip.length - 1]
        const others = shuffle(PHOTOS.filter((p) => p !== current))
        if (still) return [others[0]]
        return [current, ...others.slice(1, SPIN_CELLS + 1), others[0]]
      }),
    )
    setSpinId((n) => n + 1)
  }, [])

  // Runs before the browser paints the new strips, so they never flash
  // at the wrong position.
  useLayoutEffect(() => {
    if (spinId === 0) return
    const still = prefersStill()
    let longest = 0
    stripRefs.current.forEach((el, i) => {
      if (!el) return
      el.style.transition = 'none'
      el.style.transform = 'translateY(0)'
      if (still) return
      void el.offsetHeight // lock in the start position before animating
      const cells = el.children.length
      const seconds = 1.4 + i * 0.45
      longest = Math.max(longest, seconds)
      el.style.transition = `transform ${seconds}s cubic-bezier(.2,.75,.25,1.04)`
      el.style.transform = `translateY(-${((cells - 1) / cells) * 100}%)`
    })
    const done = window.setTimeout(() => {
      spinning.current = false
    }, longest * 1000)
    return () => window.clearTimeout(done)
  }, [spinId])

  // First spin shortly after the page opens.
  useEffect(() => {
    const t = window.setTimeout(spin, 300)
    return () => window.clearTimeout(t)
  }, [spin])

  // On the live site the saved 404 page starts up at /404 (see routes/404.tsx).
  // Once it has loaded, show the address the visitor actually typed again.
  useEffect(() => {
    const w = window as typeof window & { __notFoundUrl?: string }
    const real = w.__notFoundUrl
    if (!real) return
    const t = window.setTimeout(() => {
      delete w.__notFoundUrl
      window.history.replaceState(window.history.state, '', real)
    }, 0)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <>
      <title>Page not found | Mrinal Jadhav</title>
      <meta name="robots" content="noindex" />
      <Navbar alwaysVisible />
      <main className={styles.page}>
        <div className={styles.machine} aria-hidden="true">
          {strips.map((strip, r) => (
            <div className={styles.reel} key={r}>
              <div
                className={styles.strip}
                ref={(el) => {
                  stripRefs.current[r] = el
                }}
              >
                {strip.map((src, i) =>
                  i === strip.length - 1 ? (
                    <div className={styles.digitCell} key={`${spinId}-${i}`}>
                      <span style={{ backgroundImage: `url(${src})` }}>{DIGITS[r]}</span>
                    </div>
                  ) : (
                    <div className={styles.cell} key={`${spinId}-${i}`}>
                      <img src={src} alt="" draggable={false} />
                    </div>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.message}>
          <p className={styles.label}>Error 404</p>
          <h1 className={styles.title}>This page does not exist.</h1>
          <div className={styles.buttons}>
            <Link to="/" hash="featured-works" className={`${styles.button} ${styles.primary}`}>
              My work
            </Link>
            <button type="button" className={`${styles.button} ${styles.secondary}`} onClick={spin}>
              Spin again
            </button>
          </div>
        </div>
      </main>
    </>
  )
}
