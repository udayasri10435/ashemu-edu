import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, endpoint, exchange, remember, signedIn } from './api'
import { initial, type Progress, type Role, type Entry, type Result } from './core'
import { subjects, lessons, exams } from './courses'
import { papers } from './library'
import { translator, type Lang } from './i18n'

export type Account = {
  role: Role
  studentId?: string
  tutorEnabled: boolean
  id: string
  progress: Progress | null
  revision: number
  reviews: { id: string; manual: Result['manual']; feedback: string }[]
}
const key = 'ashemu-guest-v1'
function guest() {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') || initial()
  } catch {
    return initial()
  }
}
function progressOf(a: Account) {
  const progress = a.progress || initial()
  progress.results = progress.results.map((r) => {
    const review = a.reviews.find((x) => x.id === r.id)
    return review ? { ...r, manual: review.manual, feedback: review.feedback } : r
  })
  return progress
}
function useData() {
  const navigate = useNavigate()
  const [p, set] = useState<Progress>(guest),
    [account, setAccount] = useState<Account>(),
    [loading, setLoading] = useState(() => signedIn() || !!exchange),
    [sync, setSync] = useState<'saved' | 'saving' | 'failed'>('saved'),
    [error, warn] = useState(''),
    [toast, tell] = useState('')
  const [entries, catalog] = useState<Entry[]>([]),
    [lang, language] = useState<Lang>((localStorage.getItem('locale') as Lang) || 'en')
  const t = translator(lang),
    revision = useRef(0),
    saved = useRef(p),
    queue = useRef(Promise.resolve()),
    generation = useRef(0),
    leaving = useRef(false)
  const renderGeneration = generation.current
  function update(change: Partial<Progress> | ((prev: Progress) => Progress)) {
    if (leaving.current || renderGeneration !== generation.current) return
    if (account) setSync('saving')
    set((prev) => (typeof change === 'function' ? change(prev) : { ...prev, ...change }))
  }
  async function reload() {
    if (endpoint) catalog(await api<Entry[]>('catalog', {}, true))
  }
  function applyAccount(a: Account) {
    const progress = progressOf(a)
    saved.current = progress
    revision.current = a.revision
    setAccount(a)
    set(progress)
    setSync('saved')
  }
  async function connect() {
    setLoading(true)
    try {
      const a = await api<Account>('account')
      generation.current++
      applyAccount(a)
      warn('')
    } catch (e) {
      remember(null)
      warn((e as Error).message)
      throw e
    } finally {
      setLoading(false)
    }
  }
  async function logout() {
    if (leaving.current) return
    leaving.current = true
    await flush()
    if (
      saved.current !== latest.current &&
      !confirm('Your latest changes are not in the cloud. Sign out and discard those changes?')
    ) {
      leaving.current = false
      return
    }
    generation.current++
    setLoading(true)
    await api('logout').catch(() => {})
    remember(null)
    warn('')
    tell('')
    setAccount(undefined)
    const g = guest()
    saved.current = g
    set(g)
    setSync('saved')
    setLoading(false)
    leaving.current = false
  }
  const latest = useRef(p)
  latest.current = p
  function flush() {
    const snapshot = latest.current,
      version = generation.current
    queue.current = queue.current
      .then(async () => {
        if (saved.current === snapshot || version !== generation.current) return
        if (!account) {
          localStorage.setItem(key, JSON.stringify(snapshot))
        } else {
          const result = await api<{ revision: number }>('save', {
            progress: snapshot,
            revision: revision.current,
          })
          if (version !== generation.current) return
          revision.current = result.revision
        }
        saved.current = snapshot
        if (latest.current === snapshot) setSync('saved')
        warn('')
      })
      .catch((e) => {
        if (version === generation.current) {
          setSync('failed')
          warn('Changes could not be saved. ' + e.message)
        }
      })
    return queue.current
  }
  useEffect(() => {
    reload().catch((e) => warn('Showing built-in resources. ' + e.message))
    if (exchange) {
      exchange().then(
        () =>
          connect()
            .then(() => navigate('/dashboard', { replace: true }))
            .catch((e) => warn(e.message)),
        () => {
          setLoading(false)
          warn(t('Google sign-in could not finish. Try again in this tab.'))
        },
      )
    } else if (signedIn()) connect().catch((e) => warn(e.message))
  }, [])
  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('locale', lang)
  }, [lang])
  useEffect(() => {
    if (!account) return
    const accountId = account.id
    let active = true,
      checking = false
    async function syncOnReturn() {
      if (document.hidden || leaving.current || checking) return
      if (saved.current !== latest.current) {
        await flush()
        return
      }
      const snapshot = latest.current
      checking = true
      try {
        const remote = await api<Account>('account')
        if (
          !active ||
          leaving.current ||
          latest.current !== snapshot ||
          remote.id !== accountId ||
          remote.revision <= revision.current
        )
          return
        applyAccount(remote)
        tell('Loaded your latest progress from the cloud.')
      } catch {
        if (active && !leaving.current)
          tell('Could not check for newer progress. Try again when online.')
      } finally {
        checking = false
      }
    }
    window.addEventListener('online', syncOnReturn)
    document.addEventListener('visibilitychange', syncOnReturn)
    return () => {
      active = false
      window.removeEventListener('online', syncOnReturn)
      document.removeEventListener('visibilitychange', syncOnReturn)
    }
  }, [account])
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => tell(''), 3700)
      return () => clearTimeout(timer)
    }
  }, [toast])
  useEffect(() => {
    if (!account) {
      void flush()
      return
    }
    const timer = setTimeout(flush, 500)
    function onHide() {
      if (document.hidden) void flush()
    }
    function before(e: BeforeUnloadEvent) {
      if (saved.current !== latest.current) {
        void flush()
        e.preventDefault()
      }
    }
    document.addEventListener('visibilitychange', onHide)
    window.addEventListener('beforeunload', before)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', onHide)
      window.removeEventListener('beforeunload', before)
    }
  }, [p, account])
  function merge<K extends Entry['kind']>(kind: K, base: Omit<Extract<Entry, { kind: K }>, 'kind'>[]) {
    const extra = entries.filter((x) => x.kind === kind)
    return [...base.filter((item) => !extra.some((x) => x.id === item.id)), ...extra] as Extract<
      Entry,
      { kind: K }
    >[]
  }
  const courses = merge('subject', subjects)
  const subject = (id: string) =>
    courses.find((c) => c.id === id) || { name: 'Archived subject', level: '', id }
  return {
    p,
    update,
    account,
    sync,
    loading,
    connect,
    logout,
    flush,
    error,
    warn,
    toast,
    tell,
    t,
    lang,
    language,
    reload,
    entries,
    subject,
    subjects: courses,
    lessons: merge('lesson', lessons),
    exams: merge('exam', exams),
    papers: merge('paper', papers),
    posts: merge('post', []),
  }
}
const Context = createContext<ReturnType<typeof useData>>(null!)
export function Provider({ children }: { children: ReactNode }) {
  return <Context.Provider value={useData()}>{children}</Context.Provider>
}
export const useApp = () => useContext(Context)
