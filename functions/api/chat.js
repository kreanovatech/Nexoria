import { handleChatPayload } from '../../api/chat.js'

function jsonResponse(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  })
}

export async function onRequestOptions() {
  return new Response(null, { status: 204 })
}

export async function onRequestPost(context) {
  try {
    const body = await context.request.json().catch(() => ({}))
    const result = await handleChatPayload(body, context.env || {})
    return jsonResponse(result.status, result.payload)
  } catch (error) {
    return jsonResponse(500, {
      ok: false,
      error: error instanceof Error ? error.message : 'Erreur interne du serveur.',
    })
  }
}

export async function onRequest() {
  return jsonResponse(405, { ok: false, error: 'Méthode non autorisée.' })
}
