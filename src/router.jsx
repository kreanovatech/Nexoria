import { useCallback, useEffect, useState } from 'react'
import { RouterContext, useRouter } from './routerContext.js'

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/'
  return pathname.replace(/\/+$/, '') || '/'
}

function parseHref(href) {
  if (!href) return { path: '/', hash: '' }
  if (href.startsWith('#')) {
    return { path: normalizePath(window.location.pathname), hash: href }
  }
  const url = new URL(href, window.location.origin)
  return {
    path: normalizePath(url.pathname),
    hash: url.hash || '',
  }
}

export function RouterProvider({ children, titles = {} }) {
  const [locationState, setLocationState] = useState(() => ({
    path: normalizePath(window.location.pathname),
    hash: window.location.hash || '',
    transitionKey: 0,
  }))

  const scrollToTarget = useCallback((hash) => {
    if (hash) {
      const id = hash.slice(1)
      window.requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
      return
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const navigate = useCallback(
    (href) => {
      if (!href) return
      if (
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:')
      ) {
        window.open(href, href.startsWith('http') ? '_blank' : '_self', 'noopener,noreferrer')
        return
      }

      const { path, hash } = parseHref(href)
      const currentPath = normalizePath(window.location.pathname)
      const nextUrl = `${path}${hash}`

      if (path === currentPath && hash) {
        window.history.pushState({}, '', nextUrl)
        setLocationState((prev) => ({ ...prev, hash }))
        scrollToTarget(hash)
        return
      }

      if (path === currentPath && !hash) {
        window.history.pushState({}, '', path)
        setLocationState((prev) => ({ ...prev, hash: '' }))
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      window.history.pushState({}, '', nextUrl)
      setLocationState((prev) => ({
        path,
        hash,
        transitionKey: prev.transitionKey + 1,
      }))
      scrollToTarget(hash)
    },
    [scrollToTarget],
  )

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname)
      const nextHash = window.location.hash || ''
      setLocationState((prev) => ({
        path: nextPath,
        hash: nextHash,
        transitionKey: prev.transitionKey + 1,
      }))
      scrollToTarget(nextHash)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [scrollToTarget])

  useEffect(() => {
    const title = titles[locationState.path] || titles['*'] || 'Nexoria — Création et technique, un seul interlocuteur'
    document.title = title
  }, [locationState.path, titles])

  return (
    <RouterContext.Provider
      value={{
        path: locationState.path,
        hash: locationState.hash,
        transitionKey: locationState.transitionKey,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  )
}

export function Link({ to, href, onClick, children, ...props }) {
  const { navigate } = useRouter()
  const target = to ?? href ?? '/'

  function handleClick(event) {
    if (onClick) onClick(event)
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return
    }
    if (
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('mailto:') ||
      target.startsWith('tel:')
    ) {
      return
    }
    event.preventDefault()
    navigate(target)
  }

  return (
    <a href={target} onClick={handleClick} {...props}>
      {children}
    </a>
  )
}
