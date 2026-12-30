import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, FlaskConical } from 'lucide-react'
import { useApp } from '../store'
import { Page, Empty, Choice, Query } from '../ui'
import { chemistry } from './content'
import { chemistryPath, findChemistry, type ChemistryUnit } from './model'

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

function Columns({ mode, title, body }: { mode: string; title?: string[]; body: string[] }) {
  return (
    <div className={'unit-text ' + mode}>
      {languages.map(
        (lang, i) =>
          (mode === 'both' || mode === lang) && (
            <div key={lang} lang={lang}>
              {title && <h3>{title[i]}</h3>}
              <p>{body[i]}</p>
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
}: {
  number?: string
  startQuery: string
  startGrade: string
  startMode: string
}) {
  const { t, lang } = useApp()
  const [query, search] = useState(startQuery)
  const [grade, change] = useState(startGrade)
  const [mode, select] = useState(startMode)
  const si = mode === 'si' || (mode === 'both' && lang === 'si')
  const unit = chemistry.find((u) => String(u.number) === number)
  const results = findChemistry(query, unit ? '' : grade)
  const active = results.find((r) => r.unit === unit)
  const filtered = !!query.trim()
  const indexLink = chemistryPath(undefined, startQuery, grade, mode)
  const back = (
    <Link className="link" to={indexLink}>
      <ArrowLeft size={18} />
      {startQuery ? (si ? 'සෙවුම් ප්‍රතිඵල' : 'Search results') : si ? 'සියලු ඒකක' : 'All units'}
    </Link>
  )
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
      <div className="filters items-center">
        <Query value={query} set={search} />
        {!unit && (
          <Choice
            label="Grade"
            all="All grades"
            options={grades.map((g) => [g, t('Grade') + ' ' + g])}
            value={grade}
            set={change}
          />
        )}
        {unit && filtered && (
          <button type="button" className="link" onClick={() => search('')}>
            {si ? 'සම්පූර්ණ ඒකකය' : 'Show full unit'}
          </button>
        )}
        <Language mode={mode} select={select} />
      </div>
      {!unit ? (
        <>
          {!results.length && (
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
            <Empty reset={() => search('')} />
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
                  <Columns mode={mode} title={topic.title} body={topic.text} />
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
