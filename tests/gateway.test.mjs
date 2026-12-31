import { test } from 'node:test'
import assert from 'node:assert/strict'
import { makeHandler } from '../supabase/functions/learning/handler.ts'
import { initial } from '../src/core.ts'
import { verifyBackend } from '../scripts/verify-backend.mjs'
import { settings } from '../scripts/backend.mjs'

test('Production settings keep provider secrets private and reject mismatched origins', () => {
  const local = 'SITE_URL=https://school.example/learn/\nSITE_ORIGIN=https://school.example\n'
  const ready = local + 'OPENAI_API_KEY=sk-' + crypto.randomUUID() + '\nOPENAI_MODEL=test-only'
  assert.equal(settings(local).tutor, false)
  assert.deepEqual(settings(ready), {
    site: 'https://school.example/learn/',
    origin: 'https://school.example',
    tutor: true,
  })
  assert.throws(() => settings(local.replace('/learn/', '/learn')))
  assert.throws(() => settings(local.replace('https://school.example/', 'https://other.example/')))
  assert.equal(settings(local + 'OPENAI_MODEL=test-only').tutor, false)
  assert.throws(() => settings(local + 'OPENAI_API_KEY=sk-' + crypto.randomUUID()))
  assert.throws(() => settings(local + 'SUPABASE_ACCESS_TOKEN=forbidden'))
})

// The real handler and SDK send HTTP requests to an isolated in-process fixture.
// All session values are disposable. No provider account is required.
test('Gateway isolates roles and sends only validated requests to providers', async (t) => {
  const site = 'https://school.example',
    uid = crypto.randomUUID(),
    token = crypto.randomUUID()
  const env = {
    SITE_ORIGIN: site,
    SITE_URL: site + '/learn/',
    SUPABASE_URL: 'https://db.example',
    SUPABASE_SERVICE_ROLE_KEY: crypto.randomUUID(),
    SUPABASE_ANON_KEY: crypto.randomUUID(),
  }
  const user = { id: uid, email_confirmed_at: new Date().toISOString(), aud: 'authenticated' }
  const account = { id: uid, role: 'student', disabled: false, progress: null, revision: 0 }
  const google = { code: crypto.randomUUID(), verifier: 'a'.repeat(43) }
  const refresh = crypto.randomUUID()
  let enabled = false
  let quota = true,
    enrolled,
    entry,
    modelRequest,
    blockReply = false
  const json = (value) => Response.json(value)
  t.mock.method(globalThis, 'fetch', async (input, init) => {
    const req = new Request(input, init),
      url = new URL(req.url)
    const path = url.pathname,
      body = req.body ? await req.json() : {}
    if (path === '/auth/v1/settings') {
      assert.equal(req.headers.get('apikey'), env.SUPABASE_ANON_KEY)
      return json({ external: { google: enabled, email: true } })
    }
    if (path === '/auth/v1/token' && url.searchParams.get('grant_type') === 'pkce') {
      assert.equal(req.headers.get('apikey'), env.SUPABASE_ANON_KEY)
      assert.equal(req.method, 'POST')
      if (body.code_verifier !== google.verifier)
        return Response.json({ error: 'sensitive error' }, { status: 400 })
      assert.deepEqual(body, { auth_code: google.code, code_verifier: google.verifier })
      return json({
        access_token: token,
        refresh_token: refresh,
        expires_in: 3600,
        provider_token: 'private',
        provider_refresh_token: 'private',
        user,
      })
    }
    if (path === '/auth/v1/signup') {
      assert.equal(url.searchParams.get('redirect_to'), env.SITE_URL)
      return json({ id: user.id, aud: 'authenticated' })
    }
    if (path === '/auth/v1/admin/users') {
      enrolled = body
      return json({ ...user, email: body.email })
    }
    if (path === '/auth/v1/token')
      return json({
        access_token: token,
        refresh_token: crypto.randomUUID(),
        expires_in: 3600,
        token_type: 'bearer',
        user,
      })
    if (path === '/auth/v1/user') {
      if (req.headers.get('authorization') !== 'Bearer ' + token)
        return Response.json({ message: 'Invalid token' }, { status: 401 })
      return json(user)
    }
    if (path === '/rest/v1/rpc/allow_request') return json(quota)
    if (path === '/rest/v1/accounts') {
      if (req.method === 'POST') return json(null)
      if (req.method === 'PATCH') {
        if (url.searchParams.get('revision') !== 'eq.' + account.revision) return json([])
        Object.assign(account, body)
        return json([{ revision: account.revision }])
      }
      return json([account])
    }
    if (path === '/rest/v1/entries') {
      if (req.method === 'POST') {
        entry = body.payload
        return json(null)
      }
      return json(entry ? [{ payload: entry }] : [])
    }
    if (path === '/v1/moderations')
      return json({ results: [{ flagged: blockReply && body.input === 'Worked answer' }] })
    if (path === '/v1/responses') {
      modelRequest = body
      return json({
        status: 'completed',
        output: [{ content: [{ type: 'output_text', text: 'Worked answer' }] }],
      })
    }
    throw Error('Unexpected endpoint ' + path)
  })
  const handler = makeHandler((k) => env[k])
  const endpoint = 'https://db.example/functions/v1/learning'
  const gateway = (url, init) => handler(new Request(url, init))
  await verifyBackend(endpoint, site, gateway)
  await assert.rejects(verifyBackend(endpoint, 'https://other.example', gateway))
  async function call(action, data = {}, jwt = token, origin = site) {
    const response = await handler(
      new Request('https://db.example/functions/v1/learning', {
        method: 'POST',
        headers: {
          Origin: origin,
          'Content-Type': 'application/json',
          ...(jwt ? { Authorization: 'Bearer ' + jwt } : {}),
        },
        body: JSON.stringify({ action, data }),
      }),
    )
    const value = await response.json()
    assert(!JSON.stringify(value).includes(env.SUPABASE_SERVICE_ROLE_KEY))
    return [response.status, value]
  }
  assert.equal((await call('catalog', {}, null, 'https://bad.example'))[0], 403)
  assert.equal((await call('catalog', {}, null))[0], 200)
  assert.equal((await call('account', {}, null))[0], 401)
  assert.equal((await call('account', {}, crypto.randomUUID()))[0], 401)
  assert.deepEqual(await call('auth-options', {}, null), [200, { google: false }])
  enabled = true
  assert.deepEqual(await call('auth-options', {}, null), [200, { google: true }])
  assert.equal((await call('google-login', google, null, 'https://bad.example'))[0], 403)
  assert.equal((await call('google-login', { ...google, verifier: 'short' }, null))[0], 400)
  assert.equal((await call('google-login', { ...google, role: 'admin' }, null))[0], 400)
  assert.deepEqual(await call('google-login', { ...google, verifier: 'b'.repeat(43) }, null), [
    401,
    { error: 'Sign-in expired. Please try again.' },
  ])
  const [googleStatus, googleSession] = await call('google-login', google, null)
  assert.equal(googleStatus, 200)
  assert(googleSession.expires > Date.now() / 1000 + 3500)
  assert.deepEqual(googleSession, { token, refresh, expires: googleSession.expires })
  assert.equal((await call('login', { email: 'bad', password: '' }, null))[0], 400)
  const signup = { studentId: 'AS-29F3-FC3D-4D90', password: crypto.randomUUID() }
  for (const bad of [
    { ...signup, email: 'student@example.com' },
    { ...signup, studentId: 'student@example.com' },
    { ...signup, password: 'short' },
    { email: 'as-29f3-fc3d-4d90@students.ashemu.invalid', password: signup.password },
  ])
    assert.equal((await call('register', bad, null))[0], 400)
  assert.equal(enrolled, undefined)
  assert.equal((await call('register', { ...signup, role: 'admin' }, null))[0], 200)
  assert.deepEqual(enrolled, {
    email: 'as-29f3-fc3d-4d90@students.ashemu.invalid',
    password: signup.password,
    email_confirm: true,
  })
  assert.equal(
    (await call('login', { ...signup, studentId: signup.studentId.toLowerCase() }, null))[0],
    200,
  )
  assert.deepEqual(
    await call('register', { email: 'test@example.com', password: crypto.randomUUID() }, null),
    [200, { verify: true }],
  )
  const [status, session] = await call(
    'login',
    { email: 'test@example.com', password: crypto.randomUUID() },
    null,
  )
  assert.equal(status, 200)
  assert.equal(session.token, token)
  assert.equal((await call('refresh', { refresh: session.refresh }, null))[1].token, token)
  const [code, profile] = await call('account')
  assert.equal(code, 200)
  assert.equal(profile.role, 'student')
  assert.equal(profile.tutorEnabled, false)
  for (const action of ['publish', 'remove', 'manage', 'mark', 'overview', 'resolve'])
    assert.equal((await call(action))[0], 403)
  const progress = initial()
  progress.done['math-10'] = Date.now()
  assert.deepEqual(await call('save', { progress, revision: 0 }), [200, { revision: 1 }])
  assert.equal((await call('save', { progress, revision: 0 }))[0], 409)
  assert.equal(account.points, 10)
  const entryData = {
    entry: { id: crypto.randomUUID(), kind: 'post', note: 'Read unit one.', title: 'Revision' },
  }
  account.role = 'editor'
  assert.equal((await call('publish', entryData))[0], 200)
  assert.deepEqual((await call('catalog'))[1], [entryData.entry])
  assert.equal((await call('manage'))[0], 403)
  account.role = 'admin'
  assert.equal((await call('manage', { id: uid, role: 'admin', disabled: false }))[0], 403)
  account.disabled = true
  assert.equal((await call('account'))[0], 403)
  account.disabled = false
  const chat = {
    subject: 'Mathematics',
    grade: 10,
    language: 'Sinhala',
    chat: [{ role: 'user', content: 'Help with addition' }],
    context: '',
  }
  assert.equal((await call('tutor', chat))[0], 503)
  env.OPENAI_API_KEY = crypto.randomUUID()
  env.OPENAI_MODEL = 'test-provider'
  assert.equal((await call('account'))[1].tutorEnabled, true)
  assert.deepEqual(await call('tutor', chat), [200, { text: 'Worked answer' }])
  assert.equal(modelRequest.store, false)
  assert.match(modelRequest.instructions, /Sinhala/)
  blockReply = true
  assert.equal((await call('tutor', chat))[0], 422)
  assert.equal((await call('tutor', { ...chat, context: 'Email student@example.com' }))[0], 400)
  env.SUPABASE_PUBLISHABLE_KEYS = JSON.stringify({ default: env.SUPABASE_ANON_KEY })
  env.SUPABASE_SECRET_KEYS = JSON.stringify({ default: crypto.randomUUID() })
  delete env.SUPABASE_ANON_KEY
  delete env.SUPABASE_SERVICE_ROLE_KEY
  assert.equal((await call('catalog'))[0], 200)
  quota = false
  assert.equal((await call('catalog'))[0], 429)
})
