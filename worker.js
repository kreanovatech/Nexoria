import { handleChatPayload } from './api/chat.js'

function jsonResponse(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.pathname === '/api/chat') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204 })
      }
      if (request.method !== 'POST') {
        return jsonResponse(405, { ok: false, error: 'Méthode non autorisée.' })
      }

      try {
        const body = await request.json().catch(() => ({}))
        const result = await handleChatPayload(body, env || {})
        return jsonResponse(result.status, result.payload)
      } catch (error) {
        return jsonResponse(500, {
          ok: false,
          error: error instanceof Error ? error.message : 'Erreur interne du serveur.',
        })
      }
    }

    return env.ASSETS.fetch(request)
  },
}
