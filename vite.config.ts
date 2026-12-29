import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['BASE_PATH', 'VITE_'])
  const endpoint = env.VITE_API_URL
  let api = ''
  if (endpoint && !endpoint.startsWith('/')) {
    const url = new URL(endpoint)
    if (
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      !['https:', 'http:'].includes(url.protocol) ||
      (url.protocol === 'http:' && !['localhost', '127.0.0.1'].includes(url.hostname))
    )
      throw Error('Use a public HTTPS learning endpoint, without credentials or query parameters.')
    api = url.origin
  }
  const csp = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "connect-src 'self' " + api,
    "frame-src 'self' https://e-thaksalawa.moe.gov.lk " + api,
  ].join('; ')
  return {
    plugins: [
      react(),
      tailwind(),
      {
        name: 'ashemu-page-policy',
        apply: 'build',
        transformIndexHtml() {
          return [
            {
              tag: 'meta',
              attrs: { 'http-equiv': 'Content-Security-Policy', content: csp },
              injectTo: 'head-prepend',
            },
          ]
        },
      },
    ],
    base: env.BASE_PATH || './',
    build: { target: 'es2022' },
  }
})
