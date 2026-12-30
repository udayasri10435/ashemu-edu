import { useEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, ArrowUp } from 'lucide-react'
import { books, fold, matchesBook, readingSubjects, subjectNames, type Book } from './ol/notes'
import type { Section } from './ol/revision'
import type { Subject } from './core'
import { useApp } from './store'
import { Page, Query, Choice, Empty, SubjectChoice } from './ui'
import './notes.css'

const shortNotes = 'O/L Short Notes'
type Mode = 'both' | 'en' | 'si'
const includes = (s: string, q: string) => fold(s).includes(q)
const linesOf = (s: Section, mode: Mode) =>
  [[s.title, s.titleSi], ...s.paragraphs].flatMap((pair) =>
    mode === 'both' ? pair : [pair[mode === 'en' ? 0 : 1]],
  )

// Match without Sinhala joiners, then highlight the original text with its shaping intact.
function Highlight({ line, q }: { line: string; q: string }) {
  if (!q || !includes(line, q)) return line
  const value = line.normalize()
  const offsets: number[] = []
  for (let i = 0; i < value.length; i++) if (!/[\u200c\u200d]/.test(value[i])) offsets.push(i)
  offsets.push(value.length)
  const lowered = fold(value)
  const parts = []
  let cursor = 0
  for (let i = lowered.indexOf(q); i !== -1; i = lowered.indexOf(q, cursor)) {
    parts.push(value.slice(offsets[cursor], offsets[i]))
    cursor = i + q.length
    parts.push(<mark key={i}>{value.slice(offsets[i], offsets[cursor])}</mark>)
  }
  return (
    <>
      {parts}
      {value.slice(offsets[cursor])}
    </>
  )
}
export function NotesLink({ subject = '', grade = '' }: { subject?: string; grade?: string }) {
  const { t } = useApp()
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (grade === '10' || grade === '11') params.set('grade', grade)
  return (
    <Link to={'/notes' + (params.size ? '?' + params : '')} className="btn small outline">
      <BookOpen size={17} />
      {t(shortNotes)}
    </Link>
  )
}

export function BookCard({ b, query = '', subject }: { b: Book; query?: string; subject?: string }) {
  const { t } = useApp()
  const q = fold(query.trim())
  const result =
    q &&
    [b.idea, b.ideaSi, ...b.sections.flatMap((s) => linesOf(s, 'both'))].find((line) =>
      includes(line, q),
    )
  const url = '/notes/' + b.id + (result ? '?q=' + encodeURIComponent(query.trim()) : '')
  const start = result ? Math.max(0, fold(result).indexOf(q) - 38) : 0
  return (
    <Link className="reading-card interactive" to={url}>
      <div className="between">
        <small className="book-course">{subject || subjectNames[b.subject]}</small>
        <small>{b.grade ? t('Grade') + ' ' + b.grade : 'O/L'}</small>
      </div>
      <h3 lang="en">
        <Highlight line={b.title} q={q} />
      </h3>
      <p lang="si">
        <Highlight line={b.titleSi} q={q} />
      </p>
      {result ? (
        <div className="excerpt">
          {start > 0 ? '…' : ''}
          <Highlight line={result.slice(start, start + q.length + 95)} q={q} />
          {result.length > start + q.length + 95 ? '…' : ''}
        </div>
      ) : (
        <small className="topic-preview">
          {b.sections
            .slice(0, 3)
            .map((s) => s.title)
            .join(' · ')}
        </small>
      )}
      <div className="between card-action">
        <small>
          {b.sections.length} {t('topics')}
        </small>
        <span className="link">
          {t('Read notes')} <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  )
}
export function NotesLibrary({ only }: { only?: Subject }) {
  const { subjects, t, lang } = useApp()
  const [params] = useSearchParams()
  const [query, search] = useState(params.get('q') || ''),
    [subject, choose] = useState(only?.id || params.get('subject') || ''),
    [grade, change] = useState(params.get('grade') || '')
  const courses = [...subjects, ...readingSubjects].filter((s) => books.some((b) => b.subject === s.id))
  const rows = books.filter(
    (b) =>
      (!subject || b.subject === subject) &&
      (!grade || !b.grade || b.grade === +grade) &&
      matchesBook(b, courses.find((c) => c.id === b.subject)?.name || '', query),
  )
  const reset = () => {
    search('')
    choose(only?.id || '')
    change('')
  }
  return (
    <Page
      title={only?.name || t(shortNotes)}
      lead={
        only
          ? 'O/L · ' + only.intro
          : t('Search the full text in English or Sinhala.') +
            (lang === 'en' ? ' · ඉංග්‍රීසි හෝ සිංහල වචන යොදා සොයන්න' : '')
      }
      action={
        only ? (
          <NotesLink />
        ) : (
          <Link className="link" to="/ol">
            {t('O/L Education')} <ArrowRight size={16} />
          </Link>
        )
      }
    >
      <div className="filters">
        <Query value={query} set={search} />
        {!only && <SubjectChoice items={courses} all value={subject} set={choose} />}
        <Choice
          label={t('Grade')}
          all="All grades"
          value={grade}
          set={change}
          options={['10', '11'].map((g) => [g, t('Grade') + ' ' + g])}
        />
      </div>
      <div className="between mb-5">
        <small aria-live="polite">
          {rows.length} {t('books')} ·{' '}
          {rows.reduce((n, b) => n + b.sections.length, 0).toLocaleString('en')} {t('topics')}
        </small>
        <button className="link" onClick={reset}>
          {t('Reset filters')}
        </button>
      </div>
      {rows.length ? (
        <div className="book-grid">
          {rows.map((b) => (
            <BookCard
              key={b.id}
              b={b}
              query={query}
              subject={only ? undefined : courses.find((c) => c.id === b.subject)?.name}
            />
          ))}
        </div>
      ) : (
        <Empty reset={reset} />
      )}
    </Page>
  )
}

export function NoteReader() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const b = books.find((x) => x.id === id)
  if (!b) return <NotesLibrary />
  const oldPage = Number(params.get('page'))
  const number = Number(params.get('section')) || b.topics.filter(([p]) => p <= oldPage).length
  return <Reader key={b.id + params.toString()} b={b} initial={params.get('q') || ''} start={number} />
}

function Reader({ b, initial, start }: { b: Book; initial: string; start: number }) {
  const { t, subjects } = useApp()
  const course = [...subjects, ...readingSubjects].find((item) => item.id === b.subject)
  const [mode, changeMode] = useState<Mode>('both')
  const [query, setQuery] = useState(initial)
  const bar = useRef<HTMLDivElement>(null)
  const q = fold(query.trim())
  const rows = b.sections
    .map((s, i) => ({ ...s, n: i + 1 }))
    .filter((s) => !q || linesOf(s, mode).some((line) => includes(line, q)))
  const intro = (mode !== 'si' && includes(b.idea, q)) || (mode !== 'en' && includes(b.ideaSi, q))
  const jump = (n: number) => document.getElementById('topic-' + n)?.scrollIntoView()
  useEffect(() => {
    if (!start) return
    const frame = requestAnimationFrame(() => jump(start))
    return () => cancelAnimationFrame(frame)
  }, [start])
  function search(value: string) {
    setQuery(value)
    if ((bar.current?.getBoundingClientRect().top ?? 1) <= 1) bar.current?.scrollIntoView()
  }
  function switchLanguage(next: Mode) {
    const bottom = bar.current?.getBoundingClientRect().bottom || 0
    const active = Array.from(document.querySelectorAll('.note-topic')).find(
      (el) => el.getBoundingClientRect().bottom > bottom,
    )
    changeMode(next)
    if (q) search(query)
    else if (active && active.getBoundingClientRect().top <= bottom + 22)
      requestAnimationFrame(() => active.scrollIntoView())
  }
  const pair = (en: string, si: string) => (
    <div className="note-pair">
      {mode !== 'si' && (
        <p lang="en">
          <Highlight line={en} q={q} />
        </p>
      )}
      {mode !== 'en' && (
        <p lang="si">
          <Highlight line={si} q={q} />
        </p>
      )}
    </div>
  )
  return (
    <div className="wrap page note-reader" data-mode={mode}>
      <div className="between">
        <Link className="link" to={'/notes' + (initial ? '?q=' + encodeURIComponent(initial) : '')}>
          <ArrowLeft size={16} />
          {t(shortNotes)}
        </Link>
        <Link className="link" to={'/subject/' + b.subject}>
          {course?.name} <ArrowRight size={16} />
        </Link>
      </div>
      <div className="note-title">
        <small>
          {b.grade ? t('Grade') + ' ' + b.grade : 'O/L'} · {b.sections.length} {t('topics')}
        </small>
        {mode !== 'si' ? <h1 lang="en">{b.title}</h1> : <h1 lang="si">{b.titleSi}</h1>}
        {mode === 'both' && <p lang="si">{b.titleSi}</p>}
      </div>
      <div className="reading-bar" ref={bar} role="region" aria-label={t('Reading controls')}>
        <Query value={query} set={search} />
        <Choice
          label={t('Jump to topic')}
          all="Jump to topic"
          value=""
          set={(value) => jump(Number(value))}
          options={rows.map((s) => [
            String(s.n),
            s.n +
              '. ' +
              (mode === 'si' ? s.titleSi : mode === 'en' ? s.title : s.title + ' · ' + s.titleSi),
          ])}
        />
        <div role="group" aria-label={t('Language')} className="note-languages">
          {(['both', 'en', 'si'] as const).map((m) => (
            <button
              key={m}
              type="button"
              lang={m === 'both' ? undefined : m}
              aria-pressed={mode === m}
              onClick={() => switchLanguage(m)}
            >
              {m === 'both' ? t('Both') : m === 'si' ? 'සිංහල' : 'English'}
            </button>
          ))}
        </div>
      </div>
      {q && (
        <div className="between note-hits">
          <small role="status">
            {rows.length} / {b.sections.length} {t('topics')}
            {intro ? ' · ' + t('Overview') : ''}
          </small>
          <button className="link" onClick={() => search('')}>
            {t('Show all topics')}
          </button>
        </div>
      )}
      {intro && <aside className="note-intro">{pair(b.idea, b.ideaSi)}</aside>}
      {rows.map((s) => (
        <article className="note-topic" key={s.n} id={'topic-' + s.n}>
          <div className="topic-name">
            <span>{String(s.n).padStart(2, '0')}</span>
            <h2>
              {mode !== 'si' && (
                <span lang="en">
                  <Highlight line={s.title} q={q} />
                </span>
              )}
              {mode !== 'en' && (
                <span lang="si">
                  <Highlight line={s.titleSi} q={q} />
                </span>
              )}
            </h2>
          </div>
          {s.paragraphs.map(([en, si], i) => (
            <div key={i}>{pair(en, si)}</div>
          ))}
        </article>
      ))}
      {!rows.length && !intro && (
        <Empty
          reset={() => {
            changeMode('both')
            search('')
          }}
        />
      )}
      <div className="note-source">
        <small>
          {t('Adapted study notes')} · {b.source}
          {b.id === 'english-novels' ? ' · Nirmala Kaluarachchi' : ''}
        </small>
        <button className="link" onClick={() => window.scrollTo(0, 0)}>
          <ArrowUp size={16} />
          {t('Back to top')}
        </button>
      </div>
    </div>
  )
}
