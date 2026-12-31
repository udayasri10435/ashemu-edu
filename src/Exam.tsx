import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, Clock3, CheckCircle2 } from 'lucide-react'
import { useApp } from './store'
import { api } from './api'
import { units, subjectSi, olExams } from './ol/index'
import { CardPractice } from './CardPractice'
import { agriculture, findPapers } from './questionnaires/model'
import { PaperLinks } from './questionnaires/PaperLinks'
import { Page, Query, SubjectChoice, Choice, Modal, Empty, SubjectIcon } from './ui'
import { dateText, score, seconds, manual, maxMarks, id as uuid, type Result, type Draft } from './core'

export function ExamList() {
  const { t, subjects, exams, subject, p } = useApp(),
    [params] = useSearchParams()
  const [sub, set] = useState(params.get('subject') || ''),
    [level, change] = useState(''),
    [query, search] = useState(''),
    [limit, more] = useState(12)
  const interactive = findPapers({ sub, level, query })
  const choices = exams
    .filter(
      (e) =>
        (!sub || e.subject === sub) &&
        (!level || subject(e.subject).level === level) &&
        [e.title, units[e.id]?.titleSi, subject(e.subject).name, subjectSi[e.subject]]
          .join(' ')
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => Number(!!p.drafts[b.id]) - Number(!!p.drafts[a.id]))
  return (
    <Page
      title={t('Online Exams')}
      lead={t('Practise with timed topic quizzes and longer revision papers.')}
    >
      <div className="filters">
        <Query value={query} set={search} />
        <Choice
          all="O/L & A/L"
          label="Level"
          value={level}
          set={(x) => {
            change(x)
            set('')
          }}
          options={['O/L', 'A/L']}
        />
        <SubjectChoice
          all
          value={sub}
          set={set}
          items={[...subjects, agriculture].filter((s) => !level || s.level === level)}
        />
      </div>
      <PaperLinks items={interactive} />
      <div className="cards">
        {choices.slice(0, limit).map((e) => (
          <Link className="panel interactive course" key={e.id} to={'/exam/' + e.id}>
            <SubjectIcon id={e.subject} />
            <small>
              {subject(e.subject).level} · {subject(e.subject).name}
            </small>
            <h3>{e.title}</h3>
            {units[e.id] && <span lang="si">{units[e.id].titleSi}</span>}
            <p>
              {e.questions.length} questions · {e.minutes} min
            </p>
            <span className="link mt-auto">
              {p.drafts[e.id] ? t('Resume') : t('Start exam')}
              <ArrowRight size={17} />
            </span>
          </Link>
        ))}
      </div>
      {!choices.length && !interactive.length && (
        <Empty
          reset={() => {
            search('')
            change('')
            set('')
          }}
        />
      )}
      {choices.length > limit && (
        <button className="btn outline mt-6" onClick={() => more(limit + 12)}>
          {t('Show more')}
        </button>
      )}
    </Page>
  )
}
export function TakeExam() {
  const { id = '' } = useParams(),
    { exams, t, p, update, subject, account } = useApp(),
    go = useNavigate()
  const draft = Object.hasOwn(p.drafts, id) ? p.drafts[id] : undefined,
    exam = draft?.exam || exams.find((x) => x.id === id)
  const [now, tick] = useState(Date.now),
    [confirm, ask] = useState(false),
    locked = useRef(false)
  function save(d: Draft) {
    update({ drafts: { ...p.drafts, [id]: d } })
  }
  function finish() {
    if (!draft || locked.current) return
    locked.current = true
    const drafts = { ...p.drafts }
    delete drafts[id]
    const result: Result = {
      ...draft,
      id: uuid(),
      end: Math.min(Date.now(), draft.start + draft.exam.minutes * 60000),
      manual: {},
    }
    update({ drafts, results: [result, ...p.results].slice(0, 60) })
    go('/review/' + result.id, { replace: true })
  }
  const left = draft
    ? Math.max(0, Math.ceil((draft.start + draft.exam.minutes * 60000 - now) / 1000))
    : 0
  useEffect(() => {
    if (!draft) return
    const timer = setInterval(() => tick(Date.now()), 500)
    return () => clearInterval(timer)
  }, [!!draft])
  useEffect(() => {
    if (draft && !left) finish()
  }, [left, !!draft])
  if (!exam) return <Empty />
  if (!draft)
    return (
      <Page title={exam.title} lead={subject(exam.subject).level + ' · ' + subject(exam.subject).name}>
        <div className="panel article">
          <h2>{t('Exam instructions')}</h2>
          <p>
            {exam.questions.length} questions · {exam.minutes} minutes ·{' '}
            {exam.questions.reduce((n, q) => n + maxMarks(q), 0)} marks
          </p>
          <p>
            {t(
              'Answer every question. You can move between questions and change your answers. Enter only the requested term or number for short answers. Blank answers receive zero.',
            )}
          </p>
          <p>
            Answers are saved {account ? 'to your account' : 'in this browser'}. The timer keeps running
            if you leave. At expiry your attempt is finalised when this page is open or next visited.
          </p>
          {exam.questions.some(manual) && (
            <p>
              Written responses need manual marking.{' '}
              {account
                ? 'Send them to an administrator for review after submission. Do not include personal information.'
                : 'Use the marking guide to assess your own answers in guest mode.'}
            </p>
          )}
          <button
            className="btn"
            onClick={() => {
              const start = Date.now()
              tick(start)
              save({ exam, start, index: 0, answers: exam.questions.map(() => '') })
            }}
          >
            {t('Start exam')}
            <ArrowRight size={18} />
          </button>
        </div>
      </Page>
    )
  const { index, answers } = draft,
    q = exam.questions[index],
    answered = answers.filter((a) => a.trim()).length
  function answer(v: string) {
    if (!draft) return
    save({ ...draft, answers: answers.map((a, i) => (i === index ? v : a)) })
  }
  return (
    <Page
      title={exam.title}
      action={
        <div className={'tag ' + (left < 60 ? 'danger' : '')}>
          <Clock3 size={19} />
          {seconds(left)}
        </div>
      }
    >
      <div className="panel article">
        <div className="buttons">
          {exam.questions.map((_, i) => (
            <button
              aria-label={'Question ' + (i + 1)}
              key={i}
              className={'number ' + (index === i ? 'selected' : answers[i].trim() ? 'filled' : '')}
              onClick={() => save({ ...draft, index: i })}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <small>
          {q.type} · {maxMarks(q)} {manual(q) ? 'marks' : 'mark'} · {answered}/{answers.length} answered
        </small>
        <h2 className="whitespace-pre-line">
          {index + 1}. {q.prompt}
        </h2>
        {q.options ? (
          <div className="stack">
            {q.options.map((x) => (
              <label key={x} className="option">
                <input
                  type="radio"
                  name="answer"
                  checked={answers[index] === x}
                  onChange={() => answer(x)}
                />
                {x}
              </label>
            ))}
          </div>
        ) : manual(q) ? (
          <textarea
            aria-label="Answer"
            rows={6}
            maxLength={2400}
            placeholder="Write your answer"
            value={answers[index]}
            onChange={(e) => answer(e.target.value)}
          />
        ) : (
          <input
            aria-label="Answer"
            maxLength={150}
            placeholder="Short answer"
            value={answers[index]}
            onChange={(e) => answer(e.target.value)}
          />
        )}
        <div className="between">
          <button
            className="link"
            disabled={!index}
            onClick={() => save({ ...draft, index: index - 1 })}
          >
            {t('Previous')}
          </button>
          <div className="buttons">
            {index < answers.length - 1 && (
              <button className="btn" onClick={() => save({ ...draft, index: index + 1 })}>
                {t('Next')}
              </button>
            )}
            <button className="btn outline" onClick={() => ask(true)}>
              {t('Submit')}
            </button>
          </div>
        </div>
      </div>
      {confirm && (
        <Modal title={t('Submit answers?')} close={() => ask(false)}>
          <p>
            {answers.length - answered} {t('unanswered')}.{' '}
            {t('You cannot change your answers after submitting.')}
          </p>
          <div className="buttons mt-6">
            <button className="btn" onClick={finish}>
              {t('Confirm submission')}
            </button>
            <button className="link" onClick={() => ask(false)}>
              {t('Cancel')}
            </button>
          </div>
        </Modal>
      )}
    </Page>
  )
}
export function Review() {
  const { id } = useParams(),
    { t, p, update, account, tell, flush, lang } = useApp()
  const r = p.results.find((x) => x.id === id)
  const [sent, flag] = useState(false)
  if (!r) return <Empty />
  const s = score(r)
  function grade(i: number, v: string) {
    if (!v) return
    update({
      results: p.results.map((x) => (x.id === id ? { ...x, manual: { ...x.manual, [i]: +v } } : x)),
    })
  }
  async function submit() {
    try {
      await flush()
      await api('requestReview', { id })
      flag(true)
      tell('Submitted for review. Check your results after signing in again.')
    } catch (e) {
      tell((e as Error).message)
    }
  }
  return (
    <Page
      title={t('Results')}
      lead={r.exam.title + ' · ' + dateText(r.end)}
      action={
        <Link to="/dashboard" className="btn outline">
          {t('Dashboard')}
        </Link>
      }
    >
      <div className="stats">
        <span>
          <strong>
            {s.earned}/{s.total}
          </strong>
          {s.pending ? 'Provisional marks' : t('Marks')}
        </span>
        <span>
          <strong>{s.percent}%</strong>
          {s.pending ? 'So far' : t('Score')}
        </span>
        <span>
          <strong>{s.correct}</strong>
          {t('Correct')}
        </span>
        <span>
          <strong>{s.incorrect}</strong>
          {t('Incorrect')}
        </span>
        <span>
          <strong>{seconds(Math.max(0, Math.round((r.end - r.start) / 1000)))}</strong>
          {t('Time taken')}
        </span>
      </div>
      <div className="my-6 stack">
        {s.incorrect > 0 && olExams.some((e) => e.id === r.exam.id) && (
          <div className="buttons">
            <CardPractice missed={r} si={lang === 'si'} />
          </div>
        )}
        {s.pending > 0 && (
          <div className="row">
            {s.pending} written answers await marking.{' '}
            {account ? (
              <button className="link" disabled={sent} onClick={submit}>
                {sent ? 'Review requested' : 'Request manual marking'}
              </button>
            ) : (
              'Use the rubrics below to self-mark.'
            )}
          </div>
        )}
        {r.feedback && <p>Reviewer feedback · {r.feedback}</p>}
        <h2>
          {s.weak.length
            ? 'Review ' + s.weak.join(', ')
            : s.pending
              ? t('Answer guide')
              : t('All answers correct')}
        </h2>
        {r.exam.questions.map((q, i) => (
          <div key={i} className="panel stack">
            <div className="between">
              <h3 className="whitespace-pre-line">
                {i + 1}. {q.prompt}
              </h3>
              <b className="shrink-0">
                {s.values[i] ?? '–'} / {maxMarks(q)}
              </b>
            </div>
            <p>
              {t('Your answer')} · {r.answers[i] || 'Blank'}
            </p>
            <p className="answer">
              <CheckCircle2 size={18} /> {q.answer.replaceAll('|', ' / ')}
            </p>
            <p className="whitespace-pre-line">{q.why}</p>
            {manual(q) && !account && r.answers[i].trim() && (
              <label>
                Self-assessment{' '}
                <Choice
                  label="Self-assessment"
                  all="Choose marks"
                  options={['0', '1', '2', '3']}
                  value={String(r.manual[i] ?? '')}
                  set={(x) => grade(i, x)}
                />
              </label>
            )}
          </div>
        ))}
      </div>
      <div className="buttons">
        <Link className="btn" to={'/exam/' + r.exam.id}>
          {t('Try again')}
        </Link>
        <Link className="link" to={'/subject/' + r.exam.subject}>
          {t('Review lessons')} <ArrowRight size={18} />
        </Link>
      </div>
    </Page>
  )
}
