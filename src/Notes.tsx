import { useEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, ArrowUp } from 'lucide-react'
import { books, fold, matchesBook, readingSubjects, subjectNames, type Book } from './ol/notes'
import type { Section } from './ol/revision'
import type { Subject } from './core'
import { useApp } from './store'
import { Page, Query, Choice, Empty, SubjectChoice } from './ui'
import {
  usePageIndex,
  loadBook,
  findPages,
  type Mode,
  type PageHit,
  type IndexedPage,
} from './ol/pageSearch'
import './notes.css'

const shortNotes = 'O/L Short Notes'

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

export function SearchStatus({ state }: { state: ReturnType<typeof usePageIndex> }) {
  const { t } = useApp()
  if (state.error)
    return (
      <div role="alert">
        {t('Some text could not be loaded.')}{' '}
        <button className="link" onClick={state.retry}>
          {t('Retry')}
        </button>
      </div>
    )
  return state.loading ? <p role="status">{t('Searching pages…')}</p> : null
}

function pageUrl(b: Book, page = 1, query = '') {
  const p = new URLSearchParams({ view: 'full', page: String(page) })
  if (query.trim()) p.set('q', query.trim())
  return '/notes/' + b.id + '?' + p
}

export function BookCard({
  b,
  query = '',
  subject,
  hits,
  preferFull,
}: {
  b: Book
  query?: string
  subject?: string
  hits?: PageHit[]
  preferFull?: boolean
}) {
  const { t } = useApp()
  const q = fold(query.trim())
  const quick =
    q &&
    [b.idea, b.ideaSi, ...b.sections.flatMap((s) => linesOf(s, 'both'))].find((line) =>
      includes(line, q),
    )
  const result = quick || hits?.[0].line
  const showFull = !quick && (!!preferFull || !!hits)
  const quickUrl = '/notes/' + b.id + (quick ? '?q=' + encodeURIComponent(query.trim()) : '')
  const fullUrl = pageUrl(b, hits?.[0].page, hits ? query : '')
  const url = showFull ? fullUrl : quickUrl
  const start = result ? Math.max(0, fold(result).indexOf(q) - 38) : 0
  return (
    <div className="book-entry">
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
            {showFull
              ? hits
                ? t('Matching pages') + ' · ' + hits.length
                : b.pages + ' ' + t('pages')
              : b.sections.length + ' ' + t('topics')}
          </small>
          <span className="link">
            {t(showFull ? 'Full text' : 'Quick revision')} <ArrowRight size={15} />
          </span>
        </div>
      </Link>
      <Link className="book-alternate" to={showFull ? quickUrl : fullUrl}>
        <BookOpen size={15} />
        {showFull
          ? t('Quick revision') + ' · ' + b.sections.length + ' ' + t('topics')
          : hits
            ? t('Full text') + ' · ' + t('Matching pages') + ' · ' + hits.length
            : t('Full text') + ' · ' + b.pages + ' ' + t('pages')}
      </Link>
    </div>
  )
}
export function NotesLibrary({ only }: { only?: Subject }) {
  const { subjects, t, lang } = useApp()
  const [params] = useSearchParams()
  const [query, search] = useState(params.get('q') || ''),
    [subject, choose] = useState(only?.id || params.get('subject') || ''),
    [grade, change] = useState(params.get('grade') || '')
  const index = usePageIndex(query)
  const courses = [...subjects, ...readingSubjects].filter((s) => books.some((b) => b.subject === s.id))
  const rows = books.filter(
    (b) =>
      (!subject || b.subject === subject) &&
      (!grade || !b.grade || b.grade === +grade) &&
      (!!index.hits[b.id] || matchesBook(b, courses.find((c) => c.id === b.subject)?.name || '', query)),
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
          <div className="buttons">
            <Link className="link" to="/chemistry">
              {t('A/L Chemistry')} <ArrowRight size={16} />
            </Link>
            <Link className="link" to="/ol">
              {t('O/L Education')} <ArrowRight size={16} />
            </Link>
          </div>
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
          {rows
            .reduce((n, b) => n + (query.trim() ? index.hits[b.id]?.length || 0 : b.pages), 0)
            .toLocaleString('en')}{' '}
          {t(query.trim() ? 'Matching pages' : 'pages')}
        </small>
        <button className="link" onClick={reset}>
          {t('Reset filters')}
        </button>
      </div>
      <SearchStatus state={index} />
      {rows.length ? (
        <div className="book-grid">
          {rows.map((b) => (
            <BookCard
              key={b.id}
              b={b}
              query={query}
              hits={index.hits[b.id]}
              preferFull
              subject={only ? undefined : courses.find((c) => c.id === b.subject)?.name}
            />
          ))}
        </div>
      ) : index.loading || index.error ? null : (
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
  const full = params.get('view') === 'full'
  return (
    <Reader
      full={full}
      key={b.id + (full ? 'full' : params.toString())}
      b={b}
      initial={params.get('q') || ''}
      start={number}
    />
  )
}

function Reader({
  b,
  initial,
  start,
  full,
}: {
  b: Book
  initial: string
  start: number
  full: boolean
}) {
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
    if (full || !start) return
    const frame = requestAnimationFrame(() => jump(start))
    return () => cancelAnimationFrame(frame)
  }, [start, full])
  function search(value: string) {
    setQuery(value)
    if ((bar.current?.getBoundingClientRect().top ?? 1) <= 1) bar.current?.scrollIntoView()
  }
  function switchLanguage(next: Mode) {
    if (full) {
      changeMode(next)
      return
    }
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
  const languages = (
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
      <nav className="note-views">
        <Link to={pageUrl(b)} aria-current={full ? 'page' : undefined}>
          {t('Full text')} · {b.pages} {t('pages')}
        </Link>
        <Link to={'/notes/' + b.id} aria-current={!full ? 'page' : undefined}>
          {t('Quick revision')} · {b.sections.length} {t('topics')}
        </Link>
      </nav>
      {full ? (
        <PageReader b={b} mode={mode} languages={languages} resetMode={() => changeMode('both')} />
      ) : (
        <>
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
            {languages}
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
        </>
      )}
      <div className="note-source">
        <small>
          {t(full ? 'Full text' : 'Adapted study notes')} · {b.source}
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

function PageReader({
  b,
  mode,
  languages,
  resetMode,
}: {
  b: Book
  mode: Mode
  languages: React.ReactNode
  resetMode: () => void
}) {
  const { t } = useApp()
  const [params, setParams] = useSearchParams()
  const [pages, setPages] = useState<IndexedPage[]>()
  const [error, setError] = useState(false)
  const [attempt, retry] = useState(0)
  const [query, search] = useState(params.get('q') || '')
  const bar = useRef<HTMLDivElement>(null)
  const selected = Number(params.get('page')) || 1
  const q = fold(query.trim())
  useEffect(() => {
    let cancelled = false
    loadBook(b.id)
      .then((data) => {
        if (!cancelled) setPages(data)
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })
    return () => {
      cancelled = true
    }
  }, [b.id, attempt])
  useEffect(() => {
    search(params.get('q') || '')
  }, [params])
  if (error)
    return (
      <p role="alert">
        {t('Some text could not be loaded.')}{' '}
        <button
          className="link"
          onClick={() => {
            setError(false)
            retry((n) => n + 1)
          }}
        >
          {t('Retry')}
        </button>
      </p>
    )
  if (!pages) return <p role="status">{t('Loading text…')}</p>
  const numbers = q ? findPages(pages, q, mode).map((h) => h.page) : pages.map((p) => p.number)
  const position = Math.max(0, numbers.indexOf(selected))
  const page = pages[numbers[position] - 1]
  function go(n: number, term = query) {
    const next = new URLSearchParams({ view: 'full', page: String(n) })
    if (term.trim()) next.set('q', term.trim())
    search(term)
    setParams(next)
    requestAnimationFrame(() => bar.current?.scrollIntoView())
  }
  const nav = (
    <div className="page-turn">
      <button className="link" disabled={position === 0} onClick={() => go(numbers[position - 1])}>
        <ArrowLeft size={16} />
        {t('Previous page')}
      </button>
      <strong>
        {position + 1} / {numbers.length}
      </strong>
      <button
        className="link"
        disabled={position === numbers.length - 1}
        onClick={() => go(numbers[position + 1])}
      >
        {t('Next page')}
        <ArrowRight size={16} />
      </button>
    </div>
  )
  const warning = page?.kind === 'partial'
  const scanned = warning || page?.kind === 'scan'
  const automatic = !['maths-formulas'].includes(b.id) && b.source !== 'science-workbook-10.pdf'
  return (
    <>
      <div className="reading-bar" ref={bar} role="region" aria-label={t('Reading controls')}>
        <Query
          value={query}
          set={(value) => {
            search(value)
            if ((bar.current?.getBoundingClientRect().top ?? 1) <= 1) bar.current?.scrollIntoView()
          }}
        />
        <Choice
          label={t('Jump to page')}
          value={String(page?.number || '')}
          set={(v) => go(+v)}
          options={numbers.map((n) => [String(n), t('Page') + ' ' + n + ' / ' + b.pages])}
        />
        {languages}
      </div>
      {q && (
        <div className="between note-hits">
          <small role="status">
            {t('Matching pages')} · {numbers.length} / {b.pages}
          </small>
          <button className="link" onClick={() => go(page?.number || selected, '')}>
            {t('Show all pages')}
          </button>
        </div>
      )}
      {!page ? (
        <Empty
          reset={() => {
            resetMode()
            go(1, '')
          }}
        />
      ) : (
        <>
          {nav}
          <article className="note-topic source-page" data-page={page.number}>
            <h2 aria-live="polite">
              {t('Page')} {page.number}
            </h2>
            {page.kind === 'blank' ? (
              <div className="note-pair">
                {mode !== 'si' && <p lang="en">Blank divider in the original book.</p>}
                {mode !== 'en' && <p lang="si">මුල් පොතේ හිස් පිටුවකි.</p>}
              </div>
            ) : (
              automatic && (
                <aside className={'text-advice' + (scanned ? ' scan-advice' : '')}>
                  {mode !== 'si' && (
                    <p lang="en">
                      {warning
                        ? 'Some text on this page could not be recovered. '
                        : scanned
                          ? 'This page was read from a scan. '
                          : ''}
                      Automatic transcription and translation can miss details or change meanings. Check
                      terms, numbers and quotations with a teacher.
                    </p>
                  )}
                  {mode !== 'en' && (
                    <p lang="si">
                      {warning
                        ? 'මෙම පිටුවේ සමහර වචන හඳුනාගත නොහැකි විය. '
                        : scanned
                          ? 'මෙම පිටුව ස්කෑන් පිටපතකින් ලබාගෙන ඇත. '
                          : ''}
                      ස්වයංක්‍රීයව හඳුනාගත් පාඨයේ හා පරිවර්තනයේ අඩුපාඩු තිබිය හැක. පද, සංඛ්‍යා හා උපුටා දැක්වීම් ගුරුවරයෙකු
                      සමඟ තහවුරු කරගන්න.
                    </p>
                  )}
                </aside>
              )
            )}
            {page.pairs.map(([en, si], i) => (
              <div key={i} className="note-pair">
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
            ))}
          </article>
          {nav}
        </>
      )}
    </>
  )
}
