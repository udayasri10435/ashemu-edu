import { createClient } from '@supabase/supabase-js'
import { z } from 'zod'
import {
  check,
  checkMarks,
  key,
  line,
  marking,
  Problem,
  publication,
  readPDF,
  reconcile,
  snapshot,
  validateEntry,
} from './validation.ts'
import { tutor, type Env } from './tutor.ts'
import { manual, type Entry, type Progress, type Result } from '../../../src/core.ts'

async function digest(s: string) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))
  return Array.from(new Uint8Array(hash), (n) => n.toString(16).padStart(2, '0')).join('')
}
async function body(req: Request) {
  const max = 5700000,
    reader = req.body?.getReader()
  check(reader && Number(req.headers.get('Content-Length') || 0) <= max, 'Request too large.', 413)
  const decoder = new TextDecoder()
  let size = 0,
    text = ''
  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    size += value.length
    if (size > max) {
      await reader.cancel()
      throw new Problem('Request too large.', 413)
    }
    text += decoder.decode(value, { stream: true })
  }
  try {
    return JSON.parse(text + decoder.decode())
  } catch {
    throw new Problem('Expected JSON.')
  }
}
function checked<T>(result: { data: T; error: unknown }) {
  check(!result.error, 'Could not complete this operation. Try again.', 503)
  return result.data
}
const envelope = z.object({ action: line(30), data: z.record(z.string(), z.unknown()) })
const options = { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } }
const restricted = ['overview', 'manage', 'mark', 'resolve']
const edits = ['publish', 'remove']
// IDs are usernames. The reserved .invalid domain cannot deliver or receive email.
const studentDomain = '@students.ashemu.invalid'
const studentPattern = /^AS-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/
export function makeHandler(env: Env) {
  return async function handle(req: Request) {
    const origin = req.headers.get('Origin'),
      site = env('SITE_ORIGIN')
    const headers = {
      'Access-Control-Allow-Origin': site || 'null',
      'Access-Control-Allow-Headers': 'authorization,content-type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      Vary: 'Origin',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    }
    function send(value: unknown, status = 200) {
      return Response.json(value, { headers, status })
    }
    try {
      const serviceKey =
        JSON.parse(env('SUPABASE_SECRET_KEYS') || '{}').default || env('SUPABASE_SERVICE_ROLE_KEY')
      const publicKey =
        JSON.parse(env('SUPABASE_PUBLISHABLE_KEYS') || '{}').default || env('SUPABASE_ANON_KEY')
      check(
        site && env('SUPABASE_URL') && publicKey && serviceKey,
        'Learning service configuration is incomplete.',
        503,
      )
      check(!origin || origin === site, 'Origin denied.', 403)
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers })
      check(req.method === 'POST', 'Expected POST.', 405)
      check(
        req.headers.get('content-type')?.split(';')[0].trim() === 'application/json',
        'Expected JSON.',
        415,
      )
      const service = createClient(env('SUPABASE_URL')!, serviceKey, options)
      const bucket = service.storage.from('ashemu-papers')
      async function limit(k: string, ceiling: number, duration = 60) {
        const key_hash = await digest(serviceKey + ':' + k)
        check(
          checked(await service.rpc('allow_request', { key_hash, ceiling, duration })),
          'Too many requests. Please try again later.',
          429,
        )
      }
      const ip = req.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() || 'unknown'
      await limit('network:' + ip, 240)
      const { action, data } = envelope.parse(await body(req))
      async function catalog() {
        const entries: Entry[] = []
        for (let i = 0; ; i += 250) {
          const rows = checked(
            await service
              .from('entries')
              .select('payload')
              .order('kind')
              .order('id')
              .range(i, i + 249),
          )!
          entries.push(...rows.map((r) => r.payload))
          if (rows.length < 250) return entries
        }
      }
      if (action === 'catalog') return send(await catalog())
      if (action === 'auth-options' || action === 'google-login') {
        check(origin === site, 'Open sign-in on the study site.', 403)
        const authUrl = new URL('/auth/v1/', env('SUPABASE_URL')!)
        const headers = { apikey: publicKey, 'Content-Type': 'application/json' }
        if (action === 'auth-options') {
          // Read the hosted provider setting so enabling Google needs no Pages rebuild.
          const settings = await fetch(new URL('settings', authUrl), {
            headers,
            redirect: 'error',
            signal: AbortSignal.timeout(8000),
          })
          check(settings.ok, 'Could not check sign-in options.', 503)
          return send({ google: (await settings.json()).external?.google === true })
        }
        await limit('auth:' + ip, 18, 300)
        const { code, verifier } = z
          .object({
            code: z.string().regex(/^[A-Za-z0-9_-]{20,256}$/),
            verifier: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
          })
          .strict()
          .parse(data)
        const result = await fetch(new URL('token?grant_type=pkce', authUrl), {
          method: 'POST',
          headers,
          redirect: 'error',
          body: JSON.stringify({ auth_code: code, code_verifier: verifier }),
          signal: AbortSignal.timeout(15000),
        })
        check(result.ok, 'Sign-in expired. Please try again.', 401)
        // Keep Google's provider tokens and identity metadata out of the browser.
        const session = z
          .object({
            access_token: z.string().min(1),
            refresh_token: z.string().min(1),
            expires_in: z.number().positive(),
          })
          .parse(await result.json())
        return send({
          token: session.access_token,
          refresh: session.refresh_token,
          expires: Math.floor(Date.now() / 1000) + session.expires_in,
        })
      }
      if (action === 'file') {
        const input = z.object({ id: key, download: z.boolean() }).parse(data)
        const item = checked(
          await service
            .from('entries')
            .select('payload')
            .eq('kind', 'paper')
            .eq('id', input.id)
            .maybeSingle(),
        )?.payload
        check(item?.file?.startsWith('upload/'), 'Publication unavailable.', 404)
        const url = checked(await bucket.createSignedUrl(item.file, 600, { download: input.download }))
        return send({ url: url!.signedUrl })
      }
      if (['login', 'register', 'refresh'].includes(action)) {
        await limit('auth:' + ip, 18, 300)
        const { auth } = createClient(env('SUPABASE_URL')!, publicKey, options)
        if (action === 'refresh') {
          const session = await auth.refreshSession({ refresh_token: line(4096).parse(data.refresh) })
          check(session.data.session, 'Sign in again to continue.', 401)
          const s = session.data.session
          return send({ token: s.access_token, refresh: s.refresh_token, expires: s.expires_at })
        }
        const password = z
          .string()
          .min(action === 'register' ? 12 : 1)
          .max(128)
          .parse(data.password)
        const byId = data.studentId !== undefined
        let email: string
        if (byId) {
          check(data.email === undefined && typeof data.studentId === 'string')
          const id = data.studentId.trim().toUpperCase()
          check(studentPattern.test(id), 'Enter the full student ID, including the dashes.')
          email = id.toLowerCase() + studentDomain
        } else {
          email = z.email().max(254).parse(data.email)
          check(!email.toLowerCase().endsWith(studentDomain), 'Use your student ID to sign in.')
        }
        const credentials = { email, password }
        await limit('email:' + credentials.email.toLowerCase(), 8, 300)
        if (byId && action === 'register') {
          check(origin === site, 'Open registration on the study site.', 403)
          await limit('enroll:' + ip, 6, 300)
          // Only an internal ID can use this path. Never confirm an email supplied by a user.
          // Roles come exclusively from the database default and staff management.
          const created = await service.auth.admin.createUser({ email, password, email_confirm: true })
          check(
            !created.error && created.data.user?.id,
            'Could not create this student ID. Reload for a new ID and use a strong password.',
            400,
          )
        }
        const result =
          action === 'register' && !byId
            ? await auth.signUp({
                ...credentials,
                options: { emailRedirectTo: env('SITE_URL') || site },
              })
            : await auth.signInWithPassword(credentials)
        if (result.error?.status === 429) throw new Problem('Too many attempts. Please try later.', 429)
        check(
          !result.error,
          byId && action === 'register'
            ? 'Your ID was created. Save the ID and use Student Login to sign in.'
            : byId
              ? 'Check your student ID and password.'
              : action === 'login'
                ? 'Check your credentials and confirm your email first.'
                : 'Unable to register. Check your email or try a stronger password.',
          400,
        )
        const s = result.data.session
        return send(
          s
            ? { token: s.access_token, refresh: s.refresh_token, expires: s.expires_at }
            : { verify: true },
        )
      }
      const jwt = req.headers.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1]
      check(jwt, 'Sign in required.', 401)
      const {
        data: { user },
        error,
      } = await service.auth.getUser(jwt)
      check(!error && user?.email_confirmed_at, 'Verify your email and sign in again.', 401)
      const uid = user.id
      if (action === 'logout') {
        checked(await service.auth.admin.signOut(jwt, 'local'))
        return send({ ok: true })
      }
      if (action === 'account')
        checked(
          await service
            .from('accounts')
            .upsert({ id: uid }, { onConflict: 'id', ignoreDuplicates: true }),
        )
      const account = checked(
        await service
          .from('accounts')
          .select('id,role,disabled,revision,progress')
          .eq('id', uid)
          .maybeSingle(),
      )
      check(account && !account.disabled, 'Access unavailable. Contact support.', 403)
      if (restricted.includes(action))
        check(account.role === 'admin', 'Administrator access required.', 403)
      if (edits.includes(action))
        check(['editor', 'admin'].includes(account.role), 'Editor access required.', 403)
      await limit('user:' + uid, 100)
      const previous: Progress | null = account.progress
      async function reviews() {
        if (!previous?.results.length) return []
        return checked(
          await service
            .from('reviews')
            .select('id,manual,feedback')
            .eq('user_id', uid)
            .in(
              'id',
              previous.results.map((r) => r.id),
            )
            .not('manual', 'is', null),
        )!
      }
      if (action === 'account')
        return send({
          ...account,
          studentId: user.email?.endsWith(studentDomain)
            ? user.email.slice(0, -studentDomain.length).toUpperCase()
            : undefined,
          reviews: await reviews(),
          tutorEnabled: Boolean(env('OPENAI_API_KEY')?.trim() && env('OPENAI_MODEL')?.trim()),
        })
      if (action === 'save') {
        const { progress, revision } = snapshot.parse(data)
        const payload = reconcile(progress, previous, await catalog(), await reviews())
        const saved = checked(
          await service
            .from('accounts')
            .update({ ...payload, revision: revision + 1 })
            .eq('id', uid)
            .eq('disabled', false)
            .eq('revision', revision)
            .select('revision')
            .maybeSingle(),
        )
        check(saved, 'Your account changed in another tab. Reload to use the latest version.', 409)
        return send(saved)
      }
      if (action === 'board')
        return send(
          checked(
            await service
              .from('accounts')
              .select('alias,points')
              .eq('share', true)
              .eq('disabled', false)
              .order('points', { ascending: false })
              .limit(10),
          ),
        )
      if (action === 'tutor') {
        await limit('tutor:' + uid, 6)
        await limit('daily:' + uid, 35, 86400)
        return send(await tutor(data, env, await digest('ashemu:' + uid)))
      }
      if (action === 'support') {
        await limit('support:' + uid, 5, 3600)
        const request = z
          .object({ kind: z.enum(['Contact Us', 'Feedback', 'Report a problem']), msg: line(1500) })
          .parse(data)
        checked(await service.from('support').insert({ ...request, user_id: uid }))
        return send({ ok: true })
      }
      if (action === 'requestReview') {
        await limit('review:' + uid, 10, 3600)
        const id = z.uuid().parse(data.id),
          result = previous?.results.find((r) => r.id === id)
        check(
          result && result.exam.questions.some((q, i) => manual(q) && result.answers[i].trim()),
          'Save your written work before requesting a review.',
        )
        checked(
          await service
            .from('reviews')
            .upsert({ id, user_id: uid, result }, { onConflict: 'id', ignoreDuplicates: true }),
        )
        return send({ ok: true })
      }
      if (action === 'publish') {
        const entry = publication.parse(data.entry)
        const original = validateEntry(entry, await catalog())
        let uploaded = ''
        if (entry.kind === 'paper') {
          check(data.rights === true, 'Confirm publishing rights.')
          if (data.pdf) {
            const bytes = readPDF(z.string().parse(data.pdf))
            uploaded = 'upload/' + crypto.randomUUID() + '.pdf'
            checked(
              await bucket.upload(uploaded, bytes, { contentType: 'application/pdf', upsert: false }),
            )
            entry.file = uploaded
          } else {
            check(original?.kind === 'paper', 'Select a PDF.')
            entry.file = original.file
          }
        }
        const result = await service
          .from('entries')
          .upsert({ kind: entry.kind, id: entry.id, payload: entry })
        if (result.error && uploaded) await bucket.remove([uploaded])
        checked(result)
        if (uploaded && original?.kind === 'paper') await bucket.remove([original.file])
        return send({ ok: true })
      }
      if (action === 'remove') {
        const id = key.parse(data.id),
          kind = z.enum(['subject', 'lesson', 'exam', 'post', 'paper']).parse(data.kind)
        if (kind === 'subject')
          check(
            !(await catalog()).some((e) => 'subject' in e && e.subject === id),
            'Remove associated publications first.',
          )
        const entry = checked(
          await service
            .from('entries')
            .delete()
            .eq('kind', kind)
            .eq('id', id)
            .select('payload')
            .single(),
        )!.payload
        if (kind === 'paper') checked(await bucket.remove([entry.file]))
        return send({ ok: true })
      }
      if (action === 'overview') {
        const start = z.int().min(0).max(1000000).parse(data.page) * 25
        const [totals, users, pending, messages] = await Promise.all([
          service.rpc('learning_totals'),
          service
            .from('accounts')
            .select('id,role,disabled,alias')
            .order('id')
            .range(start, start + 24),
          service.from('reviews').select('id,result').is('manual', null).order('created_at').limit(20),
          service.from('support').select('id,user_id,kind,msg').order('created_at').limit(50),
        ])
        return send({
          ...checked(totals),
          users: checked(users),
          reviews: checked(pending),
          messages: checked(messages),
        })
      }
      if (action === 'manage') {
        const { id, role, disabled } = z
          .object({ id: z.uuid(), role: z.enum(['student', 'editor', 'admin']), disabled: z.boolean() })
          .parse(data)
        check(id !== uid, 'Cannot modify your own role or access.', 403)
        checked(
          await service.from('accounts').update({ role, disabled }).eq('id', id).select('id').single(),
        )
        return send({ ok: true })
      }
      if (action === 'mark') {
        const { id, manual: marks, feedback } = marking.parse(data)
        const submission = checked(
          await service.from('reviews').select('result').eq('id', id).is('manual', null).maybeSingle(),
        )
        check(submission, 'Review no longer available.', 409)
        checkMarks(submission.result as Result, marks)
        checked(
          await service
            .from('reviews')
            .update({ manual: marks, feedback })
            .eq('id', id)
            .is('manual', null)
            .select('id')
            .single(),
        )
        return send({ ok: true })
      }
      if (action === 'resolve') {
        checked(await service.from('support').delete().eq('id', z.uuid().parse(data.id)))
        return send({ ok: true })
      }
      throw new Problem('Unknown action.', 404)
    } catch (error) {
      if (error instanceof z.ZodError)
        return send(
          { error: 'Check ' + (error.issues[0]?.path.join(' › ') || 'the form') + ' and try again.' },
          400,
        )
      if (error instanceof Problem) return send({ error: error.message }, error.status)
      return send({ error: 'Learning service unavailable. Please retry.' }, 503)
    }
  }
}
