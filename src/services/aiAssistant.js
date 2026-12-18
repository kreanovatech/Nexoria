const CHAT_ENDPOINT = (import.meta.env.VITE_CHAT_API_URL || '/api/chat').trim()
const SESSION_KEY = 'nexoria_assistant_session_id'
const REQUEST_TIMEOUT_MS = 35000

export const starterQuestions = [
  'Quels services propose Nexoria ?',
  'Comment fonctionne l’automatisation WhatsApp ?',
  'Comment démarrer un projet avec vous ?',
  'Où êtes-vous situés ?',
]

export function getOrCreateSessionId() {
  if (typeof window === 'undefined') return 'nx-server'
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY)
    if (existing) return existing
    const generated =
      typeof window.crypto?.randomUUID === 'function'
        ? `nx-${window.crypto.randomUUID()}`
        : `nx-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    window.sessionStorage.setItem(SESSION_KEY, generated)
    return generated
  } catch {
    return `nx-${Date.now()}`
  }
}

export function resetSessionId() {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.removeItem(SESSION_KEY)
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

/**
 * Envoie un message utilisateur à l'API interne /api/chat (OpenAI côté serveur).
 */
export async function sendAssistantMessage({ message, history = [], page = '/' }) {
  const cleanMessage = message.trim()
  if (!cleanMessage) {
    throw new Error('Le message ne peut pas être vide.')
  }

  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(CHAT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        question: cleanMessage,
        sessionId: getOrCreateSessionId(),
        history: history
          .slice(-8)
          .map((item) => ({
            role: item.role === 'assistant' ? 'assistant' : 'user',
            content: String(item.content || '').trim().slice(0, 1000),
          }))
          .filter((item) => item.content),
        context: {
          page,
          source: 'nexoria-web',
          locale: 'fr-FR',
        },
      }),
    })

    const contentType = response.headers.get('content-type') || ''
    const data = contentType.includes('application/json')
      ? await response.json()
      : null

    if (!response.ok || data?.ok === false) {
      throw new Error(
        data?.error || `Impossible de joindre l’agent IA (${response.status}).`,
      )
    }

    const reply = String(data?.reply || '').trim()
    if (!reply) {
      throw new Error('Aucune réponse reçue de l’agent IA.')
    }

    return {
      reply,
      suggestions: Array.isArray(data?.suggestions) ? data.suggestions : [],
    }
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Le délai de réponse a expiré. Veuillez réessayer.', { cause: error })
    }
    throw error
  } finally {
    window.clearTimeout(timeoutId)
  }
}
