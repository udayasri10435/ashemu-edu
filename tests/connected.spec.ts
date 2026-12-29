import { test, expect, type Page } from '@playwright/test'
import type { Entry, Progress, Role } from '../src/core'
const url = 'http://127.0.0.1:4199/#/'
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
async function fixture(page: Page, role: Role) {
  const id = crypto.randomUUID(),
    token = crypto.randomUUID()
  const account = {
    role,
    id,
    revision: 0,
    tutorEnabled: true,
    progress: null as Progress | null,
    reviews: [] as { id: string; manual: Record<number, number>; feedback: string }[],
  }
  const entries: Entry[] = [],
    calls: string[] = [],
    errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.route('**/test-gateway', async (route) => {
    const req = route.request(),
      { action, data } = req.postDataJSON()
    calls.push(action)
    const reply = (json: unknown, status = 200) => route.fulfill({ json, status })
    if (action === 'catalog') return reply(entries)
    if (action === 'register') return reply({ verify: true })
    if (action === 'login')
      return data.password.length < 12
        ? reply({ error: 'Check credentials.' }, 400)
        : reply({ token, refresh: crypto.randomUUID(), expires: Date.now() / 1000 + 3000 })
    if (req.headers()['authorization'] !== 'Bearer ' + token)
      return reply({ error: 'Sign in first.' }, 401)
    if (action === 'account') return reply(account)
    if (action === 'board') return reply([])
    if (action === 'save') {
      if (data.revision !== account.revision) return reply({ error: 'Stale revision.' }, 409)
      account.progress = data.progress
      return reply({ revision: ++account.revision })
    }
    if (action === 'publish') {
      entries.push(data.entry)
      return reply({ ok: true })
    }
    if (action === 'overview')
      return reply({
        users: [{ id, role, disabled: false, alias: 'Test administrator' }],
        reviews: [],
        messages: [],
        total: 1,
        completions: 0,
        attempts: 0,
      })
    if (action === 'tutor')
      return reply({ text: data.language === 'Sinhala' ? 'ඉගෙන ගනිමු' : 'Review the example.' })
    if (['logout', 'support', 'requestReview'].includes(action)) return reply({ ok: true })
    errors.push(action)
    return reply({ error: 'Unexpected request' }, 400)
  })
  return { account, calls, entries, errors }
}
async function login(page: Page, fail = false) {
  await page.goto(url + 'login')
  await page.getByLabel('Email', { exact: true }).fill('student@example.com')
  await page.getByLabel('Password', { exact: true }).fill(fail ? 'bad' : crypto.randomUUID())
  await button(page, 'Student Login').click()
  if (fail) await expect(page.getByText('Check credentials.')).toBeVisible()
  else await expect(page.getByRole('heading', { level: 1 })).toHaveText('Dashboard')
}
test('Sign up, invalid login, signed session, saved progress, tutor, support and logout', async ({
  page,
}) => {
  const state = await fixture(page, 'student')
  await page.goto(url + 'register')
  await page.getByLabel('Email', { exact: true }).fill('student@example.com')
  await page.getByLabel('Password', { exact: true }).fill(crypto.randomUUID())
  await button(page, 'Register').click()
  await expect(page.getByText(/Check your inbox/)).toBeVisible()
  await login(page, true)
  await login(page)
  await page.goto(url + 'lesson/math-10')
  await button(page, 'Mark complete').click()
  await expect.poll(() => state.account.revision).toBe(1)
  await page.reload()
  await expect(page.getByText('Completed', { exact: true })).toBeVisible()
  await page.goto(url + 'tutor')
  await page.getByLabel('Answer language').selectOption('Sinhala')
  await page.getByLabel('Message').fill('Help me study')
  await button(page, 'Send').click()
  await expect(page.getByText('ඉගෙන ගනිමු')).toBeVisible()
  await expect.poll(() => state.account.progress?.chat.length).toBe(2)
  await page.goto(url + 'contact')
  await page.getByLabel('Request type').selectOption('Feedback')
  await page.getByLabel('Message').fill('Thanks for the guide.')
  await button(page, 'Send message').click()
  await expect(page.getByText(/Message received/)).toBeVisible()
  await page.goto(url + 'admin')
  await expect(page.getByText(/Restricted to/)).toBeVisible()
  await page.locator('footer').getByText('Sign out').click()
  await expect(page.getByRole('link', { name: 'Register', exact: true })).toBeVisible()
  expect(await page.evaluate(() => sessionStorage.getItem('ashemu-session'))).toBeNull()
  expect(state.errors).toEqual([])
})
test('Without an AI provider, student cards still work and written work can be reviewed', async ({
  page,
}) => {
  const state = await fixture(page, 'student')
  state.account.tutorEnabled = false
  await login(page)
  await page.goto(url + 'tutor')
  await expect(page.getByText(/Live tutoring needs/)).toBeVisible()
  await expect(button(page, 'Send')).toHaveCount(0)
  await button(page, 'Create a practice quiz').click()
  await expect(page.locator('.assistant')).toContainText('Subtract 5')
  expect(state.calls).not.toContain('tutor')
  await expect.poll(() => state.account.progress?.chat.length).toBe(2)
  await page.goto(url + 'exam/math')
  await button(page, 'Start exam').click()
  await button(page, 'Question 6').click()
  await page.getByPlaceholder('Write your answer').fill('Each term increases by three.')
  await button(page, 'Submit').click()
  await button(page, 'Confirm submission').click()
  await button(page, 'Request manual marking').click()
  await expect(button(page, 'Review requested')).toBeDisabled()
  expect(state.calls).toContain('requestReview')
  const result = state.account.progress!.results[0]
  expect(result.answers[5]).toContain('increases by three')
  state.account.reviews.push({ id: result.id, manual: { 5: 2 }, feedback: 'Add an example sequence.' })
  await page.reload()
  await expect(page.getByText(/Add an example sequence/)).toBeVisible()
  await expect(page.locator('.stats')).toContainText('2/10')
  await expect(button(page, 'Request manual marking')).toHaveCount(0)
  expect(state.errors).toEqual([])
})
test('Editor can publish content without account management', async ({ page }) => {
  const state = await fixture(page, 'editor')
  await login(page)
  await page.getByText('Open Studio').click()
  await expect(button(page, 'Management')).toHaveCount(0)
  await button(page, 'Announcements').click()
  await button(page, 'Add post').click()
  await page.getByLabel('Title', { exact: true }).fill('Study plan')
  await page.getByLabel('Announcement', { exact: true }).fill('Practise a quiz today.')
  await button(page, 'Publish').click()
  await expect(page.getByText('Study plan', { exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Home', exact: true }).click()
  await expect(page.getByText('Practise a quiz today.')).toBeVisible()
  expect(state.entries).toHaveLength(1)
  expect(state.errors).toEqual([])
})
test('Admin overview, upload and exam authoring', async ({ page }) => {
  const state = await fixture(page, 'admin')
  await login(page)
  await page.getByText('Open Studio').click()
  await button(page, 'Management').click()
  await expect(page.getByText('Test administrator')).toBeVisible()
  await button(page, 'PDF library').click()
  await button(page, 'Add paper').click()
  await page.getByLabel('Title', { exact: true }).fill('Teacher notes')
  await page.getByLabel('Source and licence').fill('Ashemu Studio')
  await page.locator('input[type=file]').setInputFiles('public/study/math-10.pdf')
  await page.getByRole('checkbox').check()
  await button(page, 'Publish').click()
  await expect(page.getByText(/Teacher notes/)).toBeVisible()
  await button(page, 'Exams').click()
  await button(page, 'Add exam').click()
  await page.getByLabel('Title', { exact: true }).fill('New quiz')
  await page.getByLabel('Format').selectOption('Short answer')
  await page.getByLabel('Topic', { exact: true }).fill('Addition')
  await page.getByLabel('Question', { exact: true }).fill('2 + 3')
  await page.getByLabel(/Accepted answers/).fill('5')
  await page.getByLabel('Explanation', { exact: true }).fill('Move forward three units from two.')
  await button(page, 'Publish').click()
  await expect(page.getByText(/New quiz/)).toBeVisible()
  expect(state.entries.map((e) => e.kind)).toEqual(['paper', 'exam'])
  expect(state.errors).toEqual([])
})
