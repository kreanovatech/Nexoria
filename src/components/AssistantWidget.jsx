import { useEffect, useState } from 'react'
import { useRouter } from '../routerContext.js'
import AssistantPanel from './AssistantPanel.jsx'

function AssistantWidget() {
  const { path } = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  if (path === '/assistant') {
    return null
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Assistant Nexoria"
          className="menu-entry mb-3 h-[520px] max-h-[75vh] w-[min(92vw,390px)] overflow-hidden rounded-[24px] border border-line bg-paper shadow-2xl"
        >
          <AssistantPanel compact onClose={() => setIsOpen(false)} />
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-ink bg-ink px-5 text-sm font-semibold text-cream shadow-lg transition-all duration-250 hover:-translate-y-0.5 hover:bg-graphite"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
          >
            {isOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
            )}
          </svg>
          <span>{isOpen ? 'Fermer' : 'Poser une question'}</span>
        </button>
      </div>
    </div>
  )
}

export default AssistantWidget
