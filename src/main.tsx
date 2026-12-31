import { Component, lazy, Suspense, useState, useEffect, useRef, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { ChevronDown, Globe2, Menu, Sparkles, X, Check, UserRound } from 'lucide-react'
import { LazyMotion, domAnimation, m, MotionConfig } from 'framer-motion'
import { langs, type Lang } from './i18n'
import { Provider, useApp } from './store'
import { asset } from './ui'
import { Home } from './Home'
import { Catalogue, Subject, Lesson, Library } from './Learn'
import { NotesLibrary, NoteReader } from './Notes'
import { Chemistry } from './chemistry/Chemistry'
import { ExamList, TakeExam, Review } from './Exam'
import { Auth, About, Contact, Tutor } from './Services'
import './style.css'
const Physics = lazy(() => import('./physics/Physics'))
const Questionnaires = lazy(() => import('./questionnaires/Questionnaires'))
const Admin = lazy(() => import('./Admin'))
const Dashboard = lazy(() => import('./Dashboard'))
const Planner = lazy(() => import('./Planner'))
const nav = [
  ['Home', '/'],
  ['Education', '/levels'],
  ['Past Papers', '/papers'],
  ['Online Exams', '/exams'],
  ['AI Tutor', '/tutor'],
  ['Resources', '/resources'],
]
const education = [
  ['O/L Education', '/ol'],
  ['A/L Education', '/al'],
  ['All subjects', '/learn'],
]
const resources = [
  ['O/L Short Notes', '/notes'],
  ['A/L Chemistry', '/chemistry'],
  ['A/L Physics', '/physics'],
  ['A/L past papers', '/questionnaires'],
  ['Study Resources', '/resources'],
  ['Dashboard', '/dashboard'],
  ['Study Planner', '/planner'],
  ['About Us', '/about'],
  ['Contact Us', '/contact'],
  ['Help Centre', '/help'],
]
function Brand() {
  return (
    <Link className="brand" aria-label="Ashemu home" to="/">
      <img src={asset('ashemu.svg')} alt="" />
      <div>
        ASHEMU<span>ACHIEVE YOUR GOAL</span>
      </div>
    </Link>
  )
}
function Header() {
  const { lang, t, language, account } = useApp(),
    loc = useLocation()
  const [drop, open] = useState(''),
    [mobile, toggle] = useState(false)
  const ref = useRef<HTMLElement>(null)
  function close() {
    open('')
    toggle(false)
  }
  useEffect(() => {
    close()
  }, [loc])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [loc.pathname])
  useEffect(() => {
    const out = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) close()
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('pointerdown', out)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', out)
      document.removeEventListener('keydown', esc)
    }
  }, [])
  function dropdown(key: string, items: string[][]) {
    return (
      <div className="drop" key={key}>
        <button aria-expanded={drop === key} onClick={() => open(drop === key ? '' : key)}>
          {key === 'Language' ? (
            <>
              <Globe2 size={18} />
              {lang.toUpperCase()}
            </>
          ) : (
            t(key)
          )}
          <ChevronDown size={15} />
        </button>
        {drop === key && (
          <div className="pop">
            {items.map(([label, url]) =>
              key === 'Language' ? (
                <button
                  key={label}
                  onClick={() => {
                    language(url as Lang)
                    close()
                  }}
                >
                  {label}
                  {url === lang && <Check size={15} />}
                </button>
              ) : (
                <Link key={url} to={url}>
                  {t(label)}
                </Link>
              ),
            )}
          </div>
        )}
      </div>
    )
  }
  const auth = account ? (
    <Link className="btn" to="/dashboard">
      <UserRound size={17} />
      {t('Dashboard')}
    </Link>
  ) : (
    <>
      <Link className="login" to="/login">
        {t('Login')}
      </Link>
      <Link className="btn" to="/register">
        {t('Register')}
      </Link>
    </>
  )
  return (
    <header ref={ref}>
      <div className="wrap top">
        <Brand />
        <nav className={mobile ? 'open' : ''}>
          {nav.map(([label, url]) =>
            label === 'Education' ? (
              dropdown(label, education)
            ) : label === 'Resources' ? (
              dropdown(label, resources)
            ) : (
              <Link className={loc.pathname === url ? 'active' : ''} to={url} key={url}>
                {label === 'AI Tutor' && <Sparkles size={18} color="#7545fa" />}
                {t(label)}
              </Link>
            ),
          )}
          <div className="auth-mobile">{auth}</div>
        </nav>
        <div className="tools">
          {dropdown(
            'Language',
            Object.entries(langs).map(([k, v]) => [v, k]),
          )}
          <div className="auth">{auth}</div>
          <button
            className="mobile icon"
            aria-label="Menu"
            aria-expanded={mobile}
            onClick={() => {
              open('')
              toggle(!mobile)
            }}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
function Footer() {
  const { t, account, logout } = useApp()
  return (
    <footer>
      <div className="wrap">
        <div className="between">
          <Brand />
          <div className="flex flex-wrap gap-5">
            {[...education.slice(0, 2), ...resources].map(([label, url]) => (
              <Link key={url} to={url}>
                {t(label)}
              </Link>
            ))}
            <Link to="/about">{t('Privacy and study data')}</Link>
            {account && account.role !== 'student' && <Link to="/admin">Studio</Link>}
            {account && <button onClick={logout}>{t('Sign out')}</button>}
          </div>
        </div>
        <div className="between">
          <span>© 2026 Ashemu Studio. All Rights Reserved.</span>
          <span>Developed by Ashemu Studio</span>
        </div>
      </div>
    </footer>
  )
}
function App() {
  const { toast, loading, error, warn, flush, account, sync } = useApp(),
    loc = useLocation()
  const wait = (
    <p className="wrap page" role="status">
      Loading…
    </p>
  )
  return (
    <>
      <Header />
      {error && (
        <div role="alert" className="notice">
          {error}{' '}
          {sync === 'failed' ? (
            <button className="link" onClick={() => void flush()}>
              Retry save
            </button>
          ) : (
            <button className="link" onClick={() => warn('')}>
              Dismiss
            </button>
          )}
        </div>
      )}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
      <main>
        <Suspense fallback={wait}>
          {loading ? (
            wait
          ) : (
            <LazyMotion features={domAnimation}>
              <MotionConfig reducedMotion="user">
                <m.div
                  key={loc.pathname + (account?.id || 'guest')}
                  initial={{ opacity: 0.7, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Routes>
                    <Route path="/" element={<Home />} />
                    {['levels', 'ol', 'al', 'learn'].map((p) => (
                      <Route key={p} path={p} element={<Catalogue mode={p} />} />
                    ))}
                    <Route path="/subject/:id" element={<Subject />} />
                    <Route path="/notes" element={<NotesLibrary />} />
                    <Route path="/physics/:id?" element={<Physics />} />
                    <Route path="/chemistry/:unit?" element={<Chemistry />} />
                    <Route path="/notes/:id" element={<NoteReader />} />
                    <Route path="/lesson/:id" element={<Lesson />} />
                    <Route path="/papers" element={<Library />} />
                    <Route path="/questionnaires/:course?/:year?" element={<Questionnaires />} />
                    <Route path="/resources" element={<Library all />} />
                    <Route path="/exams" element={<ExamList />} />
                    <Route path="/exam/:id" element={<TakeExam />} />
                    <Route path="/review/:id" element={<Review />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/planner" element={<Planner />} />
                    <Route path="/tutor" element={<Tutor />} />
                    <Route path="/login" element={<Auth />} />
                    <Route path="/register" element={<Auth signup />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/help" element={<Contact help />} />
                    <Route path="/about" element={<About />} />
                    <Route
                      path="*"
                      element={
                        <section className="page wrap">
                          <h1>Page unavailable</h1>
                          <Link to="/" className="link">
                            Back to home
                          </Link>
                        </section>
                      }
                    />
                  </Routes>
                </m.div>
              </MotionConfig>
            </LazyMotion>
          )}
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <div className="page wrap">
        <h1>We couldn’t display this page.</h1>
        <p>Check that browser storage is available.</p>
        <button
          className="btn"
          onClick={() => {
            location.hash = '/'
            location.reload()
          }}
        >
          Reload home
        </button>
      </div>
    ) : (
      this.props.children
    )
  }
}
createRoot(document.getElementById('root')!).render(
  <Boundary>
    <HashRouter>
      <Provider>
        <App />
      </Provider>
    </HashRouter>
  </Boundary>,
)
