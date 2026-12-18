import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import chatHandler from './api/chat.js'

function localChatApiPlugin() {
  return {
    name: 'nexoria-local-chat-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, globalThis.process.cwd(), '')
      if (env.OPENROUTER_API_KEY && !globalThis.process.env.OPENROUTER_API_KEY) {
        globalThis.process.env.OPENROUTER_API_KEY = env.OPENROUTER_API_KEY
      }
      if (env.OPENROUTER_MODEL && !globalThis.process.env.OPENROUTER_MODEL) {
        globalThis.process.env.OPENROUTER_MODEL = env.OPENROUTER_MODEL
      }
      if (env.OPENROUTER_SITE_URL && !globalThis.process.env.OPENROUTER_SITE_URL) {
        globalThis.process.env.OPENROUTER_SITE_URL = env.OPENROUTER_SITE_URL
      }

      server.middlewares.use('/api/chat', async (req, res, next) => {
        if (req.method !== 'POST' && req.method !== 'OPTIONS') {
          next()
          return
        }
        await chatHandler(req, res)
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localChatApiPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})