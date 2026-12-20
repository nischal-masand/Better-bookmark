import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const API = `http://127.0.0.1:${process.env.BB_PORT ?? 8765}`

export default defineConfig({
  root: 'web',
  plugins: [react(), tailwindcss()],
  build: { outDir: 'dist', emptyOutDir: true },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: API,
        changeOrigin: false,
        // The server takes changes only from its own origin, and through Vite the page has
        // Vite's. So a request from Vite's own page is passed on as the server's own; one from
        // any other site keeps its origin and is still refused.
        configure: (proxy) =>
          proxy.on('proxyReq', (proxyReq, req) => {
            if (req.headers.origin === `http://${req.headers.host}`)
              proxyReq.setHeader('origin', API)
          }),
      },
      '/thumbs': API,
      '/icons': API,
    },
  },
})
