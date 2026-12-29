import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { waitForBackend } from './verify-backend.mjs'

const secrets = 'supabase/.env.local'

export function settings(text) {
  const vars = parseEnv(text)
  const { SITE_URL, SITE_ORIGIN, OPENAI_API_KEY, OPENAI_MODEL } = vars
  if (
    Object.keys(vars).some(
      (k) => !['SITE_URL', 'SITE_ORIGIN', 'OPENAI_API_KEY', 'OPENAI_MODEL'].includes(k),
    )
  )
    throw Error('Only the four fields in supabase/.env.example are allowed in the function secret file.')
  const url = URL.parse(SITE_URL)
  if (
    !url ||
    url.protocol !== 'https:' ||
    url.origin !== SITE_ORIGIN ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    !SITE_URL.endsWith('/')
  )
    throw Error('Use the full HTTPS Pages URL ending in / and its matching origin.')
  if (OPENAI_API_KEY && !OPENAI_MODEL)
    throw Error(
      'Provide a model for the OpenAI key or leave the key blank to preserve hosted tutor settings.',
    )
  if (OPENAI_API_KEY && (!/^sk-[\w-]+$/.test(OPENAI_API_KEY) || !/^[\w.:-]+$/.test(OPENAI_MODEL)))
    throw Error('Check the OpenAI key and model name in the private function secret file.')
  return { site: SITE_URL, origin: SITE_ORIGIN, tutor: Boolean(OPENAI_API_KEY) }
}

if (import.meta.main) {
  const [mode, ref] = process.argv.slice(2)
  if (!['deploy', 'plan'].includes(mode) || !/^[a-z0-9]{20}$/.test(ref || ''))
    throw Error('Supply the 20-character reference of the dedicated Supabase project.')
  const { site, origin, tutor } = settings(readFileSync(secrets, 'utf8'))
  const remote = '--remote=' + ref
  const endpoint = `https://${ref}.supabase.co/functions/v1/learning`
  console.log(`Target ${ref} for ${site}`)
  console.log(tutor ? 'Includes the two tutor settings.' : 'Existing tutor secrets will be preserved.')
  function cli(...args) {
    const hidden = args[0] === 'secrets'
    try {
      execFileSync(process.execPath, ['node_modules/supabase/dist/supabase.js', ...args], {
        env: { ...process.env, SITE_URL: site },
        stdio: hidden ? 'ignore' : ['ignore', 'inherit', 'inherit'],
      })
    } catch {
      throw Error(`Supabase ${args.slice(0, 2).join(' ')} failed. Stopped before the next step.`)
    }
  }
  cli('config', 'validate', '--resolve-env')
  cli('config', 'diff', remote)
  cli('db', 'push', remote, '--dry-run', '--skip-vault')
  if (mode === 'deploy') {
    cli('db', 'push', remote, '--skip-vault', '--yes')
    cli('config', 'push', remote, '--yes')
    // Only pass public addresses on the command line. Never replace hosted keys with blank values.
    const args = tutor ? ['--env-file', secrets] : ['SITE_ORIGIN=' + origin, 'SITE_URL=' + site]
    cli('secrets', 'set', remote, ...args, '--yes')
    cli('functions', 'deploy', 'learning', remote, '--use-api', '--yes')
    await waitForBackend(endpoint, origin)
    console.log('Set the public GitHub Actions variable VITE_API_URL to ' + endpoint)
  }
}
