import { useEffect } from 'react'

// Animation d'apparition au scroll, réinitialisée à chaque navigation SPA.
export default function useReveal(triggerKey = '') {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'))
    if (elements.length === 0) return undefined

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((element) => {
        element.dataset.revealed = 'true'
      })
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.revealed = 'true'
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )

    elements.forEach((element) => {
      const rect = element.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.96) {
        window.requestAnimationFrame(() => {
          element.dataset.revealed = 'true'
        })
      } else {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [triggerKey])
}
