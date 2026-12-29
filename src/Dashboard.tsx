import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Award, CalendarDays, UserRound } from 'lucide-react'
import { useApp } from './store'
import { bySubject, learning, day, shift, score, dateText, type Profile } from './core'
import { api } from './api'
import { Choice, Page, Modal, RowLink } from './ui'
export function Preferences({ close }: { close: () => void }) {
  const { p, subjects, update, t, account } = useApp()
  const [form, edit] = useState({ ...p.profile })
  function set(data: Partial<Profile>) {
    edit({ ...form, ...data })
  }
  const al = form.grade >= 12
  return (
    <Modal close={close} title={t('Edit profile')}>
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault()
          update({ profile: form })
          close()
        }}
      >
        <label>
          {t('Nickname')}
          <input
            required
            maxLength={28}
            pattern=".*\S.*"
            value={form.name}
            onChange={(e) => set({ name: e.target.value })}
          />
        </label>
        <label>
          {t('Grade')}
          <Choice
            label="Grade"
            options={['10', '11', '12', '13'].map((g) => [g, (+g < 12 ? 'O/L' : 'A/L') + ' · ' + g])}
            value={String(form.grade)}
            set={(n) => set({ grade: +n, subjects: +n >= 12 === al ? form.subjects : [] })}
          />
        </label>
        {al && (
          <label>
            {t('Stream')}
            <Choice
              label="Stream"
              options={[...new Set(subjects.map((s) => s.stream).filter(Boolean))]}
              value={form.stream}
              set={(stream) => set({ stream, subjects: [] })}
            />
          </label>
        )}
        <fieldset>
          <legend>{t('Subject')}</legend>
          <div className="flex gap-2 flex-wrap mt-2">
            {subjects
              .filter((s) => (al ? s.stream === form.stream : s.level === 'O/L'))
              .map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={form.subjects.includes(s.id)}
                  className={'number ' + (form.subjects.includes(s.id) ? 'selected' : '')}
                  onClick={() =>
                    set({
                      subjects: form.subjects.includes(s.id)
                        ? form.subjects.filter((x) => x !== s.id)
                        : [...form.subjects, s.id],
                    })
                  }
                >
                  {s.name}
                </button>
              ))}
          </div>
        </fieldset>
        <label>
          {t('Daily target')} (minutes)
          <input
            type="number"
            required
            min={5}
            max={180}
            value={form.target || ''}
            onChange={(e) => set({ target: +e.target.value })}
          />
        </label>
        <label>
          {t('Exam date')}
          <input type="date" value={form.deadline} onChange={(e) => set({ deadline: e.target.value })} />
        </label>
        {account && (
          <label className="option">
            <input
              type="checkbox"
              checked={form.share}
              onChange={(e) => set({ share: e.target.checked })}
            />
            Share points on the anonymous leaderboard
          </label>
        )}
        <button className="btn">{t('Save')}</button>
      </form>
    </Modal>
  )
}
export default function Dashboard() {
  const { p, subject, subjects, lessons, t, lang, account, logout, flush, tell, sync } = useApp()
  const [editing, edit] = useState(false),
    [board, rank] = useState<{ alias: string; points: number }[]>([]),
    [clear, ask] = useState(false)
  const { points, streak } = learning(p),
    profile = p.profile
  useEffect(() => {
    let active = true
    if (account)
      flush()
        .then(() => {
          if (active)
            return api<typeof board>('board').then((data) => {
              if (active) rank(data)
            })
        })
        .catch((e) => {
          if (active) tell(e.message)
        })
    return () => {
      active = false
    }
  }, [account, profile.share, points])
  const recorded = new Set([
    ...profile.subjects,
    ...p.results.map((r) => r.exam.subject),
    ...lessons.filter((l) => p.done[l.id]).map((l) => l.subject),
  ])
  const recommended = lessons.filter(
    (l) =>
      !p.done[l.id] &&
      l.grade === profile.grade &&
      (!profile.subjects.length || profile.subjects.includes(l.subject)) &&
      (!l.subject ||
        l.grade < 12 ||
        subjects.find((x) => x.id === l.subject)?.stream === profile.stream),
  )
  const badges = [
    ...(Object.keys(p.done).length ? ['First lesson'] : []),
    ...(p.results.some((r) => score(r).percent >= 50) ? ['Quiz explorer'] : []),
    ...(p.results.some((r) => score(r).percent === 100) ? ['Full marks'] : []),
    ...(streak >= 3 ? ['Three study days'] : []),
    ...subjects
      .filter(
        (s) => bySubject(lessons, s.id).length && bySubject(lessons, s.id).every((l) => p.done[l.id]),
      )
      .map((s) => s.name + ' · lessons complete'),
  ]
  const activity = [
    ...Object.entries(p.done).map(([id, time]) => ({
      time,
      label: lessons.find((l) => l.id === id)?.title || 'Lesson',
      to: '/lesson/' + id,
    })),
    ...p.results.map((r) => ({ time: r.end, label: r.exam.title, to: '/review/' + r.id })),
  ].sort((a, b) => b.time - a.time)
  const minutes = (d: string) =>
    Math.round(p.sessions.reduce((a, b) => a + (b.date === d ? b.seconds : 0), 0) / 60)
  return (
    <Page
      title={t('Dashboard')}
      lead={
        profile.name +
        ' · ' +
        (profile.grade < 12 ? 'O/L' : 'A/L · ' + profile.stream) +
        ' · ' +
        t('Grade') +
        ' ' +
        profile.grade
      }
      action={
        <div className="buttons">
          <button className="btn outline" onClick={() => edit(true)}>
            <UserRound size={17} />
            {t('Edit profile')}
          </button>
          <Link className="btn" to="/planner">
            <CalendarDays size={17} />
            {t('Study Planner')}
          </Link>
        </div>
      }
    >
      {!account && (
        <div className="notice mb-5">
          Guest progress stays in this browser. Use a nickname on shared devices.{' '}
          <button onClick={() => ask(true)} className="link">
            {t('Clear guest data')}
          </button>
        </div>
      )}
      {account && (
        <div className="buttons mb-5">
          {account.studentId && (
            <span className="note">
              {t('Student ID')} · <b>{account.studentId}</b>
            </span>
          )}
          <span className="note" role="status">
            {sync === 'saved'
              ? 'Progress synced'
              : sync === 'saving'
                ? 'Saving to cloud…'
                : 'Unsaved changes'}
          </span>
          {account.role !== 'student' && (
            <Link className="link" to="/admin">
              Open Studio
            </Link>
          )}
          <button className="link" onClick={logout}>
            {t('Sign out')}
          </button>
        </div>
      )}
      {profile.subjects.length > 0 && (
        <div className="buttons mb-5">
          {profile.subjects.map((id) => (
            <Link className="chip" key={id} to={'/subject/' + id}>
              {subject(id).name}
            </Link>
          ))}
        </div>
      )}
      <div className="stats">
        <span>
          <strong>{Object.keys(p.done).length}</strong>
          {t('Completed lessons')}
        </span>
        <span>
          <strong>{points}</strong>
          {t('Learning points')}
        </span>
        <span>
          <strong>{streak}</strong>
          {t('Day streak')}
        </span>
        <span>
          <strong>
            {minutes(day())}/{profile.target}
          </strong>
          {t('Daily target')} · min
        </span>
      </div>
      <div className="twocol mt-7">
        <div className="panel stack">
          <h2>{t('Study time')}</h2>
          <div className="chart">
            {Array.from({ length: 7 }, (_, i) => {
              const d = shift(day(), i - 6),
                n = minutes(d)
              return (
                <div key={d}>
                  <small>{n}m</small>
                  <span style={{ height: Math.min(100, (n / profile.target) * 100) + 2 }} />
                  {new Date(d + 'T12:00').toLocaleDateString(lang, {
                    weekday: lang === 'en' ? 'short' : 'narrow',
                  })}
                </div>
              )
            })}
          </div>
          <p className="note">
            Minutes logged toward your daily target over seven days. Take breaks and study at your own
            pace.
          </p>
        </div>
        <div className="panel stack">
          <h2>{t('Subject performance')}</h2>
          {!recorded.size && (
            <p>Choose subjects in your profile or complete an activity to see progress.</p>
          )}
          {[...recorded].map((id) => {
            const items = bySubject(lessons, id),
              results = p.results.filter((r) => r.exam.subject === id && !score(r).pending),
              done = items.filter((l) => p.done[l.id]).length,
              avg = results.length
                ? Math.round(results.reduce((a, b) => a + score(b).percent, 0) / results.length)
                : null
            return (
              <div key={id}>
                <b>{subject(id).name}</b>
                <p className="note">
                  {done}/{items.length} lessons ·{' '}
                  {avg === null ? 'No graded attempts' : avg + '% mean score'}
                </p>
                <progress aria-label="Lessons completed" value={done} max={items.length || 1} />
                {avg !== null && (
                  <progress className="green" aria-label="Average mark" value={avg} max="100" />
                )}
              </div>
            )
          })}
        </div>
        <section className="stack">
          <h2>{t('Recommended lessons')}</h2>
          {recommended.slice(0, 3).map((l) => (
            <RowLink to={'/lesson/' + l.id} title={l.title} sub={subject(l.subject).name} key={l.id} />
          ))}
          {!recommended.length && (
            <Link className="link" to="/learn">
              {t('Explore more subjects')}
            </Link>
          )}
        </section>
        <section className="stack">
          <h2>{t('Results')}</h2>
          {!p.results.length && !Object.keys(p.drafts).length && (
            <RowLink to="/exams" title={t('Take your first quiz')} />
          )}
          {Object.values(p.drafts).map((d) => (
            <RowLink
              key={d.exam.id}
              to={'/exam/' + d.exam.id}
              title={d.exam.title}
              sub={t('Resume attempt')}
            />
          ))}
          <div className="stack max-h-80 overflow-auto">
            {p.results.map((r) => (
              <RowLink
                key={r.id}
                to={'/review/' + r.id}
                title={r.exam.title}
                sub={
                  dateText(r.end) +
                  ' · ' +
                  score(r).percent +
                  '%' +
                  (score(r).pending ? ' · Pending' : '')
                }
              />
            ))}
          </div>
        </section>
        <section className="panel stack">
          <h2>{t('Achievements')}</h2>
          {badges.length ? (
            badges.map((b) => (
              <h3 key={b}>
                <Award />
                {b}
              </h3>
            ))
          ) : (
            <p>Complete your first lesson to earn a badge.</p>
          )}
          <h3>{t('Leaderboard')}</h3>
          <p className="note">Personal bests count once per quiz. Sharing is optional.</p>
          {account ? (
            board.length ? (
              board.map((b) => (
                <div className="between" key={b.alias}>
                  {b.alias}
                  <b>{b.points}</b>
                </div>
              ))
            ) : (
              <p>No shared scores yet.</p>
            )
          ) : (
            <p>Sign in to view the anonymous leaderboard.</p>
          )}
        </section>
        <section className="panel stack">
          <h2>{t('Recent activity')}</h2>
          {!activity.length && <p>Completed lessons and exams will appear here.</p>}
          {activity.slice(0, 5).map((a) => (
            <Link className="between" key={a.time} to={a.to}>
              {a.label}
              <small>{dateText(a.time)}</small>
            </Link>
          ))}
        </section>
      </div>
      {editing && <Preferences close={() => edit(false)} />}
      {clear && (
        <Modal title="Clear this browser’s progress?" close={() => ask(false)}>
          <p>Guest results, tasks, lessons and drafts will be removed.</p>
          <button
            className="btn mt-5"
            onClick={() => {
              localStorage.removeItem('ashemu-guest-v1')
              location.reload()
            }}
          >
            {t('Clear guest data')}
          </button>
        </Modal>
      )}
    </Page>
  )
}
