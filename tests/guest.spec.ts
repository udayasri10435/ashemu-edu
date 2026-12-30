import { test, expect, type Page } from '@playwright/test'
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const visit = (page: Page, path: string) => page.goto('./#/' + path)
test('O/L bilingual units, Sinhala search, PDF and scored practice', async ({ page }) => {
  await visit(page, 'subject/science')
  await expect(page.locator('.unit-list a')).toHaveCount(35)
  await page.getByLabel('Grade', { exact: true }).selectOption('10')
  await page.getByRole('searchbox').fill('ජීවයේ රසායනික පදනම')
  await page.locator('.unit-list a').click()
  await expect(page.locator('.unit-text [lang="si"]')).toHaveCount(3)
  await button(page, 'English').click()
  await expect(page.locator('.unit-text [lang="si"]')).toHaveCount(0)
  await button(page, 'සිංහල').click()
  await expect(page.locator('.unit-text [lang="en"]')).toHaveCount(0)
  await expect(page.locator('.unit-text').first()).toContainText('පිෂ්ටය')
  await page.getByText('ආදර්ශ පිළිතුර බලන්න').click()
  await expect(page.locator('article details')).toContainText('ඇමයිනෝ')
  const request = page.waitForEvent('download')
  await page.locator('article a[download]').click()
  expect((await request).suggestedFilename()).toBe('science-life.pdf')
  await page.getByText('Take quiz').click()
  await button(page, 'Start exam').click()
  await page.getByLabel(/starch ·/).check()
  await button(page, 'Next').click()
  await page.getByLabel(/proteins ·/).check()
  await button(page, 'Next').click()
  await page.getByLabel(/lipids ·/).check()
  await button(page, 'Submit').click()
  await button(page, 'Confirm submission').click()
  await expect(page.locator('.stats')).toContainText('100%')
})
test('O/L mobile History, Maths reference and Sinhala tutor notes', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  for (const [id, count] of [
    ['math', 57],
    ['history', 18],
  ] as const) {
    await visit(page, 'subject/' + id)
    await expect(page.locator('.unit-list a')).toHaveCount(count)
    if (id === 'math') await expect(page.locator('details ol li')).toHaveCount(42)
    await page.locator('.unit-list a').last().click()
    await expect(page.locator('.unit-text')).toHaveCount(3)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
  }
  await button(page, 'සිංහල').click()
  await page.getByText(/Study with Tutor/).click()
  await expect(page.getByLabel('Lesson', { exact: true })).toHaveValue('history-wars')
  await expect(page.getByLabel('Answer language')).toHaveValue('Sinhala')
  await button(page, 'Make revision notes').click()
  await expect(page.locator('.assistant')).toContainText(/[\u0d80-\u0dff]/)
})
test('Browse lessons, resume after refresh and submit a 100% quiz', async ({ page }) => {
  await visit(page, '')
  await expect(page.locator('.students')).toBeVisible()
  await page.getByText('Start Learning').click()
  await page.getByLabel('Level', { exact: true }).selectOption('O/L')
  await page.getByLabel('Grade', { exact: true }).selectOption('10')
  await page.getByRole('searchbox').fill('linear equations')
  await page.locator('.course').click()
  await page.getByText('Linear equations').click()
  await button(page, 'Mark complete').click()
  await page.getByText('Take quiz').click()
  await button(page, 'Start exam').click()
  await page.getByLabel('Subtract 5').check()
  await button(page, 'Next').click()
  await page.getByPlaceholder('Short answer').fill('5')
  await page.reload()
  await expect(page.getByPlaceholder('Short answer')).toHaveValue('5')
  await button(page, 'Next').click()
  await page.getByLabel('False', { exact: true }).check()
  await button(page, 'Submit').click()
  await button(page, 'Confirm submission').click()
  await expect(page.locator('.stats')).toContainText('100%')
  await page.getByRole('main').getByText('Dashboard', { exact: true }).click()
  await expect(page.locator('.stats')).toContainText('30Learning points')
  await expect(page.getByText('Full marks')).toBeVisible()
})
test('Timed expiry and guest manual assessment', async ({ page }) => {
  await visit(page, 'exam/math-10')
  await button(page, 'Start exam').click()
  await expect(page.getByText('Subtract 5')).toBeVisible()
  await page.evaluate(() => {
    const key = 'ashemu-guest-v1',
      p = JSON.parse(localStorage.getItem(key)!)
    p.drafts['math-10'].start -= 310000
    localStorage.setItem(key, JSON.stringify(p))
  })
  await page.reload()
  await expect(page.locator('.stats')).toContainText('0/3')
  await visit(page, 'exam/math')
  await button(page, 'Start exam').click()
  await button(page, 'Question 6').click()
  await page.getByPlaceholder('Write your answer').fill('The common difference stays constant.')
  await button(page, 'Submit').click()
  await button(page, 'Confirm submission').click()
  await expect(page.getByText(/await marking/)).toBeVisible()
  await page.getByLabel('Self-assessment').selectOption('2')
  await expect(page.locator('.stats')).toContainText('2/10')
})
test('Paper filters, inline PDF and a real download', async ({ page }) => {
  await visit(page, 'papers')
  await page.getByLabel('Subject', { exact: true }).selectOption('math')
  await page.getByLabel('Year', { exact: true }).selectOption('2024')
  await page.getByLabel('Language', { exact: true }).selectOption('English')
  await expect(page.getByText('Open PDF', { exact: true })).toHaveAttribute('href', /moe.gov.lk.*pdf/i)
  await page.getByLabel('Subject', { exact: true }).selectOption('civic')
  await page.getByLabel('Year', { exact: true }).selectOption('2020')
  await expect(page.getByText('Open PDF', { exact: true })).toHaveAttribute('href', /id=43334/)
  await page.getByText('Reset filters').click()
  await page.getByLabel('Type', { exact: true }).selectOption('Study notes')
  await page.getByRole('searchbox').fill('linear equations')
  const pdf = page.waitForResponse((r) => r.url().includes('study/math-10.pdf'))
  await button(page, 'Preview').click()
  expect((await pdf).headers()['content-type']).toContain('application/pdf')
  await expect(page.getByTitle('PDF preview')).toBeVisible()
  await button(page, 'Close').click()
  const received = page.waitForEvent('download')
  await button(page, 'Download').click()
  expect((await received).suggestedFilename()).toMatch(/\.pdf$/)
})
test('Profile, stream selection, planner, reminders and study timer', async ({ page }) => {
  await visit(page, 'dashboard')
  await button(page, 'Edit profile').click()
  await page.getByLabel('Nickname').fill('Learner 1')
  await page.getByLabel('Grade', { exact: true }).selectOption('12')
  await page.getByLabel('Stream', { exact: true }).selectOption('Commerce')
  await button(page, 'Accounting').click()
  await button(page, 'Save').click()
  await expect(page.getByText(/Learner 1 · A\/L · Commerce/)).toBeVisible()
  await page.locator('main').getByText('Study Planner').click()
  await button(page, 'Add task').click()
  await page.getByLabel('Goal').fill('Check estimates')
  await button(page, 'Save').click()
  await page.getByRole('checkbox').check()
  await expect(page.getByText('0 pending · 1 completed')).toBeVisible()
  const file = page.waitForEvent('download')
  await button(page, 'Reminder').click()
  expect((await file).suggestedFilename()).toBe('revision.ics')
  await button(page, 'Start session').click()
  await button(page, 'Stop & save').click()
  await expect(page.getByRole('status')).toContainText('Session saved')
})
test('Mobile navigation and persistent Sinhala and Tamil', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await visit(page, '')
  await button(page, 'Menu').click()
  await button(page, 'Education').click()
  await page.locator('nav').getByText('A/L Education').click()
  await page.getByLabel('Stream', { exact: true }).selectOption('Technology')
  await expect(page.locator('.course')).toHaveCount(3)
  await button(page, 'EN').click()
  await button(page, 'සිංහල').click()
  await page.reload()
  await expect(page.locator('h1')).toHaveText('උසස් පෙළ')
  await button(page, 'SI').click()
  await button(page, 'தமிழ்').click()
  await expect(page.locator('h1')).toHaveText('உயர் தரம்')
})
test('Guest fallbacks, support and tutor cards', async ({ page }) => {
  for (const path of ['register', 'login']) {
    await visit(page, path)
    await expect(page.getByText('Guest mode', { exact: true })).toBeVisible()
    await expect(page.locator('input[type=password]')).toHaveCount(0)
  }
  await visit(page, 'admin')
  await expect(page.getByText(/Restricted to/)).toBeVisible()
  await visit(page, 'contact')
  await page.getByLabel('Message').fill('Help me study')
  await expect(page.getByText('Download draft')).toHaveAttribute('href', /Help%20me/)
  await visit(page, 'tutor')
  await button(page, 'Create a practice quiz').click()
  await expect(page.locator('.assistant')).toContainText('Subtract 5')
  page.once('dialog', (dialog) => dialog.accept())
  await button(page, 'Clear chat').click()
  await expect(page.locator('.bubble')).toHaveCount(0)
})
test('Every public route fits narrow screens without exceptions', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  await page.setViewportSize({ width: 360, height: 800 })
  await visit(page, '')
  for (const path of [
    '',
    'ol',
    'al',
    'levels',
    'learn',
    'subject/math',
    'lesson/math-10',
    'exams',
    'exam/math',
    'planner',
    'register',
    'login',
    'dashboard',
    'papers',
    'resources',
    'help',
    'contact',
    'about',
    'tutor',
    'admin',
  ]) {
    await page.evaluate((x) => (location.hash = '#/' + x), path)
    await page.waitForTimeout(240)
    await expect(page.locator('main h1')).toHaveCount(1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(
      360,
    )
  }
  expect(errors).toEqual([])
})
