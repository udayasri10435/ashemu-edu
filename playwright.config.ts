import { defineConfig } from '@playwright/test'
const pagesPath = '/ashemu-edu/'
const previewURL = `http://127.0.0.1:4198${pagesPath}`

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  workers: 2,
  timeout: 35000,
  retries: 0,
  reporter: process.env.CI ? [['line'], ['github']] : 'line',
  use: {
    ...(!process.env.CI ? { channel: 'chrome' } : {}),
    baseURL: previewURL,
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command:
        'npm run build -- --outDir .tmp/e2e && npm run preview -- --outDir .tmp/e2e --host 127.0.0.1 --port 4198 --strictPort --bypass-lock',
      url: previewURL,
      env: { BASE_PATH: pagesPath, VITE_API_URL: '', VITE_CONTACT_EMAIL: '' },
    },
    {
      command:
        'npm run build -- --outDir .tmp/connected && npm run preview -- --outDir .tmp/connected --host 127.0.0.1 --port 4199 --strictPort --bypass-lock',
      url: `http://127.0.0.1:4199${pagesPath}`,
      env: { VITE_API_URL: '/test-gateway', BASE_PATH: pagesPath, VITE_CONTACT_EMAIL: '' },
    },
  ],
})
