import { useState, useEffect } from 'react'
import {
  Plus,
  Play,
  Square,
  CalendarPlus,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useApp } from './store'
import { day, shift, seconds, id, type Task } from './core'
import { Modal, Page, SubjectChoice } from './ui'
function reminder(task: Task, subject: string) {
  const start = task.date.replaceAll('-', '') + 'T' + task.time.replace(':', '') + '00'
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ashemu Studio//Revision//EN',
    'BEGIN:VEVENT',
    'UID:' + task.id + '@ashemu',
    'DTSTAMP:' + stamp,
    'DTSTART:' + start,
    'DURATION:PT' + task.minutes + 'M',
    'SUMMARY:' +
      ('Revise ' + subject + ' - ' + task.goal).replace(/[\r\n]/g, ' ').replace(/[\\;,]/g, '\\$&'),
    'BEGIN:VALARM',
    'TRIGGER:-PT10M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Study reminder',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar' }))
  a.download = 'revision.ics'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 3000)
}
export default function Planner() {
  const { p, update, subject, t, tell, lang } = useApp()
  const [date, change] = useState(day()),
    [task, edit] = useState<Task>(),
    [sub, set] = useState(p.profile.subjects[0] || 'math'),
    [now, tick] = useState(Date.now)
  const deadline = p.profile.deadline,
    week = shift(date, -((new Date(date + 'T12:00').getDay() + 6) % 7))
  const tasks = p.tasks.filter((x) => x.date === date).sort((a, b) => a.time.localeCompare(b.time))
  useEffect(() => {
    if (!p.timer) return
    const i = setInterval(() => tick(Date.now()), 1000)
    return () => clearInterval(i)
  }, [p.timer])
  function session() {
    if (!p.timer) {
      const start = Date.now()
      tick(start)
      update({ timer: { subject: sub, start } })
      return
    }
    const elapsed = Math.max(0, Math.min(Math.round((Date.now() - p.timer.start) / 1000), 3600))
    update({
      timer: undefined,
      sessions: [
        ...p.sessions.slice(-4999),
        { seconds: elapsed, subject: p.timer.subject, date: day() },
      ],
    })
    tell('Session saved · ' + seconds(elapsed))
  }
  function save(item: Task) {
    update({ tasks: [...p.tasks.filter((x) => x.id !== item.id), item] })
  }
  return (
    <Page
      title={t('Study Planner')}
      lead={t('Schedule revision, download reminders and log focused study time.')}
      action={
        <button
          className="btn"
          onClick={() =>
            edit({ id: id(), subject: sub, date, time: '16:00', goal: '', done: false, minutes: 25 })
          }
        >
          <Plus size={18} />
          {t('Add task')}
        </button>
      }
    >
      <div className="twocol">
        <section className="panel stack">
          <h3>{t('Exam countdown')}</h3>
          <input
            type="date"
            aria-label="Exam date"
            value={deadline}
            onChange={(e) => update({ profile: { ...p.profile, deadline: e.target.value } })}
          />
          <p>
            {deadline
              ? Math.round((Date.parse(deadline) - Date.parse(day())) / 86400000) + ' days from today'
              : t('Choose your exam date.')}
          </p>
        </section>
        <section className="panel stack">
          <h3>
            {t('Study session')}{' '}
            {p.timer && seconds(Math.max(0, Math.floor((now - p.timer.start) / 1000)))}
          </h3>
          {p.timer ? (
            <p>{subject(p.timer.subject).name} · Sessions count up to 60 minutes.</p>
          ) : (
            <SubjectChoice value={sub} set={set} />
          )}
          <button className="link" onClick={session}>
            {p.timer ? (
              <>
                <Square size={16} />
                {t('Stop & save')}
              </>
            ) : (
              <>
                <Play size={16} />
                {t('Start session')}
              </>
            )}
          </button>
        </section>
      </div>
      <section className="panel mt-7 stack">
        <div className="between flex-wrap">
          <h2>
            {new Date(date + 'T12:00').toLocaleDateString(lang, { month: 'long', year: 'numeric' })}
          </h2>
          <div className="buttons">
            <button className="icon" aria-label="Previous week" onClick={() => change(shift(date, -7))}>
              <ChevronLeft />
            </button>
            <button className="link" onClick={() => change(day())}>
              {t('Today')}
            </button>
            <button className="icon" aria-label="Next week" onClick={() => change(shift(date, 7))}>
              <ChevronRight />
            </button>
          </div>
        </div>
        <div className="week">
          {Array.from({ length: 7 }, (_, i) => {
            const d = shift(week, i),
              n = p.tasks.filter((x) => x.date === d && !x.done).length
            return (
              <button
                key={d}
                className={'number ' + (date === d ? 'selected' : '')}
                onClick={() => change(d)}
              >
                {new Date(d + 'T12:00').toLocaleDateString(lang, {
                  weekday: lang === 'en' ? 'short' : 'narrow',
                })}
                <br />
                {d.slice(-2)}
                {n ? ' •' : ''}
              </button>
            )
          })}
        </div>
        <h3>
          {tasks.filter((x) => !x.done).length} {t('pending')} · {tasks.filter((x) => x.done).length}{' '}
          {t('completed')}
        </h3>
        {!tasks.length && <p>{t('No sessions planned for this day.')}</p>}
        {tasks.map((x) => (
          <div key={x.id} className="row">
            <input
              aria-label={'Complete ' + x.goal}
              type="checkbox"
              checked={x.done}
              onChange={() => save({ ...x, done: !x.done })}
            />
            <div className="grow">
              <b className={x.done ? 'line-through' : ''}>{x.goal}</b>
              <p>
                {x.time} · {subject(x.subject).name} · {x.minutes} min
              </p>
            </div>
            <div className="buttons">
              <button className="link" onClick={() => reminder(x, subject(x.subject).name)}>
                <CalendarPlus size={17} /> {t('Reminder')}
              </button>
              <button aria-label="Edit task" className="icon" onClick={() => edit(x)}>
                <Pencil size={17} />
              </button>
              <button
                aria-label="Delete task"
                className="icon"
                onClick={() => {
                  if (confirm('Delete this task?'))
                    update({ tasks: p.tasks.filter((y) => y.id !== x.id) })
                }}
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>
        ))}
        <small>Import a reminder into your calendar for a 10-minute alert before revision.</small>
      </section>
      {task && (
        <Modal title={t('Study task')} close={() => edit(undefined)}>
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault()
              save(task)
              change(task.date)
              edit(undefined)
            }}
          >
            <SubjectChoice value={task.subject} set={(subject) => edit({ ...task, subject })} />
            <label>
              {t('Goal')}
              <input
                required
                pattern=".*\S.*"
                maxLength={120}
                value={task.goal}
                onChange={(e) => edit({ ...task, goal: e.target.value })}
              />
            </label>
            <label>
              {t('Date')}
              <input
                required
                type="date"
                value={task.date}
                onChange={(e) => edit({ ...task, date: e.target.value })}
              />
            </label>
            <label>
              {t('Time')}
              <input
                required
                type="time"
                value={task.time}
                onChange={(e) => edit({ ...task, time: e.target.value })}
              />
            </label>
            <label>
              {t('Minutes')}
              <input
                required
                type="number"
                min={1}
                max={180}
                value={task.minutes || ''}
                onChange={(e) => edit({ ...task, minutes: +e.target.value })}
              />
            </label>
            <button className="btn">{t('Save')}</button>
          </form>
        </Modal>
      )}
    </Page>
  )
}
