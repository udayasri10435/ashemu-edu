import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react'
import { useApp } from '../store'
import { Choice, Empty, Page, Query } from '../ui'
import { Columns, Highlight, Language } from '../StudyText'
import { findPhysics, physics, physicsPath } from './model'

export default function Physics() {
  const { t, lang } = useApp()
  const { id = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const grade = ['12', '13'].includes(params.get('grade') || '') ? params.get('grade')! : ''
  const mode = ['si', 'en'].includes(params.get('lang') || '') ? params.get('lang')! : 'both'
  const si = mode === 'si' || (mode === 'both' && lang === 'si')
  const label = si ? 1 : 0
  const active = physics.find((b) => b.id === id)
  const matches = findPhysics(query, id ? '' : grade, id)
  const sections = matches[0]?.sections || []
  const count = matches.reduce((n, m) => n + m.sections.length, 0)
  const pageCount = matches.reduce(
    (total, match) => match.sections.reduce((sum, s) => sum + s.details.length, total),
    0,
  )
  const selectedPage = /^#\d+$/.test(query.trim()) ? sections[0]?.details[0]?.page : undefined
  const index = physicsPath('', query, grade, mode)
  const range = (s: (typeof sections)[number]) =>
    (si ? 'පිටු ' : 'pp. ') + (s.start === s.end ? s.start : s.start + '–' + s.end)
  function set(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }
  function reset() {
    const next = new URLSearchParams(params)
    next.delete('q')
    next.delete('grade')
    setParams(next, { replace: true })
  }
  return (
    <Page
      title={active?.title[label] ?? t('A/L Physics')}
      action={
        <Link className="link" to={id ? index : '/subject/physics'}>
          <ArrowLeft size={16} />
          {id ? (si ? 'සියලු පොත්' : 'All books') : t('A/L Physics')}
        </Link>
      }
      lead={
        si
          ? 'අත්අකුරු පොත්වල එක් එක් පිටුවට කෙටි සටහන් හා උදාහරණ. සිංහලෙන්, ඉංග්‍රීසියෙන් හෝ සූත්‍රයකින් සොයන්න. මුල් පිටු අංකයට යාමට #12 ලෙස ලියන්න.'
          : 'Short notes and examples for each handwritten page. Search in English or Sinhala, enter a formula, or type a page number such as #12.'
      }
    >
      <div className="filters">
        <Query value={query} set={(v) => set('q', v)} />
        {!id && (
          <Choice
            label="Grade"
            all="All grades"
            value={grade}
            set={(v) => set('grade', v)}
            options={['12', '13'].map((g) => [g, t('Grade') + ' ' + g])}
          />
        )}
        {query && (
          <button className="link" onClick={() => set('q', '')}>
            {si ? 'සෙවුම මකන්න' : 'Clear search'}
          </button>
        )}
        <Language mode={mode} select={(v) => set('lang', v)} />
      </div>
      <div className="between mb-5">
        <small aria-live="polite">
          {id ? '' : (si ? 'පොත් ' + matches.length : matches.length + ' books') + ' · '}
          {si ? 'මාතෘකා ' + count : count + (count === 1 ? ' topic' : ' topics')}
          {' · '}
          {si ? 'පිටු ' + pageCount : pageCount + (pageCount === 1 ? ' page' : ' pages')}
        </small>
        {active && (
          <small>
            {t('Grade')} {active.grade} · {si ? 'මුල් පිටු ' + active.pages : active.pages + ' source pages'}
          </small>
        )}
      </div>
      {!count ? (
        <Empty reset={id && !active ? undefined : reset} />
      ) : !active ? (
        <div className="chem-grid">
          {matches.map(({ book, sections: found }) => (
            <Link
              key={book.id}
              className="chem-link book-link interactive"
              to={physicsPath(book.id, query, grade, mode)}
            >
              <span className="unit-number">{String(book.number).padStart(2, '0')}</span>
              <div>
                {book.title.map(
                  (title, i) =>
                    (mode === 'both' || label === i) && (
                      <h3 lang={i ? 'si' : 'en'} key={i}>
                        <Highlight text={title} query={query} />
                      </h3>
                    ),
                )}
                <small>
                  {t('Grade')} {book.grade} ·{' '}
                  {si
                    ? 'මාතෘකා ' + found.length
                    : found.length + (found.length === 1 ? ' topic' : ' topics')}
                </small>
                <small>
                  {found
                    .slice(0, 2)
                    .map((s) => s.title[label])
                    .join(' · ')}
                  {found.length > 2 ? ' …' : ''}
                </small>
              </div>
              <ChevronRight size={18} />
            </Link>
          ))}
        </div>
      ) : (
        <article className="chem-read stack">
          {selectedPage !== undefined && (
            <nav className="between" aria-label={si ? 'පිටු' : 'Pages'}>
              {selectedPage > 1 && (
                <Link className="link" to={physicsPath(id, '#' + (selectedPage - 1), grade, mode)}>
                  <ArrowLeft size={16} /> {si ? 'පිටුව' : 'Page'} {selectedPage - 1}
                </Link>
              )}
              {selectedPage < active.pages && (
                <Link
                  className="link ml-auto"
                  to={physicsPath(id, '#' + (selectedPage + 1), grade, mode)}
                >
                  {si ? 'පිටුව' : 'Page'} {selectedPage + 1} <ArrowRight size={16} />
                </Link>
              )}
            </nav>
          )}
          <select
            aria-label={si ? 'මාතෘකාව තෝරන්න' : 'Jump to topic'}
            value=""
            onChange={(e) => {
              const el = document.getElementById('physics-' + e.target.value)
              el?.focus({ preventScroll: true })
              el?.scrollIntoView({ block: 'start' })
            }}
          >
            <option value="" disabled>
              {si ? 'මාතෘකාව තෝරන්න' : 'Jump to topic'}
            </option>
            {sections.map((s) => (
              <option key={s.end} value={s.end}>
                {range(s)} · {s.title[label]}
              </option>
            ))}
          </select>
          {sections.map((s) => (
            <section key={s.end} id={'physics-' + s.end} tabIndex={-1} className="panel">
              <h2 className="chem-code">{range(s)}</h2>
              <Columns title={s.title} body={s.text} query={query} mode={mode} />
              <div className="chem-example">
                {s.examples.split(' • ').map((line, i) => (
                  <span key={i}>
                    <Highlight text={line} query={query} />
                  </span>
                ))}
              </div>
              {s.details.map((d) => (
                <div
                  key={d.page}
                  data-page={d.page}
                  className="mt-5 border-t border-slate-200 pt-4 wrap-anywhere"
                >
                  <Link className="link mb-3" to={physicsPath(active.id, '#' + d.page, grade, mode)}>
                    {si ? 'පිටුව ' : 'Page '}
                    {d.page}
                  </Link>
                  <Columns body={d.text} mode={mode} query={query} />
                  {d.equations && (
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-medium">
                      {d.equations.split(' • ').map((line) => (
                        <span key={line}>
                          <Highlight text={line} query={query} />
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </section>
          ))}
          <nav className="between lesson-nav">
            <button className="link" onClick={() => window.scrollTo(0, 0)}>
              {si ? 'ඉහළට' : 'Back to top'}
            </button>
            <Link className="link" to={index}>
              {si ? 'සියලු පොත්' : 'All books'} <ArrowRight size={17} />
            </Link>
          </nav>
        </article>
      )}
      <p className="note mt-8">
        {si
          ? 'මූලාශ්‍රය · MathsApi.com හරහා බෙදාහැරුණු භෞතික විද්‍යා අත්අකුරු පොත්. ඇතැම් ගණනය කිරීම් හා රූප සාරාංශ කර ඇත.'
          : 'Source · Physics notebooks distributed via MathsApi.com. Page ranges refer to the original scans. Some calculations and diagrams have been condensed.'}
      </p>
    </Page>
  )
}
