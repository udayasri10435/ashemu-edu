import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, FlaskConical, BookOpen } from 'lucide-react'
import { useApp } from '../store'
import { Page, Empty, Choice, Query } from '../ui'
import { chemistry } from './content'
import { chemistryPath, findChemistry, findBooks, normalize, type ChemistryUnit } from './model'

const languages = ['en', 'si']
const grades = ['12', '13']

function Language({ mode, select }: { mode: string; select: (s: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1" role="group" aria-label="Reading language">
      {['both', ...languages].map((v, i) => (
        <button
          key={v}
          type="button"
          className="chip"
          aria-pressed={mode === v}
          onClick={() => select(v)}
        >
          {['Both', 'English', 'සිංහල'][i]}
        </button>
      ))}
    </div>
  )
}

// Preserve the displayed subscripts and joiners when the search uses plain keyboard text.
function Highlight({ text, query }: { text: string; query: string }) {
  const term = normalize(query)
  if (!term || !normalize(text).includes(term)) return text
  const offsets: number[] = []
  let folded = ''
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    const value = /\s/.test(ch) ? (folded.endsWith(' ') ? '' : ' ') : normalize(ch)
    for (let j = 0; j < value.length; j++) offsets.push(i)
    folded += value
  }
  offsets.push(text.length)
  const parts = []
  let cursor = 0
  for (let pos = folded.indexOf(term); pos !== -1; pos = folded.indexOf(term, cursor)) {
    parts.push(text.slice(offsets[cursor], offsets[pos]))
    cursor = pos + term.length
    parts.push(<mark key={pos}>{text.slice(offsets[pos], offsets[cursor])}</mark>)
  }
  return (
    <>
      {parts}
      {text.slice(offsets[cursor])}
    </>
  )
}

function Columns({
  mode,
  title,
  body,
  query = '',
}: {
  mode: string
  title?: string[]
  body: string[]
  query?: string
}) {
  return (
    <div className={'unit-text ' + mode}>
      {languages.map(
        (lang, i) =>
          (mode === 'both' || mode === lang) && (
            <div key={lang} lang={lang}>
              {title && <h3>{title[i]}</h3>}
              <p>
                <Highlight text={body[i]} query={query} />
              </p>
            </div>
          ),
      )}
    </div>
  )
}

export function Chemistry() {
  const { unit } = useParams()
  const [params] = useSearchParams()
  const initialGrade = params.get('grade') || ''
  const initialMode = params.get('lang') || ''
  return (
    <Reader
      key={String(unit) + params.toString()}
      number={unit}
      bookId={unit === 'books' ? Number(params.get('book')) || 0 : 0}
      related={
        unit === 'books'
          ? chemistry.find((u) => u.number === Number(params.get('unit')))?.number
          : undefined
      }
      startQuery={params.get('q') || ''}
      startGrade={grades.includes(initialGrade) ? initialGrade : ''}
      startMode={languages.includes(initialMode) ? initialMode : 'both'}
    />
  )
}

function Reader({
  number,
  startQuery,
  startGrade,
  startMode,
  bookId,
  related,
}: {
  number?: string
  startQuery: string
  startGrade: string
  startMode: string
  bookId: number
  related?: number
}) {
  const { t, lang } = useApp()
  const [query, search] = useState(startQuery)
  const [grade, change] = useState(startGrade)
  const [mode, select] = useState(startMode)
  const si = mode === 'si' || (mode === 'both' && lang === 'si')
  const unit = chemistry.find((u) => String(u.number) === number)
  const results = number === 'books' ? [] : findChemistry(query, unit ? '' : grade)
  const active = results.find((r) => r.unit === unit)
  const filtered = !!query.trim()
  const indexLink = chemistryPath(undefined, startQuery, grade, mode)
  const back = (
    <Link className="link" to={indexLink}>
      <ArrowLeft size={18} />
      {startQuery ? (si ? 'සෙවුම් ප්‍රතිඵල' : 'Search results') : si ? 'සියලු ඒකක' : 'All units'}
    </Link>
  )
  const reading = number === 'books'
  const scope = unit?.number ?? related
  const matches = findBooks(query, scope || bookId ? '' : grade, scope)
  const count = matches.reduce((n, entry) => n + entry.pages.length, 0)
  const bookIndex = chemistryPath('books', query, grade, mode)
  const bookLink = (id?: number) => chemistryPath('books', query, grade, mode, id, scope)
  const filters = (
    <div className="filters items-center">
      <Query value={query} set={search} />
      {!scope && !bookId && (
        <Choice
          label="Grade"
          all="All grades"
          options={grades.map((g) => [g, t('Grade') + ' ' + g])}
          value={grade}
          set={change}
        />
      )}
      {(unit || bookId > 0) && filtered && (
        <button type="button" className="link" onClick={() => search('')}>
          {unit ? (si ? 'සම්පූර්ණ ඒකකය' : 'Show full unit') : si ? 'සියලු පිටු' : 'Show all pages'}
        </button>
      )}
      <Language mode={mode} select={select} />
    </div>
  )
  const pageLabel = si ? 'පිටුව' : 'Page'
  const totals = (n: number) => (si ? 'පිටු ' + n : n + (n === 1 ? ' page' : ' pages'))
  const summary =
    (si ? 'පොත් ' + matches.length : matches.length + (matches.length === 1 ? ' book' : ' books')) +
    ' · ' +
    totals(count)
  const heading = si ? 'රසායන විද්‍යා කෙටි සටහන්' : 'Chemistry study books'
  if (reading) {
    const entry = matches.find((r) => r.book.id === bookId)
    const selected = findBooks().find((r) => r.book.id === bookId)?.book
    const label = si ? 1 : 0
    return (
      <Page
        title={selected?.title[label] ?? heading}
        lead={
          selected
            ? [
                t('Grade') + ' ' + selected.grade,
                mode === 'both' ? selected.title[1 - label] : '',
                totals(entry?.pages.length ?? 0),
              ]
                .filter(Boolean)
                .join(' · ')
            : summary
        }
        action={
          bookId || related ? (
            <Link className="link" to={bookIndex}>
              <ArrowLeft size={18} />
              {si ? 'සියලු පොත්' : 'All books'}
            </Link>
          ) : (
            back
          )
        }
      >
        {filters}
        {bookId ? (
          entry ? (
            <article className="chem-read stack">
              <select
                className="w-full min-w-0"
                aria-label={si ? 'පිටුවට යන්න' : 'Jump to page'}
                value=""
                onChange={(e) => {
                  const el = document.getElementById('chem-page-' + e.target.value)
                  el?.focus({ preventScroll: true })
                  el?.scrollIntoView({ block: 'start' })
                }}
              >
                <option value="" disabled>
                  {si ? 'පිටුවට යන්න' : 'Jump to page'}
                </option>
                {entry.pages.map((p) => (
                  <option key={p.number} value={p.number}>
                    {pageLabel} {p.number} · {p.body[label].slice(0, 65)}
                  </option>
                ))}
              </select>
              {entry.pages.map(({ body, number: n }) => (
                <section key={n} id={'chem-page-' + n} className="panel" tabIndex={-1}>
                  <h2 className="chem-code">
                    {pageLabel} {n} / {entry.book.pages.length}
                  </h2>
                  <Columns mode={mode} body={body} query={query} />
                  {body[2] && (
                    <div className="chem-example">
                      {body[2].split(' • ').map((v, i) => (
                        <span key={i}>
                          <Highlight text={v.trim()} query={query} />
                        </span>
                      ))}
                    </div>
                  )}
                </section>
              ))}
              <nav className="between lesson-nav">
                <button className="link" onClick={() => window.scrollTo(0, 0)}>
                  {si ? 'ඉහළට' : 'Back to top'}
                </button>
                <Link className="link" to={bookIndex}>
                  {si ? 'සියලු පොත්' : 'All books'}
                  <ArrowRight size={17} />
                </Link>
              </nav>
            </article>
          ) : (
            <Empty reset={() => search('')} />
          )
        ) : count ? (
          <div className="chem-grid">
            {matches.map(({ book, pages }) => (
              <Link className="chem-link book-link interactive" key={book.id} to={bookLink(book.id)}>
                <span className="unit-number">{String(book.id).padStart(2, '0')}</span>
                <div>
                  {book.title.map(
                    (v, i) =>
                      (mode === 'both' || languages[i] === mode) && (
                        <h3 key={i} lang={languages[i]}>
                          {v}
                        </h3>
                      ),
                  )}
                  <small>
                    {t('Grade')} {book.grade} · {totals(pages.length)}
                    {filtered &&
                      ' · ' +
                        pages
                          .slice(0, 4)
                          .map((p) => p.number)
                          .join(', ') +
                        (pages.length > 4 ? '…' : '')}
                  </small>
                </div>
                <ChevronRight size={18} />
              </Link>
            ))}
          </div>
        ) : (
          <Empty
            reset={() => {
              search('')
              change('')
            }}
          />
        )}
        <p className="note mt-7">
          {si
            ? 'මුල් පොත්වල පිටු අංක අනුව සකස් කළ ද්විභාෂා සටහන්. රූප වචනවලින් විස්තර කර ඇති අතර ඇතැම් අත්අකුරු ගණනය කිරීම් සාරාංශ කර ඇත.'
            : 'Bilingual notes arranged by original page number. Diagrams are described in words and some handwritten calculations are condensed.'}
        </p>
      </Page>
    )
  }
  if (number && !unit)
    return (
      <Page title={t('A/L Chemistry')} action={back}>
        <Empty />
      </Page>
    )

  const title = (u: ChemistryUnit) => u.number + ' · ' + u.title[si ? 1 : 0]
  const siblings = chemistry.filter((u) => !grade || u.grade === +grade)
  const position = unit ? siblings.indexOf(unit) : -1
  const prev = siblings[position - 1],
    next = siblings[position + 1]
  return (
    <Page
      title={unit ? title(unit) : t('A/L Chemistry')}
      lead={
        unit ? (
          <>
            {t('A/L Chemistry')} · {t('Grade')} {unit.grade}
            {mode === 'both' && (
              <>
                {' '}
                · <span lang={si ? 'en' : 'si'}>{unit.title[si ? 0 : 1]}</span>
              </>
            )}
          </>
        ) : si ? (
          '12 හා 13 ශ්‍රේණි සඳහා ඒකක 14ක්. මාතෘකාව, සූත්‍රය හෝ නිපුණතා අංකය අනුව සොයන්න.'
        ) : (
          'Grades 12–13 · 14 units · 70 competencies. Search by topic, formula or competency number.'
        )
      }
      action={
        unit ? (
          back
        ) : (
          <Link className="link" to="/subject/chem">
            <FlaskConical size={18} />
            {si ? 'අභ්‍යාස' : 'Practice lessons'}
          </Link>
        )
      }
    >
      {filters}
      {count > 0 && (
        <Link
          className="panel interactive between flex-wrap mb-7"
          to={bookLink(unit && matches.length === 1 ? matches[0].book.id : undefined)}
        >
          <span className="link">
            <BookOpen size={20} />
            {heading}
          </span>
          <span className="link">
            {summary} <ChevronRight size={18} />
          </span>
        </Link>
      )}{' '}
      {!unit ? (
        <>
          {!results.length && !count && (
            <Empty
              reset={() => {
                search('')
                change('')
              }}
            />
          )}
          {grades.map((g) => {
            const rows = results.filter((r) => r.unit.grade === Number(g))
            return (
              rows.length > 0 && (
                <section className="mb-7" key={g}>
                  <div className="between mb-3">
                    <h2>
                      {t('Grade')} {g}
                    </h2>
                    <small aria-live="polite">
                      {si ? 'ඒකක' : 'Units'} · {rows.length}
                    </small>
                  </div>
                  <div className="chem-grid">
                    {rows.map(({ unit: u, topics, review }) => (
                      <Link
                        key={u.number}
                        className="chem-link interactive"
                        to={chemistryPath(u.number, query, grade, mode)}
                      >
                        <span className="unit-number">{String(u.number).padStart(2, '0')}</span>
                        <div>
                          {u.title.map(
                            (v, i) =>
                              (mode === 'both' || languages[i] === mode) && (
                                <h3 key={i} lang={languages[i]}>
                                  {v}
                                </h3>
                              ),
                          )}
                          <small>
                            {filtered
                              ? [
                                  ...topics
                                    .slice(0, 2)
                                    .map((topic) => topic.code + ' ' + topic.title[si ? 1 : 0]),
                                  ...(topics.length > 2 ? ['+' + (topics.length - 2)] : []),
                                  ...(review ? [si ? 'අභ්‍යාසය' : 'Review'] : []),
                                ].join(' · ')
                              : u.topics.length + (si ? ' මාතෘකා' : ' topics')}
                          </small>
                        </div>
                        <ChevronRight size={18} />
                      </Link>
                    ))}
                  </div>
                </section>
              )
            )
          })}
          <p className="note">
            {si
              ? 'ජාතික අධ්‍යාපන ආයතනයේ 2017 උසස් පෙළ රසායන විද්‍යා විෂය නිර්දේශයේ වාර සැලැස්ම අනුව සකස් කළ ASHEMU පුනරීක්ෂණ සටහන්.'
              : 'ASHEMU revision notes organised by the term plan in the NIE 2017 A/L Chemistry syllabus.'}
          </p>
        </>
      ) : (
        <>
          {!active ? (
            !count && <Empty reset={() => search('')} />
          ) : (
            <article className="chem-read stack">
              {active.topics.length > 3 && (
                <select
                  className="w-full min-w-0"
                  aria-label={si ? 'මාතෘකාවට යන්න' : 'Jump to topic'}
                  value=""
                  onChange={(e) => {
                    const topic = document.getElementById('chem-topic-' + e.target.value)
                    topic?.focus({ preventScroll: true })
                    topic?.scrollIntoView({ block: 'start' })
                  }}
                >
                  <option value="" disabled>
                    {si ? 'මාතෘකාවට යන්න' : 'Jump to topic'}
                  </option>
                  {active.topics.map((topic, i) => (
                    <option key={topic.title[0]} value={i}>
                      {topic.code} · {topic.title[si ? 1 : 0]}
                    </option>
                  ))}
                </select>
              )}
              {active.topics.map((topic, i) => (
                <section key={topic.title[0]} className="panel" id={'chem-topic-' + i} tabIndex={-1}>
                  <span className="chem-code">
                    {si ? 'නිපුණතාව' : 'Competency'} {topic.code}
                  </span>
                  <Columns mode={mode} title={topic.title} body={topic.text} query={query} />
                  <div className="chem-example">
                    {topic.example.split('  •  ').map((part) => (
                      <span key={part}>{part}</span>
                    ))}
                  </div>
                </section>
              ))}
              {active.review && (
                <section className="panel">
                  <h2>{si ? 'දැනුම පරීක්ෂා කරමු' : 'Check your understanding'}</h2>
                  <Columns mode={mode} body={unit.question} />
                  <details>
                    <summary>{si ? 'පිළිතුර බලන්න' : 'Show answer'}</summary>
                    <Columns mode={mode} body={unit.answer} />
                  </details>
                </section>
              )}
            </article>
          )}
          <nav className="between lesson-nav mt-7">
            {prev && (
              <Link className="link" to={chemistryPath(prev.number, '', grade, mode)}>
                <ArrowLeft size={17} />
                {title(prev)}
              </Link>
            )}
            {next ? (
              <Link className="link ml-auto" to={chemistryPath(next.number, '', grade, mode)}>
                {title(next)}
                <ArrowRight size={17} />
              </Link>
            ) : (
              back
            )}
          </nav>
        </>
      )}
    </Page>
  )
}
