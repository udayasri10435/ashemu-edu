import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  workers: 2,
  timeout: 35000,
  retries: 0,
  reporter: 'line',
  use: {
    ...(!process.env.CI ? { channel: 'chrome' } : {}),
    baseURL: 'http://127.0.0.1:4198/ashemu/',
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command:
        'npm run build -- --outDir .tmp/e2e && npm run preview -- --outDir .tmp/e2e --host 127.0.0.1 --port 4198 --strictPort --bypass-lock',
      url: 'http://127.0.0.1:4198/ashemu/',
      env: { BASE_PATH: '/ashemu/', VITE_API_URL: '', VITE_CONTACT_EMAIL: '' },
    },
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 4199 --strictPort --bypass-lock',
      url: 'http://127.0.0.1:4199/',
      env: { VITE_API_URL: '/test-gateway', BASE_PATH: '/' },
    },
  ],
})
