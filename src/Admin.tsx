import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useApp } from './store'
import { id, manual, type Entry, type Question, type Result, type Role } from './core'
import { Choice, Page, Query, Modal, SubjectChoice } from './ui'
import { api } from './api'

const labels = {
  subject: 'Subjects',
  lesson: 'Lessons',
  exam: 'Exams',
  paper: 'PDF library',
  post: 'Announcements',
}
type Kind = keyof typeof labels
const question = (): Question => ({
  type: 'Choice',
  prompt: '',
  options: ['', '', ''],
  topic: '',
  answer: '',
  why: '',
})
function blank(kind: Kind, subject: string): Entry {
  const common = { id: id(), title: '', subject }
  switch (kind) {
    case 'subject':
      return { kind, id: common.id, name: '', intro: '', stream: '', level: 'O/L' }
    case 'lesson':
      return { ...common, kind, grade: 10, note: '', diagram: '', example: '' }
    case 'exam':
      return { ...common, kind, minutes: 10, questions: [question()] }
    case 'post':
      return { kind, id: common.id, title: '', note: '' }
    case 'paper':
      return {
        ...common,
        kind,
        language: 'English',
        type: 'Study notes',
        file: '',
        source: '',
        year: '',
      }
  }
}
function encode(file: File) {
  return new Promise<string>((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result).split(',')[1])
    r.onerror = () => reject(Error('Cannot read PDF'))
    r.readAsDataURL(file)
  })
}
function Editor({ item, close, existing }: { item: Entry; close: () => void; existing: boolean }) {
  const { reload, subject, tell } = useApp(),
    [e, edit] = useState(item),
    [file, pick] = useState<File>(),
    [error, warn] = useState(''),
    [busy, wait] = useState(false)
  function change(patch: object) {
    edit({ ...e, ...patch } as Entry)
  }
  function field(label: string, key: string, v: string, long = false, max = 160) {
    const props = {
      value: v,
      required: true,
      maxLength: max,
      onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        change({ [key]: ev.target.value }),
    }
    return (
      <label>
        {label}
        {long ? <textarea rows={4} {...props} /> : <input {...props} />}
      </label>
    )
  }
  async function submit(ev: FormEvent) {
    ev.preventDefault()
    wait(true)
    warn('')
    try {
      if (file && file.size > 4194304) throw Error('Choose a PDF smaller than 4 MiB.')
      await api('publish', {
        entry: e,
        pdf: file ? await encode(file) : undefined,
        rights: e.kind === 'paper',
      })
      await reload()
      tell('Published')
      close()
    } catch (err) {
      warn((err as Error).message)
    } finally {
      wait(false)
    }
  }
  return (
    <Modal wide close={close} title={labels[e.kind]}>
      <form className="form" onSubmit={submit}>
        {e.kind === 'subject' ? (
          <>
            {field('Name', 'name', e.name, false, 90)}
            {existing ? (
              <p>Level · {e.level}</p>
            ) : (
              <Choice
                label="Level"
                options={['O/L', 'A/L']}
                value={e.level}
                set={(level) => change({ level, stream: level === 'A/L' ? 'Science' : '' })}
              />
            )}
            {e.level === 'A/L' && field('Stream', 'stream', e.stream, false, 60)}
            {field('Introduction', 'intro', e.intro, true, 700)}
          </>
        ) : (
          field('Title', 'title', e.title)
        )}
        {'subject' in e && existing && <p>Subject · {subject(e.subject).name}</p>}
        {'subject' in e && !existing && (
          <SubjectChoice
            value={e.subject}
            set={(subjectId) =>
              change({
                subject: subjectId,
                ...(e.kind === 'lesson' ? { grade: subject(subjectId).level === 'O/L' ? 10 : 12 } : {}),
              })
            }
          />
        )}
        {e.kind === 'lesson' && (
          <>
            <label>
              Grade
              <Choice
                label="Grade"
                options={subject(e.subject).level === 'O/L' ? ['10', '11'] : ['12', '13']}
                value={String(e.grade)}
                set={(grade) => change({ grade: +grade })}
              />
            </label>
            {field('Diagram or formula · separate steps with →', 'diagram', e.diagram, false, 300)}
            {field('Worked example', 'example', e.example, true, 2400)}
          </>
        )}
        {'note' in e &&
          field(e.kind === 'lesson' ? 'Explanation' : 'Announcement', 'note', e.note, true, 6000)}
        {e.kind === 'paper' && (
          <>
            <Choice
              label="Type"
              options={['Study notes', 'Past paper', 'Model paper', 'Marking scheme']}
              value={e.type}
              set={(type) => change({ type })}
            />
            <Choice
              label="Language"
              options={['English', 'Sinhala', 'Tamil']}
              value={e.language}
              set={(language) => change({ language })}
            />
            <label>
              Year
              <input
                type="number"
                required={e.type === 'Past paper'}
                min={1900}
                max={2100}
                value={e.year}
                onChange={(ev) => change({ year: ev.target.value })}
              />
            </label>
            {field('Source and licence', 'source', e.source, false, 240)}
            <label>
              PDF · up to 4 MiB {e.file && '· leave empty to keep the file'}
              <input
                type="file"
                required={!e.file}
                accept="application/pdf"
                onChange={(ev) => pick(ev.target.files?.[0])}
              />
            </label>
            <label className="option">
              <input type="checkbox" required />I have checked this file for safety and have permission
              to publish it.
            </label>
          </>
        )}
        {e.kind === 'exam' && (
          <>
            <div className="twocol">
              <label>
                Minutes
                <input
                  required
                  type="number"
                  min={1}
                  max={240}
                  value={e.minutes || ''}
                  onChange={(ev) => change({ minutes: +ev.target.value })}
                />
              </label>
              <label>
                Featured practice date (optional)
                <input
                  type="date"
                  value={e.date || ''}
                  onChange={(ev) => change({ date: ev.target.value })}
                />
              </label>
            </div>
            {e.questions.map((q, i) => {
              function patch(o: Partial<Question>) {
                if (e.kind === 'exam')
                  change({ questions: e.questions.map((v, j) => (i === j ? { ...v, ...o } : v)) })
              }
              return (
                <fieldset key={i} className="panel stack">
                  <legend>Question {i + 1}</legend>
                  <Choice
                    label="Format"
                    options={['Choice', 'True / false', 'Short answer', 'Structured', 'Essay']}
                    value={q.type}
                    set={(type) =>
                      patch({
                        type: type as Question['type'],
                        options:
                          type === 'Choice'
                            ? ['', '', '']
                            : type === 'True / false'
                              ? ['True', 'False']
                              : undefined,
                        answer: '',
                      })
                    }
                  />
                  <label>
                    Topic
                    <input
                      required
                      maxLength={160}
                      value={q.topic}
                      onChange={(ev) => patch({ topic: ev.target.value })}
                    />
                  </label>
                  <label>
                    Question
                    <textarea
                      required
                      maxLength={1200}
                      value={q.prompt}
                      onChange={(ev) => patch({ prompt: ev.target.value })}
                    />
                  </label>
                  {q.type === 'Choice' &&
                    q.options?.map((v, k) => (
                      <label key={k}>
                        Option {k + 1}
                        <input
                          required
                          maxLength={240}
                          value={v}
                          onChange={(ev) =>
                            patch({
                              options: q.options?.map((s, j) => (j === k ? ev.target.value : s)),
                              answer: '',
                            })
                          }
                        />
                      </label>
                    ))}
                  <label>
                    {manual(q)
                      ? 'Model answer'
                      : q.options
                        ? 'Correct option'
                        : 'Accepted answers separated by |'}
                    {q.options ? (
                      <select
                        required
                        value={q.answer}
                        onChange={(ev) => patch({ answer: ev.target.value })}
                      >
                        <option value="">Choose one</option>
                        {q.options.map((o, k) => (
                          <option key={k} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <textarea
                        required
                        maxLength={2400}
                        value={q.answer}
                        onChange={(ev) => patch({ answer: ev.target.value })}
                      />
                    )}
                  </label>
                  <label>
                    {manual(q) ? 'Three-mark rubric' : 'Explanation'}
                    <textarea
                      required
                      maxLength={2400}
                      value={q.why}
                      onChange={(ev) => patch({ why: ev.target.value })}
                    />
                  </label>
                  <button
                    type="button"
                    className="link"
                    disabled={e.questions.length === 1}
                    onClick={() => change({ questions: e.questions.filter((_, j) => j !== i) })}
                  >
                    Remove question
                  </button>
                </fieldset>
              )
            })}
            <button
              type="button"
              className="link"
              disabled={e.questions.length >= 40}
              onClick={() => change({ questions: [...e.questions, question()] })}
            >
              Add question
            </button>
          </>
        )}
        {error && (
          <p className="notice" role="alert">
            {error}
          </p>
        )}
        <button className="btn" disabled={busy}>
          {busy ? 'Publishing…' : 'Publish'}
        </button>
      </form>
    </Modal>
  )
}
type User = { id: string; role: Role; disabled: boolean; alias: string }
type Overview = {
  users: User[]
  total: number
  completions: number
  attempts: number
  reviews: { id: string; result: Result }[]
  messages: { id: string; user_id: string; kind: string; msg: string }[]
}
function Management() {
  const { account, tell } = useApp(),
    [data, show] = useState<Overview>(),
    [page, set] = useState(0),
    [busy, wait] = useState(false),
    [error, warn] = useState('')
  async function run(action?: string, body?: unknown) {
    wait(true)
    warn('')
    try {
      if (action) {
        await api(action, body)
        tell('Saved')
      }
      show(await api<Overview>('overview', { page }))
    } catch (e) {
      warn((e as Error).message)
    } finally {
      wait(false)
    }
  }
  useEffect(() => {
    void run()
  }, [page])
  return (
    <section className="stack">
      {busy && <p role="status">Loading…</p>}
      {error && (
        <p role="alert">
          {error}{' '}
          <button className="link" onClick={() => run()}>
            Retry
          </button>
        </p>
      )}
      {data && (
        <>
          <div className="stats">
            <span>
              <strong>{data.total}</strong>Accounts
            </span>
            <span>
              <strong>{data.completions}</strong>Lesson completions
            </span>
            <span>
              <strong>{data.attempts}</strong>Saved attempts
            </span>
          </div>
          <h2>Written work</h2>
          {!data.reviews.length && <p>No pending reviews.</p>}
          {data.reviews.map(({ id, result: r }) => (
            <form
              className="panel form"
              key={id}
              onSubmit={(e) => {
                e.preventDefault()
                const fields = Object.fromEntries(new FormData(e.currentTarget)),
                  feedback = fields.feedback
                delete fields.feedback
                run('mark', {
                  id,
                  feedback,
                  manual: Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, Number(v)])),
                })
              }}
            >
              <h3>{r.exam.title}</h3>
              {r.exam.questions.map((q, i) =>
                manual(q) && r.answers[i].trim() ? (
                  <div className="stack" key={i}>
                    <b>{q.prompt}</b>
                    <p>{r.answers[i]}</p>
                    <small>
                      {q.answer} · {q.why}
                    </small>
                    <label>
                      Marks out of 3<input required type="number" min={0} max={3} name={String(i)} />
                    </label>
                  </div>
                ) : null,
              )}
              <label>
                Feedback
                <textarea required maxLength={1000} name="feedback" />
              </label>
              <button className="btn" disabled={busy}>
                Return marks
              </button>
            </form>
          ))}
          <h2>Support requests</h2>
          {!data.messages.length && <p>Inbox empty.</p>}
          {data.messages.map((m) => (
            <div className="row" key={m.id}>
              <div className="grow">
                <b>{m.kind}</b>
                <p>{m.msg}</p>
                <small>Account {m.user_id}</small>
              </div>
              <button
                disabled={busy}
                className="link"
                onClick={() => confirm('Remove this resolved request?') && run('resolve', { id: m.id })}
              >
                Resolve
              </button>
            </div>
          ))}
          <h2>Accounts</h2>
          {data.users.map((u) => (
            <div key={u.id} className="row">
              <div className="grow">
                <b>{u.alias}</b>
                <p>{u.id}</p>
              </div>
              {u.id === account?.id ? (
                'Your account'
              ) : (
                <fieldset className="buttons" disabled={busy}>
                  <Choice
                    label="Account role"
                    value={u.role}
                    options={['student', 'editor', 'admin']}
                    set={(role) =>
                      confirm('Change role to ' + role + '?') &&
                      run('manage', { id: u.id, role, disabled: u.disabled })
                    }
                  />
                  <button
                    className="link"
                    onClick={() =>
                      confirm('Change account access?') &&
                      run('manage', { id: u.id, role: u.role, disabled: !u.disabled })
                    }
                  >
                    {u.disabled ? 'Restore' : 'Suspend'}
                  </button>
                </fieldset>
              )}
            </div>
          ))}
          <div className="buttons">
            <button className="link" disabled={!page || busy} onClick={() => set(page - 1)}>
              Previous
            </button>
            <button
              className="link"
              disabled={(page + 1) * 25 >= data.total || busy}
              onClick={() => set(page + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </section>
  )
}
export default function Admin() {
  const { account, subjects, lessons, exams, posts, entries, subject, reload, tell } = useApp()
  const [tab, select] = useState<Kind | 'manage'>('subject'),
    [item, edit] = useState<Entry>(),
    [term, search] = useState('')
  if (!account || account.role === 'student')
    return (
      <Page title="Studio">
        <p>Restricted to authorised editors and administrators.</p>
        <Link to="/dashboard" className="link">
          Dashboard
        </Link>
      </Page>
    )
  const items: Entry[] =
    tab === 'manage'
      ? []
      : {
          subject: subjects,
          lesson: lessons,
          exam: exams,
          post: posts,
          paper: entries.filter((e) => e.kind === 'paper'),
        }[tab].map((x) => ({ ...x, kind: tab }) as Entry)
  function title(e: Entry) {
    return e.kind === 'subject'
      ? e.level + ' · ' + e.name
      : ('subject' in e ? subject(e.subject).name + ' · ' : '') + e.title
  }
  async function remove(e: Entry) {
    if (confirm('Remove this publication? Any built-in version will reappear.'))
      try {
        await api('remove', { kind: e.kind, id: e.id })
        await reload()
        tell('Removed')
      } catch (err) {
        tell((err as Error).message)
      }
  }
  return (
    <Page title="Ashemu Studio" lead={account.role === 'admin' ? 'Administrator' : 'Content Editor'}>
      <div className="buttons mb-7">
        {Object.entries({
          ...labels,
          ...(account.role === 'admin' ? { manage: 'Management' } : {}),
        }).map(([k, v]) => (
          <button
            className={'number ' + (tab === k ? 'selected' : '')}
            key={k}
            onClick={() => {
              select(k as typeof tab)
              search('')
            }}
          >
            {v}
          </button>
        ))}
      </div>
      {tab === 'manage' ? (
        <Management />
      ) : (
        <>
          <div className="filters">
            <Query value={term} set={search} />
            <button className="btn" onClick={() => edit(blank(tab, 'math'))}>
              <Plus size={17} />
              Add {tab}
            </button>
          </div>
          <p className="note mb-4">
            {tab === 'paper'
              ? 'Manage uploaded study notes, papers and marking schemes.'
              : 'Published edits replace the built-in version online.'}
          </p>
          <div className="stack">
            {items
              .filter((e) => title(e).toLowerCase().includes(term.toLowerCase()))
              .map((e) => (
                <div className="row" key={e.id}>
                  <b className="grow">{title(e)}</b>
                  <button className="link" onClick={() => edit(e)}>
                    Edit
                  </button>
                  {entries.some((x) => x.kind === tab && x.id === e.id) && (
                    <button className="link" onClick={() => remove(e)}>
                      Remove
                    </button>
                  )}
                </div>
              ))}
          </div>
          {item && (
            <Editor
              item={item}
              existing={items.some((entry) => entry.id === item.id)}
              close={() => edit(undefined)}
            />
          )}
        </>
      )}
    </Page>
  )
}
