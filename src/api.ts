export const endpoint = import.meta.env.VITE_API_URL?.replace(/\/$/, '')

// Confirmation links can return hash parameters in any order. Discard provider
// tokens before HashRouter reads the URL and always require a fresh sign-in.
function readConfirmation() {
  if (!location.hash || location.hash.startsWith('#/')) return ''
  const params = new URLSearchParams(location.hash.slice(1))
  const failed = params.has('error') || params.has('error_code') || params.has('error_description')
  if (
    !failed &&
    !params.has('access_token') &&
    !params.has('refresh_token') &&
    !params.has('token_type')
  )
    return ''
  history.replaceState(null, '', location.pathname + '#/login')
  return failed
    ? 'This link is invalid or expired. If you already confirmed your email, sign in below.'
    : 'Sign in with your email and password to continue.'
}
export const confirmation = readConfirmation()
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
