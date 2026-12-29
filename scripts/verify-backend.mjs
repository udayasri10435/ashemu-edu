import { setTimeout as delay } from 'node:timers/promises'

export async function verifyBackend(endpoint, origin, request = fetch) {
  const url = new URL(endpoint)
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    new URL(origin).origin !== origin
  )
    throw Error('Expected a public HTTPS learning endpoint and the exact browser origin.')

  async function probe(action, expected, site = origin) {
    const options = action === 'preflight'
    const response = await request(url, {
      method: options ? 'OPTIONS' : 'POST',
      headers: {
        Origin: site,
        ...(options
          ? {
              'Access-Control-Request-Method': 'POST',
              'Access-Control-Request-Headers': 'authorization,content-type',
            }
          : { 'Content-Type': 'application/json' }),
      },
      body: options ? undefined : JSON.stringify({ action, data: {} }),
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    })
    if (response.status !== expected)
      throw Error(`The ${action} check expected HTTP ${expected} but got ${response.status}.`)
    if (response.headers.get('access-control-allow-origin') !== origin)
      throw Error('Check SITE_ORIGIN in the Supabase function secrets.')
    if (options) {
      const allowed = response.headers.get('access-control-allow-headers')?.toLowerCase().split(/,\s*/)
      if (
        !allowed?.includes('authorization') ||
        !allowed.includes('content-type') ||
        !response.headers.get('access-control-allow-methods')?.includes('POST')
      )
        throw Error('The browser cannot send authenticated requests to the gateway.')
    } else {
      const result = await response.json()
      if (expected === 200 ? !Array.isArray(result) : typeof result?.error !== 'string')
        throw Error(`Unexpected response during ${action} check.`)
    }
  }
  await probe('preflight', 204)
  await probe('catalog', 200)
  await probe('catalog', 403, 'https://untrusted.invalid')
  for (const action of ['account', 'save', 'tutor']) await probe(action, 401)
}

export async function waitForBackend(endpoint, origin) {
  for (let attempt = 0; ; attempt++) {
    try {
      await verifyBackend(endpoint, origin)
      console.log('Verified browser access, database catalogue, origin checks and sign-in requirements.')
      return
    } catch (error) {
      if (attempt === 3) throw error
      await delay(3000 * (attempt + 1))
    }
  }
}
if (import.meta.main) {
  const { VITE_API_URL, SITE_URL } = process.env
  if (!VITE_API_URL || !SITE_URL) throw Error('Set VITE_API_URL and SITE_URL to check a hosted backend.')
  await waitForBackend(VITE_API_URL, new URL(SITE_URL).origin)
}
