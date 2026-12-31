export const endpoint = import.meta.env.VITE_API_URL?.replace(/\/$/, '')

type Session = { token: string; refresh: string; expires: number }
let session: Session | null = null
try {
  const stored = JSON.parse(sessionStorage.getItem('ashemu-session') || 'null')
  if (endpoint && stored?.token && stored.refresh && Number.isFinite(stored.expires)) session = stored
} catch {
  /* Invalid or unavailable browser storage starts in guest mode. */
}
export const signedIn = () => !!session
export function remember(s: Session | null) {
  session = s
  if (s) sessionStorage.setItem('ashemu-session', JSON.stringify(s))
  else sessionStorage.removeItem('ashemu-session')
}
let refreshing: Promise<void> | undefined
export async function api<T = unknown>(
  action: string,
  data: unknown = {},
  anonymous = false,
): Promise<T> {
  if (!endpoint) throw Error('Connect the Supabase learning service to use this feature.')
  if (session && !anonymous && session.expires < Date.now() / 1000 + 60) {
    refreshing ??= api<Session>('refresh', { refresh: session.refresh }, true)
      .then(remember)
      .finally(() => {
        refreshing = undefined
      })
    await refreshing
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(!anonymous && session ? { Authorization: 'Bearer ' + session.token } : {}),
    },
    body: JSON.stringify({ action, data }),
    signal: AbortSignal.timeout(action === 'tutor' ? 55000 : 25000),
  })
  const value = await res.json().catch(() => null)
  if (!res.ok || !value) throw Error(value?.error || 'Learning service unavailable. Please retry.')
  return value
}
export async function login(action: string, identifier: string, password: string) {
  const identity = identifier.includes('@') ? { email: identifier } : { studentId: identifier }
  const result = await api<Session | { verify: true }>(action, { ...identity, password }, true)
  if ('verify' in result) return false
  remember(result)
  return true
}

const googleKey = 'ashemu-google-pkce'
function base64url(bytes: Uint8Array) {
  return btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '')
}

export async function startGoogle() {
  const verifier = base64url(crypto.getRandomValues(new Uint8Array(32)))
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))
  const url = new URL('/auth/v1/authorize', new URL(endpoint!, location.origin))
  url.search = new URLSearchParams({
    provider: 'google',
    prompt: 'select_account',
    redirect_to: location.origin + location.pathname,
    code_challenge: base64url(new Uint8Array(digest)),
    code_challenge_method: 's256',
  }).toString()
  sessionStorage.setItem(googleKey, JSON.stringify({ verifier, started: Date.now() }))
  location.assign(url)
}

// Consume the callback before HashRouter starts. Never use tokens from the URL
// as a session, including those from email confirmation links.
function readCallback(): { confirmation?: string; exchange?: () => Promise<void> } {
  const query = new URLSearchParams(location.search)
  const hash = new URLSearchParams(location.hash.startsWith('#/') ? '' : location.hash.slice(1))
  const has = (key: string) => query.has(key) || hash.has(key)
  const failed = ['error', 'error_code', 'error_description'].some(has)
  const tokens = ['access_token', 'refresh_token', 'token_type'].some(has)
  if (!failed && !tokens && !query.has('code')) return {}
  history.replaceState(null, '', location.pathname + '#/login')
  let attempt
  try {
    const stored = sessionStorage.getItem(googleKey)
    sessionStorage.removeItem(googleKey)
    if (stored) attempt = JSON.parse(stored)
  } catch {
    // Without the original verifier, a callback cannot establish a session.
  }
  if (query.has('code') || (failed && attempt)) {
    const code = query.get('code')
    const age = Date.now() - attempt?.started
    if (failed && (query.get('error') || hash.get('error')) === 'access_denied')
      return { confirmation: 'Google sign-in was cancelled.' }
    if (
      failed ||
      tokens ||
      !endpoint ||
      signedIn() ||
      !code ||
      !attempt?.verifier ||
      !(age >= 0 && age < 10 * 60_000)
    )
      return { confirmation: 'Google sign-in could not finish. Try again in this tab.' }
    const verifier = attempt.verifier
    return {
      exchange: async () => {
        const result = await api<Session>('google-login', { code, verifier }, true)
        remember(result)
      },
    }
  }
  return {
    confirmation: failed
      ? 'This link is invalid or expired. If you already confirmed your email, sign in below.'
      : 'Sign in with your email and password to continue.',
  }
}
export const { confirmation, exchange } = readCallback()
