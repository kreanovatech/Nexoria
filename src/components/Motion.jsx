import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Filet de progression de lecture fluide en haut de fenêtre.
 */
export function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    let rafId = null

    const update = () => {
      rafId = null
      const doc = document.documentElement
      const scrollTop = window.scrollY || doc.scrollTop
      const scrollable = doc.scrollHeight - window.innerHeight
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, scrollTop / scrollable)) : 0
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio})`
      }
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-ink transition-transform duration-75"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}

/**
 * Apparition soyeuse au scroll.
 */
export function Reveal({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  className = '',
  children,
  ...props
}) {
  return (
    <Tag
      data-reveal={variant === 'up' ? '' : variant}
      data-reveal-delay={delay > 0 ? String(delay) : undefined}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  )
}

/**
 * Ligne de séparation architecturale tracée au scroll.
 */
export function HairlineRule({ dark = false, className = '' }) {
  return (
    <div
      aria-hidden="true"
      data-reveal="line"
      className={`h-px w-full ${dark ? 'bg-cream/20' : 'bg-line'} ${className}`.trim()}
    />
  )
}

/**
 * Titre éditorial à révélation masquée ligne par ligne.
 */
export function MaskedHeadline({
  as: Tag = 'h1',
  lines = [],
  className = '',
  mutedLastLine = false,
  immediate = false,
}) {
  const [mounted, setMounted] = useState(!immediate)

  useEffect(() => {
    if (!immediate) return undefined
    const id = window.requestAnimationFrame(() => setMounted(true))
    return () => window.cancelAnimationFrame(id)
  }, [immediate])

  return (
    <Tag
      data-reveal={immediate ? undefined : ''}
      className={`${className} ${immediate && mounted ? 'is-mounted' : ''}`.trim()}
    >
      {lines.map((line, index) => {
        const isMuted = mutedLastLine && index === lines.length - 1
        return (
          <span key={line} className="mask-line">
            <span
              className={`mask-line-inner ${isMuted ? 'text-muted' : ''}`}
              style={{ '--line-delay': `${index * 95}ms` }}
            >
              {line}
            </span>
          </span>
        )
      })}
    </Tag>
  )
}

/**
 * Scène visuelle pilotée par le scroll (façon Apple) :
 * passe d'une échelle légèrement resserrée à plein cadre avec parallaxe doux.
 */
export function ScrollScaleStage({ children, className = '' }) {
  const stageRef = useRef(null)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    let rafId = null
    const update = () => {
      rafId = null
      if (!stageRef.current) return
      const rect = stageRef.current.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const centerRatio = (rect.top + rect.height / 2 - vh / 2) / vh
      const clamped = Math.max(-1, Math.min(1, centerRatio))
      const scale = 1 - Math.abs(clamped) * 0.035
      stageRef.current.style.transform = `scale(${scale.toFixed(4)})`
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      ref={stageRef}
      className={`transition-transform duration-150 ease-out will-change-transform ${className}`.trim()}
    >
      {children}
    </div>
  )
}

/**
 * Cadre signature .img-leaf avec dévoilement en rideau et parallaxe doux.
 */
export function ParallaxLeaf({
  src,
  alt,
  className = '',
  variant = 'leaf',
  fetchPriority,
  loading = 'lazy',
  delay = 1,
}) {
  const wrapperRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    let rafId = null
    const updateParallax = () => {
      rafId = null
      if (!wrapperRef.current || !imgRef.current) return
      const rect = wrapperRef.current.getBoundingClientRect()
      const viewportH = window.innerHeight || 800
      const progress = (rect.top + rect.height / 2 - viewportH / 2) / viewportH
      const offset = Math.max(-20, Math.min(20, progress * -22))
      imgRef.current.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0) scale(1.06)`
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax)
      }
    }

    updateParallax()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const frameClass = variant === 'stage' ? 'img-stage' : 'img-leaf'

  return (
    <div
      ref={wrapperRef}
      className={`${frameClass} ${className}`.trim()}
      data-reveal="clip"
      data-reveal-delay={delay > 0 ? String(delay) : undefined}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        fetchPriority={fetchPriority}
        loading={loading}
      />
    </div>
  )
}

/**
 * Sélecteur segmenté à capsule coulissante fluide (façon Apple / Microsoft 365).
 */
export function SegmentedControl({
  items = [],
  activeId,
  onChange,
  ariaLabel = 'Sélecteur',
  dark = false,
}) {
  const containerRef = useRef(null)
  const itemRefs = useRef({})
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, ready: false })

  const measure = useCallback(() => {
    const container = containerRef.current
    const activeEl = itemRefs.current[activeId]
    if (!container || !activeEl) return
    setPillStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    })
  }, [activeId])

  useEffect(() => {
    const id = window.requestAnimationFrame(measure)
    window.addEventListener('resize', measure)
    return () => {
      window.cancelAnimationFrame(id)
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border p-1.5 ${
        dark
          ? 'border-cream/15 bg-white/5'
          : 'border-line bg-stone'
      }`}
    >
      {pillStyle.ready && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1.5 bottom-1.5 rounded-full shadow-xs transition-all duration-350 ${
            dark ? 'bg-cream' : 'bg-paper'
          }`}
          style={{
            left: `${pillStyle.left}px`,
            width: `${pillStyle.width}px`,
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      )}

      {items.map((item) => {
        const selected = item.id === activeId
        return (
          <button
            key={item.id}
            ref={(el) => {
              itemRefs.current[item.id] = el
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            className={`relative z-10 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-250 sm:px-5 sm:text-sm ${
              selected
                ? 'text-ink'
                : dark
                  ? 'text-cream/75 hover:text-cream'
                  : 'text-muted hover:text-ink'
            }`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
