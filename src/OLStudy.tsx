import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Download, ExternalLink } from 'lucide-react'
import type { Lesson } from './core'
import { useApp } from './store'
import { asset, Choice, Empty, Query, RowLink } from './ui'
import { labels, units, workbook, type Unit } from './ol/index'
import { geometry } from './ol/geometry'
import { CardPractice } from './CardPractice'
const Written = lazy(() => import('./Written'))

export function Contents({
  items,
  grade,
  change,
}: {
  items: Lesson[]
  grade: string
  change: (v: string) => void
}) {
  const { p, t, lang } = useApp()
  const [query, search] = useState('')
  const matches = items.filter(
    (l) =>
      (!grade || l.grade === Number(grade)) &&
      [l.title, units[l.id]?.titleSi, ...(units[l.id]?.pairs.flat() || [])]
        .join(' ')
        .replace(/[\[\]]/g, '')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  return (
    <div className="min-w-0">
      <h2 className="mb-4">{t('Lessons')} · පාඩම්</h2>
      <div className="filters">
        <Query value={query} set={search} />
        <Choice
          label="Grade"
          all="All grades"
          value={grade}
          set={change}
          options={['10', '11'].map((g) => [g, t('Grade') + ' ' + g])}
        />
      </div>
      {!matches.length && (
        <Empty
          reset={() => {
            search('')
            change('')
          }}
        />
      )}
      {[10, 11].map((g) => {
        const rows = matches.filter((l) => l.grade === g)
        const topics = items.filter((l) => l.grade === g && units[l.id])
        if (!rows.length) return null
        return (
          <section className="mb-6" key={g}>
            <div className="between mb-3 flex-wrap">
              <h3>
                {t('Grade')} {g}
              </h3>
              <small>
                {topics.filter((l) => p.done[l.id]).length} / {topics.length} {t('Completed')}
              </small>
            </div>
            {topics.length > 0 && !query.trim() && (
              <div className="buttons mb-3">
                <CardPractice subject={topics[0].subject} grade={g} si={lang === 'si'} />
                <a className="link" download href={asset('study/' + workbook(topics[0].subject, g))}>
                  <Download size={17} />
                  {lang === 'si' ? g + ' ශ්‍රේණිය වැඩපොත PDF' : 'Grade ' + g + ' workbook PDF'}
                </a>
              </div>
            )}
            <div className="unit-list">
              {rows
                .filter((l) => units[l.id])
                .map((l) => (
                  <Link key={l.id} to={'/lesson/' + l.id}>
                    <span className="unit-number">
                      {p.done[l.id] ? (
                        <CheckCircle2 size={20} />
                      ) : (
                        String(units[l.id].number).padStart(2, '0')
                      )}
                    </span>
                    <div>
                      <h3>{l.title}</h3>
                      <span lang="si">{units[l.id].titleSi}</span>
                    </div>
                    <ChevronRight size={17} />
                  </Link>
                ))}
            </div>
            {rows
              .filter((l) => !units[l.id])
              .map((l) => (
                <div key={l.id} className="mt-3">
                  <RowLink
                    title={l.title}
                    sub={'Extra practice · ' + t('Grade') + ' ' + g}
                    icon={p.done[l.id] ? <CheckCircle2 /> : undefined}
                    to={'/lesson/' + l.id}
                  />
                </div>
              ))}
          </section>
        )
      })}
    </div>
  )
}

export function Geometry() {
  return (
    <div className="panel">
      <h3>Geometry · ජ්‍යාමිතිය</h3>
      <p className="note my-3">42 results for proofs · සාධන සඳහා ප්‍රමේය 42 ක්</p>
      {geometry.map(({ title, start, rules }) => (
        <details key={title}>
          <summary>{title}</summary>
          <ol className="list-decimal pl-6" start={start}>
            {rules.map(([en, si]) => (
              <li className="mt-4" key={en}>
                {en}
                <p lang="si">{si}</p>
              </li>
            ))}
          </ol>
        </details>
      ))}
    </div>
  )
}

function Highlight({ text }: { text: string }) {
  const [before, word, after] = text.split(/[\[\]]/)
  return (
    <p>
      {before}
      <mark>{word}</mark>
      {after}
    </p>
  )
}

export function Reading({ unit, lesson }: { unit: Unit; lesson: Lesson }) {
  const { lang } = useApp()
  const [mode, set] = useState(lang === 'si' ? 'si' : 'both')
  const languages = ['en', 'si']
  return (
    <>
      <div className="between">
        <h2 lang="si">{unit.titleSi}</h2>
        <div className="flex flex-wrap gap-1" role="group" aria-label="Reading language">
          {['both', ...languages].map((v, i) => (
            <button
              type="button"
              key={v}
              className="chip"
              aria-pressed={mode === v}
              onClick={() => set(v)}
            >
              {['Both', 'English', 'සිංහල'][i]}
            </button>
          ))}
        </div>
      </div>
      {unit.pairs.map((pair, i) => (
        <section key={i} className={'unit-text ' + mode}>
          {pair.map((text, j) =>
            mode === 'both' || mode === languages[j] ? (
              <div key={j} lang={languages[j]}>
                <h3>{labels[i][j]}</h3>
                <Highlight text={text} />
              </div>
            ) : null,
          )}
        </section>
      ))}
      <Suspense fallback={null}>
        <Written key={lesson.id} id={lesson.id} mode={mode} />
      </Suspense>
      <div className="buttons">
        <CardPractice lessonId={lesson.id} si={mode === 'si'} />
        <Link className="link" to={'/tutor?lesson=' + lesson.id + (mode === 'si' ? '&lang=si' : '')}>
          Study with Tutor · වැඩිදුර අධ්‍යයනය
        </Link>
        <span className="note">e-thaksalawa</span>
        {[unit.enUrl, unit.siUrl].map((url, i) => (
          <a className="link" key={url} href={url} target="_blank" rel="noreferrer">
            {i ? 'සිංහල' : 'English'} <ExternalLink size={15} />
          </a>
        ))}
      </div>
    </>
  )
}

export function LessonNav({ lesson }: { lesson: Lesson }) {
  const { lessons } = useApp()
  const group = lessons.filter(
    (l) => l.grade === lesson.grade && l.subject === lesson.subject && units[l.id],
  )
  const index = group.findIndex((l) => l.id === lesson.id)
  const previous = group[index - 1],
    next = group[index + 1]
  return (
    <nav className="between lesson-nav" aria-label="More lessons">
      {previous && (
        <Link className="link" to={'/lesson/' + previous.id}>
          <ArrowLeft size={16} />
          {previous.title}
        </Link>
      )}
      {next && (
        <Link className="link ml-auto" to={'/lesson/' + next.id}>
          {next.title}
          <ArrowRight size={16} />
        </Link>
      )}
    </nav>
  )
}
