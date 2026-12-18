import { useEffect, useRef, useState } from 'react'
import { siteInfo } from '../content.js'
import { Link } from '../router.jsx'
import { useRouter } from '../routerContext.js'
import {
  resetSessionId,
  sendAssistantMessage,
  starterQuestions,
} from '../services/aiAssistant.js'

const initialMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Bonjour. Je peux vous renseigner sur les services de Nexoria, notre méthode de travail ou la façon de démarrer votre projet.',
}

function AssistantPanel({ compact = false, onClose }) {
  const { path } = useRouter()
  const [messages, setMessages] = useState([initialMessage])
  const [suggestions, setSuggestions] = useState(starterQuestions)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const scrollEndRef = useRef(null)
  const inputRef = useRef(null)
  const msgCounterRef = useRef(1)

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isLoading])

  async function submitQuestion(text) {
    const clean = text.trim()
    if (!clean || isLoading) return

    const userId = `u-${msgCounterRef.current++}`
    const userMsg = {
      id: userId,
      role: 'user',
      content: clean,
    }

    const previousHistory = messages
    setMessages([...previousHistory, userMsg])
    setInput('')
    setErrorMsg('')
    setIsLoading(true)

    try {
      const result = await sendAssistantMessage({
        message: clean,
        history: previousHistory,
        page: path,
      })

      const replyId = `a-${msgCounterRef.current++}`
      setMessages((prev) => [
        ...prev,
        {
          id: replyId,
          role: 'assistant',
          content: result.reply,
        },
      ])

      if (result.suggestions && result.suggestions.length > 0) {
        setSuggestions(result.suggestions)
      } else {
        setSuggestions([])
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Impossible de joindre l’assistant pour le moment.',
      )
    } finally {
      setIsLoading(false)
      window.requestAnimationFrame(() => inputRef.current?.focus())
    }
  }

  function handleFormSubmit(event) {
    event.preventDefault()
    submitQuestion(input)
  }

  function handleReset() {
    resetSessionId()
    setMessages([initialMessage])
    setSuggestions(starterQuestions)
    setErrorMsg('')
    setInput('')
  }

  return (
    <div
      className={`flex flex-col overflow-hidden bg-paper ${
        compact ? 'h-full' : 'h-[580px] sm:h-[620px]'
      }`}
    >
      {/* En-tête minimaliste */}
      <div className="flex items-center justify-between gap-3 border-b border-line bg-cream/70 px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src="/Nexoria icone claire 1024.png"
            alt=""
            className="h-9 w-9 shrink-0 rounded-full border border-line"
          />
          <div className="min-w-0">
            <p className="truncate font-heading text-sm font-semibold text-ink">
              Assistant Nexoria
            </p>
            <p className="truncate text-xs text-muted">
              En ligne · Renseignements & projets
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleReset}
            title="Nouvelle conversation"
            className="cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:bg-black/5 hover:text-ink"
          >
            Réinitialiser
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l’assistant"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-black/5 hover:text-ink"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Fil de discussion */}
      <div
        className="flex-1 space-y-4 overflow-y-auto px-5 py-5"
        aria-live="polite"
      >
        {messages.map((msg) => {
          const isUser = msg.role === 'user'
          return (
            <div
              key={msg.id}
              className={`panel-swap flex ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  isUser
                    ? 'rounded-br-sm bg-ink text-cream'
                    : 'rounded-bl-sm bg-stone text-ink'
                }`}
              >
                {msg.content}
              </div>
            </div>
          )
        })}

        {isLoading && (
          <div className="panel-swap flex justify-start">
            <div
              aria-label="L’assistant rédige une réponse"
              className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-stone px-4 py-3.5"
            >
              <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink" />
              <span
                className="typing-dot h-1.5 w-1.5 rounded-full bg-ink"
                style={{ animationDelay: '0.2s' }}
              />
              <span
                className="typing-dot h-1.5 w-1.5 rounded-full bg-ink"
                style={{ animationDelay: '0.4s' }}
              />
            </div>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="panel-swap rounded-xl border border-line bg-cream px-4 py-3 text-xs text-ink"
          >
            <p className="font-medium">{errorMsg}</p>
            <p className="mt-1 text-muted">
              Vous pouvez aussi nous écrire directement à{' '}
              <a
                href={`mailto:${siteInfo.email}`}
                className="font-semibold text-ink underline"
              >
                {siteInfo.email}
              </a>
              .
            </p>
          </div>
        )}

        {!isLoading && suggestions.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {suggestions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => submitQuestion(question)}
                className="cursor-pointer rounded-full border border-line bg-paper px-3.5 py-1.5 text-left text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-cream"
              >
                {question}
              </button>
            ))}
          </div>
        )}

        <div ref={scrollEndRef} />
      </div>

      {/* Zone de saisie */}
      <form
        onSubmit={handleFormSubmit}
        className="border-t border-line bg-paper px-4 py-3.5"
      >
        <div className="flex items-center gap-2 rounded-full border border-line bg-cream/60 py-1.5 pl-4 pr-1.5 transition-colors focus-within:border-ink">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Posez votre question..."
            aria-label="Votre question pour Nexoria"
            disabled={isLoading}
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            aria-label="Envoyer le message"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink text-cream transition-all duration-200 hover:bg-graphite disabled:cursor-not-allowed disabled:opacity-35"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 19V5m0 0-6 6m6-6 6 6" />
            </svg>
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between px-1 text-[11px] text-muted">
          <span>Réponses automatisées · Validation humaine sur demande</span>
          <Link to="/contact" className="underline hover:text-ink">
            Contact direct
          </Link>
        </div>
      </form>
    </div>
  )
}

export default AssistantPanel
