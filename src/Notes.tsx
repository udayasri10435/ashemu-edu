import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react'
import { books, matchesBook, readingSubjects, type Book } from './ol/notes'
import type { Subject } from './core'
import { useApp } from './store'
import { asset, Page, Query, Choice, Empty, SubjectChoice } from './ui'
import './notes.css'

const shortNotes = 'O/L Short Notes'
const path = (b: Book, page: string | number) => asset('notes/' + b.id + '/' + page + '.webp')
const matches = (s: string, query: string) =>
  s.normalize().toLowerCase().includes(query.trim().normalize().toLowerCase())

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

function bookInfo(b: Book, t: (s: string) => string) {
  return [b.grade ? t('Grade') + ' ' + b.grade : 'O/L', b.language, b.pages + ' ' + t('pages')].join(
    ' · ',
  )
}

export function BookCard({ b, query = '', subject }: { b: Book; query?: string; subject?: string }) {
  const { t, lang } = useApp()
  const match = query.trim() && b.topics.find(([, en, si]) => matches(en + ' ' + si, query))
  return (
    <Link
      className="reading-card interactive"
      to={'/notes/' + b.id + (match ? '?page=' + match[0] : '')}
    >
      <div className="book-jacket">
        <img loading="lazy" src={path(b, 'cover')} alt="" />
      </div>
      <div className="min-w-0">
        {subject && <small className="book-course">{subject}</small>}
        <h3 lang="en">{b.title}</h3>
        <p lang="si">{b.titleSi}</p>
        <small>{bookInfo(b, t)}</small>
        <span className="link">
          {match ? match[lang === 'si' ? 2 : 1] + ' · ' + t('Page') + ' ' + match[0] : t('Read notes')}{' '}
          <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  )
}

export function NotesLibrary({ only }: { only?: Subject }) {
  const { subjects, t, lang } = useApp()
  const [params] = useSearchParams()
  const [query, search] = useState(''),
    [subject, choose] = useState(only?.id || params.get('subject') || ''),
    [grade, change] = useState(params.get('grade') || ''),
    [language, setLanguage] = useState('')
  const courses = [...subjects, ...readingSubjects].filter((s) => books.some((b) => b.subject === s.id))
  const rows = books.filter(
    (b) =>
      (!subject || b.subject === subject) &&
      (!grade || !b.grade || b.grade === +grade) &&
      matchesBook(b, courses.find((c) => c.id === b.subject)?.name || '', query, language),
  )
  const reset = () => {
    search('')
    choose(only?.id || '')
    change('')
    setLanguage('')
  }
  return (
    <Page
      title={only?.name || t(shortNotes)}
      lead={
        only
          ? 'O/L · ' + only.intro
          : t('Find a subject or search by topic.') + (lang === 'en' ? ' · විෂය හෝ පාඩම අනුව සොයන්න' : '')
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
        <Choice
          label={t('Language')}
          all="All languages"
          value={language}
          set={setLanguage}
          options={['English', 'Sinhala']}
        />
      </div>
      <div className="between mb-5">
        <small aria-live="polite">
          {rows.length} {t('books')} · {rows.reduce((n, b) => n + b.pages, 0).toLocaleString('en')}{' '}
          {t('pages')}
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
  const b = books.find((b) => b.id === id)
  if (!b) return <NotesLibrary />
  return <Reader key={id} b={b} start={Number(params.get('page'))} />
}

function Sheet({ b, n }: { b: Book; n: number }) {
  const { t } = useApp()
  const [error, setError] = useState(false)
  const wide = b.id === 'english-novels' || b.id === 'civic-economy'
  const letter =
    b.id === 'buddhism-lessons' ||
    b.id === 'sinhala-quotations' ||
    (b.id === 'geography' && (n <= 2 || n === 18 || n === 19 || n >= 29))
  const title = b.title + ' · ' + t('Page') + ' ' + n
  const section = b.topics.find(([page]) => page === n)
  return (
    <figure className="reading-sheet">
      <figcaption>
        {t('Page')} {n}{' '}
        {section && (
          <>
            {' '}
            · {section[1]} · <span lang="si">{section[2]}</span>
          </>
        )}
      </figcaption>
      {error ? (
        <button className="btn outline" onClick={() => setError(false)}>
          <RotateCcw size={16} />
          {t('Retry')} · {title}
        </button>
      ) : (
        <img
          loading="lazy"
          decoding="async"
          width={wide ? 1800 : letter ? 1391 : 1273}
          height={wide ? 1013 : 1800}
          alt={title + (section ? ' · ' + section[1] + ' · ' + section[2] : '')}
          src={path(b, n)}
          onError={() => setError(true)}
        />
      )}
    </figure>
  )
}

function Reader({ b, start }: { b: Book; start: number }) {
  const { subject, t, lang } = useApp()
  const course = readingSubjects.find((s) => s.id === b.subject) || subject(b.subject)
  const [page, setPage] = useState(1),
    [zoom, setZoom] = useState(100)
  const bar = useRef<HTMLDivElement>(null),
    sheets = useRef<HTMLDivElement>(null)
  const position = useRef<{ page: number; fraction: number } | null>(null)
  const numbers = Array.from({ length: b.pages }, (_, i) => i + 1)
  const chapter = b.topics.findLast(([p]) => p <= page)

  function jump(n: number) {
    const sheet = sheets.current?.children[n - 1]
    if (!sheet || !bar.current) return
    window.scrollBy(0, sheet.getBoundingClientRect().top - bar.current.offsetHeight - 6)
    sheets.current!.scrollLeft = 0
    setPage(n)
  }
  // The main navigation returns to the top after a route change.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (Number.isInteger(start) && start >= 1 && start <= b.pages) jump(start)
    })
    return () => cancelAnimationFrame(frame)
  }, [start, b.pages])

  useEffect(() => {
    const track = () => {
      if (!sheets.current || !bar.current) return
      const line = bar.current.offsetHeight + Math.min(120, window.innerHeight / 4)
      const children = sheets.current.children
      let lo = 0,
        hi = children.length
      while (lo + 1 < hi) {
        const mid = Math.floor((lo + hi) / 2)
        if (children[mid].getBoundingClientRect().top <= line) lo = mid
        else hi = mid
      }
      setPage(lo + 1)
    }
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', track)
    return () => {
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
    }
  }, [])

  function resize(next: number) {
    const sheet = sheets.current!.children[page - 1].getBoundingClientRect()
    position.current = {
      page,
      fraction: Math.max(0, (bar.current!.offsetHeight - sheet.top) / sheet.height),
    }
    setZoom(next)
  }
  useLayoutEffect(() => {
    if (!position.current || !sheets.current) return
    const { page: n, fraction } = position.current
    position.current = null
    jump(n)
    window.scrollBy(0, sheets.current.children[n - 1].getBoundingClientRect().height * fraction)
  }, [zoom])

  return (
    <section className="wrap page note-reader">
      <div className="between flex-wrap mb-5">
        <Link className="link" to={'/subject/' + b.subject}>
          <ArrowLeft size={17} />
          {course.name}
        </Link>
        <Link className="link" to="/notes">
          <BookOpen size={17} />
          {t(shortNotes)}
        </Link>
      </div>
      <small>{bookInfo(b, t)}</small>
      <h1 lang="en">{b.title}</h1>
      <p lang="si">{b.titleSi}</p>
      <div className="book-idea">
        <p lang="en">{b.idea}</p>
        <p lang="si">{b.ideaSi}</p>
      </div>
      <div ref={bar} className="reading-bar" role="group" aria-label={t('Reading controls')}>
        <Choice
          label={t('Jump to topic')}
          value={String(chapter?.[0] || '')}
          set={(v) => jump(+v || 1)}
          all="Jump to topic"
          options={b.topics.map(([n, en, si]) => [
            String(n),
            n + ' · ' + (lang === 'si' ? si + ' · ' + en : en + ' · ' + si),
          ])}
        />
        <div className="reading-buttons">
          <button
            className="icon"
            disabled={page === 1}
            onClick={() => jump(page - 1)}
            aria-label={t('Previous page')}
          >
            <ChevronLeft />
          </button>
          <Choice
            label={t('Page')}
            value={String(page)}
            set={(v) => jump(+v)}
            options={numbers.map((n) => [String(n), String(n)])}
          />
          <span>/ {b.pages}</span>
          <button
            className="icon"
            disabled={page === b.pages}
            onClick={() => jump(page + 1)}
            aria-label={t('Next page')}
          >
            <ChevronRight />
          </button>
        </div>
        <div className="reading-buttons">
          <button
            className="icon"
            disabled={zoom === 100}
            onClick={() => resize(zoom - 50)}
            aria-label={t('Zoom out')}
          >
            <Minus />
          </button>
          <button
            className="reading-reset"
            disabled={zoom === 100}
            aria-label={t('Fit to width')}
            onClick={() => resize(100)}
          >
            {zoom}%
          </button>
          <button
            className="icon"
            disabled={zoom === 300}
            onClick={() => resize(zoom + 50)}
            aria-label={t('Zoom in')}
          >
            <Plus />
          </button>
        </div>
      </div>
      <div
        className="reading-sheets"
        ref={sheets}
        tabIndex={0}
        role="region"
        aria-label={b.title}
        style={{ '--sheet-width': zoom + '%' } as React.CSSProperties}
      >
        {numbers.map((n) => (
          <Sheet key={n} b={b} n={n} />
        ))}
      </div>
      <div className="between mt-6 flex-wrap">
        <button className="link" onClick={() => jump(1)}>
          {t('Back to top')}
        </button>
        <NotesLink subject={b.subject} />
      </div>
    </section>
  )
}
