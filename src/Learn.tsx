import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { agriculture, findPapers, questionnaires } from './questionnaires/model'
import { PaperLinks } from './questionnaires/PaperLinks'
import { physicsPath, findPhysics } from './physics/model'
import { chemistryPath, findChemistry, matchesChemistry, findBooks } from './chemistry/model'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, BookOpen, CheckCircle2, Download, ExternalLink, FileText, Eye } from 'lucide-react'
import { useApp } from './store'
import { Shortcuts } from './Home'
import { Page, SubjectCard, Choice, RowLink, Query, Empty, Modal, SubjectChoice, asset } from './ui'
import { bySubject, type Paper } from './core'
import { api } from './api'
import { units, subjectSi } from './ol/index'
import { Contents, Geometry, Reading, LessonNav } from './OLStudy'
import { books, booksFor, bookText, matchesBook, readingSubjects } from './ol/notes'
import { usePageIndex } from './ol/pageSearch'
import { BookCard, NotesLibrary, NotesLink, SearchStatus } from './Notes'
export function Catalogue({ mode }: { mode: string }) {
  const { t, subjects: courses, lessons } = useApp()
  const subjects = [...courses, agriculture, ...readingSubjects]
  const [level, setLevel] = useState(mode === 'ol' ? 'O/L' : mode === 'al' ? 'A/L' : ''),
    [stream, setStream] = useState(''),
    [grade, setGrade] = useState(''),
    [query, search] = useState('')
  const list = subjects.filter(
    (s) =>
      (!level || s.level === level) &&
      (!stream || s.stream === stream) &&
      (!grade ||
        (s.id === 'agri' && +grade >= 12) ||
        (s.id === 'chem' && findBooks('', grade).length > 0) ||
        (s.id === 'physics' && findPhysics('', grade).length > 0) ||
        bySubject(lessons, s.id).some((l) => l.grade === +grade) ||
        booksFor(s.id, grade).length > 0) &&
      ((s.id === 'chem' && matchesChemistry(query, grade)) ||
        (s.id === 'physics' && findPhysics(query, grade).length > 0) ||
        [
          s.name,
          s.id === 'agri' ? 'Agriculture කෘෂි විද්‍යාව' : '',
          subjectSi[s.id],
          s.level,
          s.stream,
          ...booksFor(s.id, grade).map(bookText),
          ...bySubject(lessons, s.id)
            .filter((l) => !grade || l.grade === +grade)
            .flatMap((x) => [x.title, units[x.id]?.titleSi]),
        ]
          .join(' ')
          .toLowerCase()
          .includes(query.trim().toLowerCase())),
  )
  const title =
    mode === 'levels' ? 'Choose your level' : mode === 'learn' ? 'All subjects' : level + ' Education'
  if (mode === 'levels')
    return (
      <Page
        title={t(title)}
        action={<NotesLink />}
        lead={t('Select your examination to browse subjects, lessons and practice papers.')}
      >
        <Shortcuts levels />
        <div className="twocol mt-7">
          {['O/L', 'A/L'].map((l) => (
            <div key={l} className="panel">
              <h2>{l === 'O/L' ? 'Ordinary Level' : 'Advanced Level'}</h2>
              <div className="mt-5 flex flex-wrap gap-3">
                {subjects
                  .filter((x) => x.level === l)
                  .map((x) => (
                    <Link className="chip" key={x.id} to={'/subject/' + x.id}>
                      {x.name}
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </Page>
    )
  return (
    <Page
      title={t(title)}
      action={
        level !== 'A/L' && (!grade || +grade < 12) ? (
          <NotesLink grade={grade} />
        ) : (
          <div className="flex flex-wrap gap-4">
            <Link
              className="link"
              to={physicsPath('', findPhysics(query, grade).length ? query : '', grade)}
            >
              {t('A/L Physics')} <ArrowRight size={16} />
            </Link>
            <Link className="link" to={chemistryPath(undefined, '', grade)}>
              {t('A/L Chemistry')} <ArrowRight size={16} />
            </Link>
          </div>
        )
      }
      lead={t(
        level === 'A/L'
          ? 'Choose your stream and subject.'
          : level === 'O/L'
            ? 'Choose a grade or search for a topic.'
            : 'Find a subject or search by topic.',
      )}
    >
      <div className="filters">
        <Query value={query} set={search} />
        {mode === 'learn' && (
          <Choice
            label="Level"
            all="O/L & A/L"
            options={['O/L', 'A/L']}
            value={level}
            set={(x) => {
              setLevel(x)
              setGrade('')
              setStream('')
            }}
          />
        )}
        <Choice
          label="Grade"
          all="All grades"
          value={grade}
          set={(x) => {
            setGrade(x)
            if (x && +x < 12) setStream('')
          }}
          options={['10', '11', '12', '13']
            .filter((n) => !level || +n < 12 === (level === 'O/L'))
            .map((n) => [n, t('Grade') + ' ' + n])}
        />
        {level !== 'O/L' && (
          <Choice
            label="Stream"
            value={stream}
            set={(x) => {
              setStream(x)
              if (x && +grade < 12) setGrade('')
            }}
            all="All streams"
            options={[...new Set(subjects.map((s) => s.stream).filter(Boolean))]}
          />
        )}
      </div>
      {list.length ? (
        <div className="cards">
          {list.map((s) => (
            <SubjectCard key={s.id} s={s} grade={grade} query={query} />
          ))}
        </div>
      ) : (
        <Empty
          reset={() => {
            setStream('')
            setGrade('')
            search('')
          }}
        />
      )}
      <p className="note mt-8">
        Independent revision selections. Grade filters organise study activities. Check your current{' '}
        <a className="link" target="_blank" rel="noreferrer" href="https://www.nie.lk/selesyll">
          NIE syllabus <ExternalLink size={14} />
        </a>{' '}
        for full coverage.
      </p>
    </Page>
  )
}
export function Subject() {
  const { id = '' } = useParams(),
    [params] = useSearchParams(),
    { t, subjects, lessons, p, exams } = useApp()
  const [grade, change] = useState(params.get('grade') || '')
  const reading = readingSubjects.find((x) => x.id === id)
  if (id === 'agri') return <Navigate replace to="/questionnaires/agri" />
  if (reading) return <NotesLibrary only={reading} />
  const s = subjects.find((x) => x.id === id)
  if (!s) return <Empty />
  const notes = booksFor(id, grade)
  const items = bySubject(lessons, id),
    list = items.filter((l) => !grade || l.grade === +grade)
  return (
    <Page
      title={s.name}
      lead={s.level + ' · ' + (s.stream ? s.stream + ' · ' : '') + s.intro}
      action={
        <div className="flex flex-wrap items-center gap-3">
          {notes.length > 0 && <NotesLink subject={id} grade={grade} />}
          <Link className="btn" to={'/exams?subject=' + id}>
            {t('Online Exams')} <ArrowRight size={18} />
          </Link>
        </div>
      }
    >
      {id === 'chem' && <PaperLinks items={findPapers({ sub: id })} />}
      {id === 'physics' && (
        <div className="mb-6">
          <RowLink
            to={physicsPath('', '', grade)}
            icon={<BookOpen />}
            title={t('A/L Physics') + ' · ' + t('Short notes')}
            sub={findPhysics('', grade).length + ' study books · English & සිංහල'}
          />
        </div>
      )}
      {id === 'chem' && (
        <div className="mb-6">
          <RowLink
            to={chemistryPath(undefined, '', grade)}
            icon={<BookOpen />}
            title={t('A/L Chemistry') + ' · ' + t('Short notes')}
            sub={
              findChemistry('', grade).length +
              ' units · ' +
              findBooks('', grade).length +
              ' study books · English & සිංහල'
            }
          />
        </div>
      )}
      <div className="twocol">
        {subjectSi[id] ? (
          <Contents key={id} items={items} grade={grade} change={change} />
        ) : (
          <div>
            <div className="between mb-5">
              <h2>{t('Lessons')}</h2>
              <Choice
                label="Grade"
                all="All grades"
                value={grade}
                set={change}
                options={[...new Set(items.map((l) => l.grade))].map((n) => [
                  String(n),
                  t('Grade') + ' ' + n,
                ])}
              />
            </div>
            <div className="stack">
              {list.map((l) => (
                <RowLink
                  icon={p.done[l.id] ? <CheckCircle2 /> : <BookOpen />}
                  key={l.id}
                  to={'/lesson/' + l.id}
                  title={l.title}
                  sub={t('Grade') + ' ' + l.grade}
                />
              ))}
              {!list.length && <Empty />}
            </div>
          </div>
        )}
        <div className="stack">
          {notes.length > 0 && (
            <section className="stack subject-books">
              <div className="between">
                <h2>{t('Short notes')}</h2>
                <Link className="link" to="/notes">
                  {t('All subjects')} <ArrowRight size={16} />
                </Link>
              </div>
              {notes.map((b) => (
                <BookCard key={b.id} b={b} />
              ))}
            </section>
          )}
          <h2>{t('Study Resources')}</h2>
          <RowLink title={t('Past Papers')} to={'/papers?subject=' + id} icon={<FileText />} />
          <RowLink
            title={t('Model papers & marking schemes')}
            to={'/resources?subject=' + id}
            icon={<Download />}
          />
          {exams
            .filter((x) => x.subject === id && !items.some((l) => l.id === x.id))
            .map((x) => (
              <RowLink
                key={x.id}
                to={'/exam/' + x.id}
                title={x.title}
                sub={x.minutes + ' min · ' + x.questions.length + ' questions'}
              />
            ))}
          {id === 'math' && <Geometry />}
        </div>
      </div>
    </Page>
  )
}
export function Lesson() {
  const { id } = useParams(),
    { p, lessons, t, subject, update, exams, tell } = useApp()
  const l = lessons.find((l) => l.id === id)
  if (!l) return <Empty />
  const quiz = exams.find((e) => e.id === l.id)
  const unit = l.kind === 'lesson' ? undefined : units[l.id]
  return (
    <Page
      title={l.title}
      lead={
        <Link className="link" to={'/subject/' + l.subject + (unit ? '?grade=' + l.grade : '')}>
          {subject(l.subject).name} · {t('Grade')} {l.grade}
          {unit && ' · Unit ' + unit.number}
        </Link>
      }
    >
      <article className="panel article">
        {unit ? (
          <Reading unit={unit} lesson={l} />
        ) : (
          <>
            <p>{l.note}</p>
            <figure>
              {l.diagram.split(' → ').map((x, i) => (
                <div key={i}>
                  {i > 0 && <ArrowRight />}
                  <strong>{x}</strong>
                </div>
              ))}
            </figure>
            <h2>{t('Worked example')}</h2>
            <p>{l.example}</p>
          </>
        )}
        {!unit && quiz?.questions[1] && (
          <details key={l.id} className="whitespace-pre-line">
            <summary>Practise · {quiz.questions[1]?.prompt}</summary>
            <p>
              {quiz.questions[1]?.answer.replaceAll('|', ' / ')} — {quiz.questions[1]?.why}
            </p>
          </details>
        )}
        <div className="buttons">
          {p.done[l.id] ? (
            <span className="link">
              <CheckCircle2 />
              {t('Completed')}
            </span>
          ) : (
            <button
              className="btn"
              onClick={() => {
                update({ done: { ...p.done, [l.id]: Date.now() } })
                tell('Lesson complete · +10 points')
              }}
            >
              {t('Mark complete')}
            </button>
          )}
          {quiz && (
            <Link className="btn outline" to={'/exam/' + l.id}>
              {t('Take quiz')}
            </Link>
          )}
          {l.pdf && (
            <a className="link" download href={asset('study/' + l.pdf)}>
              <Download size={18} /> PDF
            </a>
          )}
          <Link className="link" to={'/resources?subject=' + l.subject}>
            {t('Study Resources')}
          </Link>
        </div>
        {unit && <LessonNav lesson={l} />}
      </article>
    </Page>
  )
}
const official = 'https://www.doenets.lk/pastpapers'
export function Library({ all = false }: { all?: boolean }) {
  const [params] = useSearchParams()
  const { t, papers, subject, subjects, tell } = useApp()
  const [query, search] = useState(''),
    [level, setLevel] = useState(''),
    [sub, choose] = useState(params.get('subject') || ''),
    [year, setYear] = useState(''),
    [language, setLanguage] = useState(''),
    [type, setType] = useState(all ? '' : 'Past paper'),
    [limit, more] = useState(12),
    [preview, show] = useState<{ item: Paper; url: string } | null>(null)
  const list = papers
    .filter(
      (x) =>
        (!level || subject(x.subject).level === level) &&
        (!sub || x.subject === sub) &&
        (!year || x.year === year) &&
        (!language || x.language.split(' & ').includes(language)) &&
        (!type || x.type === type) &&
        [subject(x.subject).name, x.year, x.title, x.type, x.language]
          .join(' ')
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => b.year.localeCompare(a.year))
  const courseName = (id: string) => readingSubjects.find((x) => x.id === id)?.name || subject(id).name
  const interactive = findPapers({ sub, level, year, language, type, query })
  const showALNotes =
    all &&
    (!level || level === 'A/L') &&
    !year &&
    language !== 'Tamil' &&
    (!type || type === 'Study notes' || type === 'Short notes')
  const chemistryResult = showALNotes && (!sub || sub === 'chem') && matchesChemistry(query)
  const physicsResult = showALNotes && (!sub || sub === 'physics') && findPhysics(query).length > 0
  const includeNotes =
    all &&
    (!level || level === 'O/L') &&
    !year &&
    (type === 'Short notes' || ((!type || type === 'Study notes') && (sub || query.trim())))
  const index = usePageIndex(
    includeNotes && (!language || language === 'English' || language === 'Sinhala') ? query : '',
  )
  const notes = includeNotes
    ? books.filter(
        (b) =>
          (!sub || b.subject === sub) &&
          (!!index.hits[b.id] || matchesBook(b, courseName(b.subject), query, language)),
      )
    : []
  function reset() {
    choose('')
    setYear('')
    setLevel('')
    setLanguage('')
    setType('')
    search('')
  }
  async function open(item: Paper, download = false) {
    try {
      const url = item.file.startsWith('https://')
        ? item.file
        : item.file.startsWith('upload/')
          ? (await api<{ url: string }>('file', { id: item.id, download }, true)).url
          : asset('study/' + item.file)
      if (download) {
        const a = document.createElement('a')
        a.download = item.title + '.pdf'
        a.href = url
        a.target = '_blank'
        a.rel = 'noreferrer'
        a.click()
      } else show({ item, url })
    } catch (e) {
      tell((e as Error).message)
    }
  }
  return (
    <Page
      title={t(all ? 'Study Resources' : 'Past Papers')}
      lead={t('Browse papers, marking schemes and printable revision notes.')}
      action={
        <div className="buttons">
          {all && level !== 'A/L' && <NotesLink subject={booksFor(sub).length ? sub : ''} />}
          <a href={official} className="link" rel="noreferrer" target="_blank">
            Department of Examinations <ExternalLink size={16} />
          </a>
        </div>
      }
    >
      <div className="filters">
        <Query value={query} set={search} />
        <Choice
          label="Level"
          value={level}
          set={(x) => {
            setLevel(x)
            choose('')
          }}
          options={['O/L', 'A/L']}
          all="O/L & A/L"
        />
        <SubjectChoice
          all
          value={sub}
          set={choose}
          items={[...subjects, agriculture, ...(all ? readingSubjects : [])].filter(
            (s) => !level || s.level === level,
          )}
        />
        <Choice
          label="Year"
          all="All years"
          options={[
            ...new Set([
              ...papers.map((x) => x.year).filter(Boolean),
              ...questionnaires.map((x) => String(x.year)),
            ]),
          ]
            .sort()
            .reverse()}
          value={year}
          set={setYear}
        />
        <Choice
          label="Language"
          all="All languages"
          options={['English', 'Sinhala', 'Tamil']}
          value={language}
          set={setLanguage}
        />
        <Choice
          label="Type"
          all="All types"
          options={[
            'Past paper',
            'Model paper',
            'Marking scheme',
            'Study notes',
            ...(all ? ['Short notes'] : []),
          ]}
          value={type}
          set={setType}
        />
      </div>
      <div className="between mb-5">
        <small>
          {list.length +
            interactive.length +
            notes.length +
            Number(chemistryResult) +
            Number(physicsResult)}{' '}
          resources
        </small>
        <button className="link" onClick={reset}>
          {t('Reset filters')}
        </button>
      </div>
      <SearchStatus state={index} />
      <PaperLinks items={interactive} />
      {physicsResult && (
        <div className="mb-6">
          <RowLink
            to={physicsPath(
              '',
              query,
              '',
              language === 'English' ? 'en' : language === 'Sinhala' ? 'si' : 'both',
            )}
            icon={<BookOpen />}
            title={t('A/L Physics') + ' · ' + t('Short notes')}
            sub="Grades 12–13 · English & සිංහල"
          />
        </div>
      )}
      {chemistryResult && (
        <div className="mb-6">
          <RowLink
            to={chemistryPath(
              undefined,
              query,
              '',
              language === 'English' ? 'en' : language === 'Sinhala' ? 'si' : 'both',
            )}
            icon={<BookOpen />}
            title={t('A/L Chemistry') + ' · ' + t('Short notes')}
            sub="Grades 12–13 · English & සිංහල"
          />
        </div>
      )}
      {notes.length > 0 && (
        <div className="book-grid mb-6">
          {notes.map((b) => (
            <BookCard
              key={b.id}
              b={b}
              query={query}
              hits={index.hits[b.id]}
              subject={courseName(b.subject)}
            />
          ))}
        </div>
      )}
      <div className="stack">
        {list.slice(0, limit).map((x) => (
          <div key={x.id} className="row">
            <FileText />
            <div className="grow">
              <h3>
                {subject(x.subject).level} {subject(x.subject).name} · {x.title}
              </h3>
              <small>
                {t(x.type)} · {x.language} · {x.source}
              </small>
            </div>
            <div className="buttons">
              <button className="link" onClick={() => open(x)}>
                <Eye size={17} />
                {t('Preview')}
              </button>
              {x.file.startsWith('https://') ? (
                <a className="link" target="_blank" rel="noreferrer" href={x.file}>
                  {t('Open PDF')} <ExternalLink size={16} />
                </a>
              ) : (
                <button className="btn small" onClick={() => open(x, true)}>
                  <Download size={16} />
                  {t('Download')}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      {list.length > limit && (
        <button className="btn outline mt-6" onClick={() => more(limit + 12)}>
          {t('Show more')}
        </button>
      )}
      {!list.length && !interactive.length && !notes.length && !chemistryResult && !physicsResult && (
        <Empty reset={reset} />
      )}
      <p className="note mt-6">
        Ministry PDFs open at the source. Use your browser’s download control to save a copy. For other
        years or unavailable previews, visit{' '}
        <a
          className="link"
          target="_blank"
          rel="noreferrer"
          href="https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=872&lang=en"
        >
          e-thaksalawa
        </a>{' '}
        or the{' '}
        <a
          className="link"
          href="https://www.doenets.lk/evaluationreports"
          target="_blank"
          rel="noreferrer"
        >
          marking scheme archive
        </a>
        .
      </p>
      {preview && (
        <Modal wide title={preview.item.title} close={() => show(null)}>
          <iframe className="pdf" title="PDF preview" src={preview.url} />
          <a className="link mt-3" target="_blank" rel="noreferrer" href={preview.url}>
            Open PDF in a new tab <ExternalLink size={16} />
          </a>
        </Modal>
      )}
    </Page>
  )
}
