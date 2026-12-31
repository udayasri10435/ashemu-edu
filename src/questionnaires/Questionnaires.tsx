import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ZoomIn,
  ZoomOut,
  ListChecks,
  RotateCcw,
} from 'lucide-react'
import { asset, Choice, Empty, Modal, Page } from '../ui'
import { useApp } from '../store'
import { courses, findPapers, emptySheet, parseSheet, type Sheet, type PaperSet } from './model'
import './style.css'

function useLabels() {
  const { lang } = useApp()
  return (en: string, si: string) => (lang === 'si' ? si : en)
}
const keyFor = (id: string | undefined, p: PaperSet) =>
  'ashemu:paper:v1:' + (id || 'guest') + ':' + p.course + ':' + p.year
function load(key: string, p: PaperSet) {
  try {
    return parseSheet(localStorage.getItem(key), p)
  } catch {
    return emptySheet()
  }
}
function answered(sheet: Sheet) {
  return Object.keys(sheet.choices).length
}
function writing(sheet: Sheet) {
  return Object.values(sheet.written).filter((value) => value.trim()).length
}
export default function Questionnaires() {
  const { course = '', year = '' } = useParams()
  const { account, t } = useApp()
  const say = useLabels()
  const papers = findPapers({ sub: course, year })
  if (!papers.length || (year && papers.length !== 1))
    return (
      <Page title={t('Past Papers')}>
        <Empty />
        <Link className="link" to="/questionnaires">
          {t('Past Papers')}
        </Link>
      </Page>
    )
  if (year) {
    const storage = keyFor(account?.id, papers[0])
    return <Attempt key={storage} paper={papers[0]} storage={storage} />
  }
  return (
    <Page
      title={say('A/L past papers', 'උසස් පෙළ පසුගිය ප්‍රශ්න පත්‍ර')}
      lead={say(
        'Sinhala medium · Choose a year to answer multiple-choice and written questions alongside the original paper.',
        'සිංහල මාධ්‍යය · වර්ෂය තෝරා මුල් ප්‍රශ්න පත්‍රය කියවමින් බහුවරණ හා ලිඛිත ප්‍රශ්නවලට පිළිතුරු සපයන්න.',
      )}
      action={
        <Link className="link" to="/papers">
          <ArrowLeft size={17} />
          {t('Past Papers')}
        </Link>
      }
    >
      <nav className="buttons mb-6" aria-label={t('Subject')}>
        {(['', 'agri', 'chem'] as const).map((id) => (
          <Link
            key={id}
            className="chip"
            aria-current={course === id ? 'page' : undefined}
            aria-pressed={course === id}
            to={'/questionnaires' + (id ? '/' + id : '')}
          >
            {id ? say(...courses[id]) : t('All subjects')}
          </Link>
        ))}
      </nav>
      <div className="cards">
        {papers.map((p) => {
          const sheet = load(keyFor(account?.id, p), p)
          const count = answered(sheet),
            saved = count || writing(sheet) || sheet.page
          return (
            <Link key={p.url} to={p.url} className="panel course interactive qp-card">
              <small>{say(...courses[p.course])}</small>
              <h2>{p.year}</h2>
              <p>
                {p.total} MCQ · {p.pages.length} {say('pages', 'පිටු')}
              </p>
              {p.partial && (
                <small className="qp-flag">
                  {say('Paper II starts at Q5', 'II කොටස 5 ප්‍රශ්නයෙන් ඇරඹේ')}
                </small>
              )}
              {Boolean(saved) && (
                <small>
                  {count}/{p.total} MCQ · {say('Written pages', 'ලිඛිත පිටු')} {writing(sheet)}
                </small>
              )}
              <span className="link mt-auto">
                {saved ? t('Resume') : say('Practise', 'පිළිතුරු සපයන්න')} <ArrowRight size={17} />
              </span>
            </Link>
          )
        })}
      </div>
      <p className="note mt-6">
        {say(
          'Papers from the Department of Examinations, Sri Lanka. Some scans contain handwritten marks. These practice papers are ungraded.',
          'මූලාශ්‍රය ශ්‍රී ලංකා විභාග දෙපාර්තමේන්තුවයි. සමහර පිටපත්වල අත්අකුරු ඇත. පුහුණු පිළිතුරු සඳහා ස්වයංක්‍රීයව ලකුණු ලබා නොදේ.',
        )}
      </p>
    </Page>
  )
}

function Attempt({ paper: p, storage }: { paper: PaperSet; storage: string }) {
  const say = useLabels()
  const [sheet, setSheet] = useState(() => load(storage, p))
  const [failed, fail] = useState(false)
  const [zoom, resize] = useState(100)
  const [broken, setBroken] = useState(false)
  const [retry, reload] = useState(0)
  const [dialog, show] = useState<'' | 'review' | 'reset'>('')
  const top = useRef<HTMLDivElement>(null)
  const idx = sheet.page
  const current = p.pages[idx]
  const { n, kind, first, last } = current
  const written = p.pages.filter((page) => page.kind === 'written')
  const mcqs = Array.from({ length: p.total }, (_, i) => i + 1)
  const title = say(...courses[p.course]) + ' · ' + p.year
  const label = (page: typeof current) =>
    say('Page ', 'පිටුව ') +
    page.n +
    ' · ' +
    (page.first
      ? 'MCQ ' + page.first + '–' + page.last
      : page.kind === 'reference'
        ? say('Reference', 'උපදෙස් / දත්ත')
        : say('Paper II', 'II පත්‍රය'))
  function save(data: Sheet) {
    setSheet(data)
    try {
      localStorage.setItem(storage, JSON.stringify(data))
      fail(false)
    } catch {
      fail(true)
    }
  }
  function go(page: number, reset = false, question?: number) {
    if (!p.pages[page]) return
    save({ ...(reset ? emptySheet() : sheet), page })
    setBroken(false)
    show('')
    requestAnimationFrame(() => {
      const target = question && document.getElementById('qp-q' + question)
      if (target) {
        target.focus({ preventScroll: true })
        target.scrollIntoView({ block: 'nearest' })
      } else {
        top.current?.scrollIntoView({ block: 'start' })
      }
    })
  }
  function choose(q: number, value: number) {
    const choices = { ...sheet.choices }
    if (choices[q] === value) delete choices[q]
    else choices[q] = value
    save({ ...sheet, choices })
  }
  function download() {
    const body = [
      title,
      'I',
      ...mcqs.map((q) => q + '. ' + (sheet.choices[q] || '—')),
      '',
      'II',
      ...written.flatMap((page) => [label(page), sheet.written[page.n] || '—', '']),
    ]
    const link = document.createElement('a')
    link.href = URL.createObjectURL(
      new Blob(['\uFEFF' + body.join('\n')], { type: 'text/plain;charset=utf-8' }),
    )
    link.download = 'ASHEMU-' + p.course + '-' + p.year + '.txt'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 5000)
  }
  const review = say('Review answers', 'පිළිතුරු සමාලෝචනය')
  const clear = say('Clear this attempt', 'මෙම පිළිතුරු මකන්න')
  const status =
    answered(sheet) + '/' + p.total + ' MCQ · ' + say('Written pages', 'ලිඛිත පිටු') + ' ' + writing(sheet)
  const menu = (
    <div className="buttons qp-menu">
      <button className="btn outline" onClick={download}>
        <Download size={16} />
        {say('Save answers as text', 'පිළිතුරු බාගන්න')}
      </button>
      <button className="link" onClick={() => show('reset')}>
        <RotateCcw size={15} />
        {clear}
      </button>
    </div>
  )
  return (
    <Page
      title={title}
      lead={say(
        'A/L · Sinhala medium · Department of Examinations, Sri Lanka',
        'උසස් පෙළ · සිංහල මාධ්‍යය · ශ්‍රී ලංකා විභාග දෙපාර්තමේන්තුව',
      )}
      action={
        <Link className="link" to={'/questionnaires/' + p.course}>
          <ArrowLeft size={16} />
          {say('Choose year', 'වර්ෂය තෝරන්න')}
        </Link>
      }
    >
      {p.partial && (
        <p className="qp-flag mb-4">
          {say(
            'The supplied copy of Paper II begins at question 5. Questions 1–4 are missing.',
            'ලබා දී ඇති II පත්‍රය 5 වන ප්‍රශ්නයෙන් ඇරඹේ. 1–4 ප්‍රශ්න මෙහි නැත.',
          )}
        </p>
      )}
      <div className="qp-tools" ref={top}>
        <div className="qp-select">
          <button
            className="icon"
            aria-label={say('Previous page', 'පෙර පිටුව')}
            disabled={!idx}
            onClick={() => go(idx - 1)}
          >
            <ChevronLeft />
          </button>
          <Choice
            label={say('Exam page', 'ප්‍රශ්න පත්‍රයේ පිටුව')}
            value={String(idx)}
            set={(v) => go(Number(v))}
            options={p.pages.map((page, i) => [String(i), label(page)])}
          />
          <button
            className="icon"
            aria-label={say('Next page', 'ඊළඟ පිටුව')}
            disabled={idx === p.pages.length - 1}
            onClick={() => go(idx + 1)}
          >
            <ChevronRight />
          </button>
        </div>
        <div className="qp-zoom">
          <button
            className="icon"
            aria-label={say('Zoom out', 'කුඩා කරන්න')}
            disabled={zoom === 100}
            onClick={() => resize(zoom - 25)}
          >
            <ZoomOut size={19} />
          </button>
          <button onClick={() => resize(100)} aria-label={say('Fit to width', 'පළලට ගළපන්න')}>
            {zoom}%
          </button>
          <button
            className="icon"
            aria-label={say('Zoom in', 'විශාල කරන්න')}
            disabled={zoom >= 350}
            onClick={() => resize(zoom + 25)}
          >
            <ZoomIn size={19} />
          </button>
        </div>
        <button className="btn outline" onClick={() => show('review')}>
          <ListChecks size={18} />
          {review}
        </button>
      </div>
      <div className="qp-work">
        <div key={n} className="qp-source" tabIndex={0} role="region" aria-label={label(current)}>
          {broken ? (
            <button
              className="btn outline m-4"
              onClick={() => {
                reload(retry + 1)
                setBroken(false)
              }}
            >
              {say('Page unavailable. Retry', 'පිටුව නැවත ලබාගන්න')}
            </button>
          ) : (
            <img
              key={retry}
              src={asset(current.path) + (retry ? '?retry=' + retry : '')}
              alt={title + ' · ' + label(current)}
              style={{ width: zoom + '%' }}
              onError={() => setBroken(true)}
            />
          )}
        </div>
        <aside key={'answers-' + n} className="panel qp-sheet">
          <h3>{label(current)}</h3>
          <small aria-live="polite">{status}</small>
          <progress
            value={answered(sheet)}
            max={p.total}
            aria-label={say('MCQs answered', 'පිළිතුරු දුන් බහුවරණ ප්‍රශ්න')}
          />
          {kind === 'mcq' ? (
            <>
              <p className="note">
                {say(
                  'Select one option per question. Select it again to clear.',
                  'එක් පිළිතුරක් තෝරන්න. ඉවත් කිරීමට නැවත එය තෝරන්න.',
                )}
              </p>
              <div className="qp-choices">
                {mcqs.slice(first - 1, last).map((q) => (
                  <div key={q} id={'qp-q' + q} tabIndex={-1} role="group" aria-label={'Q' + q}>
                    <strong>{q}</strong>
                    {[1, 2, 3, 4, 5].map((v) => (
                      <button key={v} aria-pressed={sheet.choices[q] === v} onClick={() => choose(q, v)}>
                        {v}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </>
          ) : kind === 'written' ? (
            <>
              <label htmlFor="qp-answer">{say('Answers on this page', 'මෙම පිටුවේ පිළිතුරු')}</label>
              <textarea
                id="qp-answer"
                key={n}
                rows={10}
                placeholder={say(
                  'Include each question number and part, e.g. 5 (a) …',
                  'ප්‍රශ්න අංකය සහ කොටස සමඟ ලියන්න. උදා. 5 (අ) …',
                )}
                value={sheet.written[n] || ''}
                onChange={(e) => save({ ...sheet, written: { ...sheet.written, [n]: e.target.value } })}
              />
            </>
          ) : (
            <p>
              {say(
                'Use this page for instructions or data. Choose another page to answer questions.',
                'මෙම පිටුවේ උපදෙස් හෝ දත්ත ඇත. පිළිතුරු සඳහා වෙනත් පිටුවක් තෝරන්න.',
              )}
            </p>
          )}
          {failed ? (
            <strong role="alert">
              {say(
                'Could not save in this browser. Download your answers before leaving.',
                'සුරැකීමට නොහැකි විය. පිටවීමට පෙර පිළිතුරු බාගන්න.',
              )}
            </strong>
          ) : (
            <small>{say('Answers save in this browser only.', 'පිළිතුරු මෙම බ්‍රවුසරයේ පමණක් සුරැකේ.')}</small>
          )}
          {idx < p.pages.length - 1 ? (
            <button className="btn" onClick={() => go(idx + 1)}>
              {say('Continue', 'ඉදිරියට')} <ArrowRight size={17} />
            </button>
          ) : (
            <button className="btn" onClick={() => show('review')}>
              {review}
            </button>
          )}
        </aside>
      </div>
      {menu}
      <p className="note mt-4">
        {say(
          'For self-review. Handwritten marks on the scans may be incorrect. No verified marking key is included.',
          'ස්වයං සමාලෝචනය සඳහායි. මුල් පිටපතේ අතින් යෙදූ ලකුණු වැරදි විය හැකිය. තහවුරු කළ පිළිතුරු පත්‍රයක් අඩංගු නොවේ.',
        )}
      </p>
      {dialog === 'review' && (
        <Modal wide title={review} close={() => show('')}>
          <p>{status}</p>
          <p className="note mt-2">
            {say(
              'Choose a question or page to return to it. A dash means unanswered.',
              'නැවත යාමට ප්‍රශ්නයක් හෝ පිටුවක් තෝරන්න. ඉරකින් පිළිතුරු නොදුන් තැන් දැක්වේ.',
            )}
          </p>
          <div className="qp-review">
            {mcqs.map((q) => (
              <button
                key={q}
                data-answered={!!sheet.choices[q]}
                onClick={() =>
                  go(
                    p.pages.findIndex((page) => page.first <= q && page.last >= q),
                    false,
                    q,
                  )
                }
              >
                {q}. <b>{sheet.choices[q] || '—'}</b>
              </button>
            ))}
          </div>
          <h3>{say('Paper II', 'II පත්‍රය')}</h3>
          {written.map((page) => (
            <button key={page.n} className="qp-response" onClick={() => go(p.pages.indexOf(page))}>
              <strong>{label(page)}</strong>
              <span>{sheet.written[page.n]?.trim() || '—'}</span>
            </button>
          ))}
          {menu}
        </Modal>
      )}
      {dialog === 'reset' && (
        <Modal title={clear} close={() => show('')}>
          <p>
            {say(
              'This will erase all answers for this paper in this browser.',
              'මෙම බ්‍රවුසරයෙන් මෙම පත්‍රයට අදාළ පිළිතුරු සියල්ල මැකෙනු ඇත.',
            )}
          </p>
          <div className="buttons mt-5">
            <button className="btn outline" onClick={() => show('')}>
              {say('Cancel', 'අවලංගු කරන්න')}
            </button>
            <button className="btn" onClick={() => go(0, true)}>
              {say('Erase answers', 'පිළිතුරු මකන්න')}
            </button>
          </div>
        </Modal>
      )}
    </Page>
  )
}
