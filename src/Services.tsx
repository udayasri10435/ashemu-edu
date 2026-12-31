import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Copy, Send, Sparkles, Trash2 } from 'lucide-react'
import { Choice, Page, SubjectChoice } from './ui'
import { useApp } from './store'
import { api, confirmation, endpoint, login, startGoogle } from './api'
import type { Message } from './core'
import { units } from './ol/index'
import { CardPractice } from './CardPractice'

export function Auth({ signup = false }: { signup?: boolean }) {
  const { t, connect, account } = useApp(),
    go = useNavigate()
  const [params] = useSearchParams()
  const idSignup = signup && params.get('method') !== 'email'
  const [studentId] = useState(() => {
    if (!endpoint) return ''
    const id = crypto.randomUUID().replaceAll('-', '').toUpperCase()
    return 'AS-' + id.slice(0, 4) + '-' + id.slice(4, 8) + '-' + id.slice(8, 12)
  })
  const [message, note] = useState(signup ? '' : confirmation || ''),
    [google, setGoogle] = useState<boolean>(),
    [busy, wait] = useState(false)
  const title = t(signup ? 'Register' : 'Student Login')
  useEffect(() => {
    if (!endpoint || account) return
    let active = true
    function checkOptions() {
      api<{ google: boolean }>('auth-options', {}, true)
        .then((options) => active && setGoogle(options.google))
        .catch(() => active && setGoogle(false))
    }
    checkOptions()
    window.addEventListener('focus', checkOptions)
    return () => {
      active = false
      window.removeEventListener('focus', checkOptions)
    }
  }, [account])

  async function googleSignIn() {
    note('')
    wait(true)
    try {
      await startGoogle()
    } catch {
      note('Google sign-in could not finish. Try again in this tab.')
    } finally {
      wait(false)
    }
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    wait(true)
    note('')
    try {
      if (
        await login(
          signup ? 'register' : 'login',
          idSignup ? studentId : String(data.get('identifier')).trim(),
          String(data.get('password')),
        )
      ) {
        await connect()
        go('/dashboard')
      } else note('Check your inbox for a confirmation link before signing in.')
    } catch (e) {
      note((e as Error).message)
    } finally {
      wait(false)
    }
  }
  return (
    <Page title={title}>
      <form className="panel narrow form" onSubmit={submit}>
        {account ? (
          <Link className="btn" to="/dashboard">
            {t('Dashboard')}
          </Link>
        ) : (
          <>
            {endpoint ? (
              <>
                <button
                  type="button"
                  className="btn google-signin"
                  disabled={busy || !google}
                  aria-describedby={google === false ? 'google-status' : undefined}
                  onClick={googleSignIn}
                >
                  {t('Continue with Google')}
                </button>
                {google === false && (
                  <p id="google-status" className="note text-center">
                    {t('Google sign-in is currently unavailable.')}
                  </p>
                )}
                <div className="auth-divider">{t('or')}</div>
                {idSignup ? (
                  <>
                    <label>
                      {t('Student ID')}
                      <input
                        readOnly
                        value={studentId}
                        autoComplete="username"
                        name="identifier"
                        onFocus={(e) => e.currentTarget.select()}
                      />
                    </label>
                    <p className="note">
                      Save this ID before registering. You’ll need it to sign in on another device. This
                      account has no email or password reset.
                    </p>
                  </>
                ) : (
                  <label>
                    {t(signup ? 'Email' : 'Student ID or email')}
                    <input
                      key={signup ? 'email' : 'login'}
                      type={signup ? 'email' : 'text'}
                      maxLength={254}
                      required
                      name="identifier"
                      autoComplete="username"
                      autoCapitalize="none"
                      spellCheck={false}
                    />
                  </label>
                )}
                <label>
                  {t('Password')}
                  <input
                    required
                    type="password"
                    name="password"
                    minLength={signup ? 12 : 1}
                    maxLength={128}
                    autoComplete={signup ? 'new-password' : 'current-password'}
                  />
                </label>
                {signup && (
                  <p className="note">
                    Use at least 12 characters. Ask a parent or guardian for help with registration.
                  </p>
                )}
                <button className="btn" disabled={busy}>
                  {busy ? 'Please wait…' : title}
                </button>
                {message && <p role="status">{t(message)}</p>}
              </>
            ) : (
              <div className="notice">
                <b>{t('Guest mode')}</b>
                <p className="mt-2">
                  Student accounts require the Supabase learning service. It hasn’t been connected on
                  this site. You can study, take exams and keep progress in this browser without a
                  password.
                </p>
              </div>
            )}
            <Link className="btn outline" to="/dashboard">
              {t('Continue as guest')}
            </Link>
            <Link className="link" to={signup ? '/login' : '/register'}>
              {t(signup ? 'Student Login' : 'Register')}
            </Link>
          </>
        )}
      </form>
    </Page>
  )
}
export function About() {
  return (
    <Page title="Built with Innovation. Developed by Ashemu Studio.">
      <div className="panel article">
        <h2>Achieve Your Goal – Ashemu</h2>
        <p>
          Achieve Your Goal – Ashemu is an educational technology platform developed by Ashemu Studio to
          help students access learning resources, improve their knowledge and work towards academic
          success.
        </p>
        <h3>Learn Today. Lead Tomorrow.</h3>
        <p>
          Our goal is to make short, structured study sessions available to Sri Lankan O/L and A/L
          students, on any screen. Ashemu is an independent learning platform. Check the current syllabus
          and examination guidance with your school.
        </p>
        <h3>Developed by Ashemu Studio</h3>
        <p>
          Branding, design, software and original revision materials by Ashemu Studio. Built with React,
          TypeScript, Vite, Tailwind CSS, Lucide and Framer Motion. Connected learning services run
          separately on Supabase.
        </p>
        <h3>Privacy and study data</h3>
        <p>
          If you continue with Google, Google shares your email address and basic profile with Supabase
          to sign you in. A student ID without an email is a separate account. Use your original sign-in
          method to keep accessing its progress.
        </p>
        <p>
          Guest progress is stored on this device until you clear it. Accounts save progress, recent
          attempts, study plans and tutor history in the learning service. Authorised staff can review
          submitted written work and support messages. The optional leaderboard displays an alias and
          points. Do not share your school, address, phone number or passwords in free text.
        </p>
        <Link className="link" to="/contact">
          Contact support
        </Link>
      </div>
    </Page>
  )
}
const faqs = [
  [
    'How do I use my account on another device?',
    'Save the student ID shown at registration and on your dashboard. Open Student Login on the other device and enter the same ID and password. Keep your password private. Student ID accounts do not support email recovery.',
  ],
  [
    'Where is my progress saved?',
    'Guest progress stays in this browser. Clear it on the dashboard before leaving a shared computer. Signing in opens a separate account and does not import guest activity.',
  ],
  [
    'How do I get a paper?',
    'Open Past Papers and choose a subject, year or language. Download Ministry files directly from the linked PDF viewer. Use Study Resources for original Ashemu papers.',
  ],
  [
    'How are written answers marked?',
    'Use the guide after submission to self-assess as a guest. Signed-in students can request a staff review. Sign in again to see returned feedback.',
  ],
  [
    'How do I request removal of account data?',
    'Sign in, select Contact Us and request deletion. Never put a password in your request.',
  ],
]
export function Contact({ help = false }: { help?: boolean }) {
  const [params] = useSearchParams(),
    { t, account } = useApp(),
    [kind, choose] = useState(params.has('report') ? 'Report a problem' : 'Contact Us'),
    [msg, write] = useState(''),
    [reply, status] = useState(''),
    [busy, wait] = useState(false)
  const email = import.meta.env.VITE_CONTACT_EMAIL
  async function send(e: FormEvent) {
    e.preventDefault()
    if (!msg.trim()) return
    wait(true)
    try {
      await api('support', { kind, msg: msg.trim() })
      status('Message received by the support team.')
      write('')
    } catch (e) {
      status((e as Error).message)
    } finally {
      wait(false)
    }
  }
  return (
    <Page title={t(help ? 'Help Centre' : 'Contact Us')}>
      <div className="twocol">
        <div className="panel">
          <h2 className="mb-5">{t('Frequently asked questions')}</h2>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <Link className="link" to="/about">
            Website information
          </Link>
        </div>
        <form onSubmit={send} className="form panel">
          <h2>{t('Contact Us')}</h2>
          <Choice
            label="Request type"
            value={kind}
            set={choose}
            options={['Contact Us', 'Feedback', 'Report a problem']}
          />
          <label>
            {t('Message')}
            <textarea
              required
              rows={5}
              maxLength={1500}
              placeholder="Leave out personal details."
              value={msg}
              onChange={(e) => write(e.target.value)}
            />
          </label>
          {account ? (
            <button className="btn" disabled={!msg.trim() || busy}>
              {t('Send message')}
            </button>
          ) : email ? (
            <a
              className="btn"
              href={
                'mailto:' +
                email +
                '?subject=' +
                encodeURIComponent(kind) +
                '&body=' +
                encodeURIComponent(msg)
              }
            >
              Open email draft
            </a>
          ) : (
            <>
              <p className="notice">
                {endpoint
                  ? 'Sign in to send your message.'
                  : 'Support delivery needs the learning service or a configured contact email. Save your message locally for now.'}
              </p>
              {endpoint ? (
                <Link className="link" to="/login">
                  {t('Login')}
                </Link>
              ) : (
                <a
                  className="link"
                  download="ashemu-support.txt"
                  href={'data:text/plain;charset=utf-8,' + encodeURIComponent(kind + '\n' + msg)}
                >
                  Download draft
                </a>
              )}
            </>
          )}
          {reply && <p role="status">{reply}</p>}
        </form>
      </div>
    </Page>
  )
}
export function Tutor() {
  const { p, lessons, exams, subjects, t, lang, update, account, tell } = useApp()
  const live = account?.tutorEnabled === true
  const [params] = useSearchParams()
  const initial = lessons.find((l) => l.id === params.get('lesson'))
  const [grade, change] = useState(String(initial?.grade ?? p.profile.grade)),
    [sub, set] = useState(
      initial?.subject || p.profile.subjects[0] || (+grade < 12 ? 'math' : 'combined'),
    ),
    [topic, select] = useState(initial?.id || ''),
    [language, speak] = useState(lang === 'si' || params.get('lang') === 'si' ? 'Sinhala' : 'English'),
    [input, write] = useState(''),
    [busy, wait] = useState(false)
  const filtered = subjects.filter((s) => (s.level === 'O/L') === +grade < 12),
    topics = lessons.filter((l) => l.subject === sub && l.grade === +grade),
    lesson = topics.find((l) => l.id === topic) || topics[0],
    unit = lesson && lesson.kind !== 'lesson' && units[lesson.id],
    useSinhala = unit && language === 'Sinhala',
    notes = useSinhala
      ? [unit.titleSi, ...unit.pairs.map((pair) => pair[1].replace(/[\[\]]/g, ''))]
      : lesson
        ? [lesson.title, lesson.note, lesson.diagram, lesson.example]
        : []
  const suggestions = [
    'Explain this lesson step by step',
    'Create a practice quiz',
    'Make revision notes',
    'Plan a 30-minute study session',
  ]
  useEffect(() => {
    if (p.chat.length) document.getElementById('last-message')?.scrollIntoView({ block: 'nearest' })
  }, [p.chat.length])
  async function send(prompt: string) {
    if (!prompt.trim() || busy) return
    const chat: Message[] = [...p.chat.slice(-38), { role: 'user', content: prompt.trim() }]
    wait(true)
    try {
      let content = ''
      if (live) {
        const result = await api<{ text: string }>('tutor', {
          grade: +grade,
          subject: filtered.find((s) => s.id === sub)?.name,
          language,
          chat: chat.slice(-8),
          context: notes.join('\n'),
        })
        content = result.text
      } else if (lesson) {
        const q = exams.find((e) => e.id === lesson.id)?.questions[0]
        content =
          useSinhala && prompt === suggestions[3]
            ? 'මිනිත්තු 5 · ' +
              unit.titleSi +
              ' ගැන මතක කරුණු ලියන්න.\nමිනිත්තු 10 · පාඩම හා උදාහරණය කියවන්න.\nමිනිත්තු 10 · ප්‍රශ්නවලට පිළිතුරු සපයන්න.\nමිනිත්තු 5 · වැරදි නිවැරදි කරන්න.'
            : prompt === suggestions[3]
              ? '5 min · Recall what you know about ' +
                lesson.title +
                '\n10 min · Read the worked example.\n10 min · Solve the topic quiz.\n5 min · Correct any errors, then take a break.'
              : prompt === suggestions[1] && q
                ? q.prompt +
                  '\n' +
                  (q.options?.join(' / ') || '') +
                  (useSinhala ? '\n\nපිළිතුර · ' : '\n\nAnswer · ') +
                  q.answer +
                  '\n' +
                  q.why
                : notes.join('\n\n')
      }
      update({ chat: [...chat, { role: 'assistant', content }] })
      write('')
    } catch (e) {
      tell((e as Error).message)
    } finally {
      wait(false)
    }
  }
  return (
    <Page
      title="ASHEMU AI TUTOR"
      lead="Ask about a lesson, work through a difficult answer or plan your revision."
    >
      <div className="filters">
        <Choice
          label="Grade"
          value={grade}
          set={(x) => {
            change(x)
            set(+x < 12 ? 'math' : 'combined')
          }}
          options={['10', '11', '12', '13'].map((x) => [
            x,
            (+x < 12 ? 'O/L' : 'A/L') + ' · ' + t('Grade') + ' ' + x,
          ])}
        />
        <SubjectChoice items={filtered} value={sub} set={set} />
        {topics.length > 1 && (
          <Choice
            label="Lesson"
            value={lesson.id}
            set={select}
            options={topics.map((l) => [
              l.id,
              language === 'Sinhala' && units[l.id] ? units[l.id].titleSi : l.title,
            ])}
          />
        )}
        {(live || unit) && (
          <Choice
            label="Answer language"
            value={language}
            set={speak}
            options={['English', 'Sinhala']}
          />
        )}
        <button
          className="link"
          disabled={!p.chat.length || busy}
          onClick={() => {
            if (confirm('Clear this conversation?')) update({ chat: [] })
          }}
        >
          <Trash2 size={16} />
          {t('Clear chat')}
        </button>
      </div>
      <div className="panel stack">
        {!account ? (
          <p className="notice">
            Guest mode uses prepared study cards. Live AI chat in Sinhala and English requires{' '}
            {endpoint ? (
              <Link className="link" to="/login">
                student login
              </Link>
            ) : (
              'Supabase and a server-side AI key'
            )}
            .
          </p>
        ) : !live ? (
          <p className="notice">
            Live tutoring needs a server-side AI key and model. You can use the prepared study cards
            while your administrator sets up the tutor.
          </p>
        ) : (
          <p className="notice">
            OpenAI receives your last eight messages, grade, subject and lesson notes. Leave out personal
            information. AI can make mistakes. Check answers with a teacher.{' '}
            <Link to="/contact?report=1" className="link">
              Report a problem
            </Link>
          </p>
        )}
        {p.chat.map((m, i) => (
          <div
            key={i}
            id={i === p.chat.length - 1 ? 'last-message' : undefined}
            className={'bubble ' + m.role}
          >
            <b>{m.role === 'user' ? 'You' : 'Ashemu'}</b>
            <p className="whitespace-pre-wrap">{m.content}</p>
            {m.role === 'assistant' && (
              <button
                className="link mt-3"
                onClick={() =>
                  navigator.clipboard
                    .writeText(m.content)
                    .then(() => tell('Copied'))
                    .catch(() => tell('Select the answer to copy it manually.'))
                }
              >
                <Copy size={15} />
                {t('Copy')}
              </button>
            )}
          </div>
        ))}
        {busy && <p role="status">Working through your question…</p>}
        <h3>
          <Sparkles />
          {notes[0] || 'Select a topic'}
        </h3>
        <div className="buttons">
          {unit && <CardPractice lessonId={lesson.id} si={!!useSinhala} />}
          {(live ? suggestions : suggestions.slice(1)).map((a) => (
            <button
              className="chip"
              disabled={busy || (!live && !lesson)}
              onClick={() => send(a)}
              key={a}
            >
              {a}
            </button>
          ))}
        </div>
        {live && (
          <form
            className="flex gap-3"
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
          >
            <textarea
              rows={2}
              aria-label="Message"
              placeholder={language === 'Sinhala' ? 'ඔබේ ප්‍රශ්නය ලියන්න' : 'Ask a question…'}
              maxLength={1800}
              value={input}
              onChange={(e) => write(e.target.value)}
            />
            <button className="btn" disabled={busy || !input.trim()} aria-label="Send">
              <Send size={19} />
            </button>
          </form>
        )}
      </div>
    </Page>
  )
}
