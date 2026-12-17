import { useEffect } from 'react'

/** Reveal-on-scroll animations + animated counters, re-bound on every route change. */
export default function useScrollEffects(pathname) {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el))

    const frames = []
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return
        const el = en.target, end = +el.dataset.count, suffix = el.dataset.suffix || ''
        const t0 = performance.now(), dur = 1600
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1)
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix
          if (p < 1) frames.push(requestAnimationFrame(tick))
        }
        frames.push(requestAnimationFrame(tick))
        cio.unobserve(el)
      })
    }, { threshold: 0.5 })
    document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el))

    return () => { io.disconnect(); cio.disconnect(); frames.forEach(cancelAnimationFrame) }
  }, [pathname])
}
