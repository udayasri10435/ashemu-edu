import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  FileText,
  GraduationCap,
  Megaphone,
  Star,
  Trophy,
} from 'lucide-react'
import { useApp } from './store'
import { asset, SubjectIcon, RowLink } from './ui'
import { day, learning } from './core'
import { readingSubjects } from './ol/notes'
export const shortcuts = [
  ['ol', 'books', 'O/L Education', 'Grades 10 & 11'],
  ['al', 'atom', 'A/L Education', 'Grades 12 & 13'],
  ['papers', 'paper', 'Past Papers', 'Papers & answers'],
  ['exams', 'timer', 'Online Exams', 'Test your skills'],
]
export function Shortcuts({ levels = false }: { levels?: boolean }) {
  const { t } = useApp()
  return (
    <div className={'quick ' + (levels ? 'levels' : '')}>
      {shortcuts.slice(0, levels ? 2 : 4).map(([to, img, title, sub]) => (
        <Link key={to} to={'/' + to}>
          <img src={asset(img + '.webp')} alt="" />
          <div>
            <h3>{t(title)}</h3>
            <p>{t(sub)}</p>
          </div>
          <ChevronRight className="ml-auto" size={20} />
        </Link>
      ))}
    </div>
  )
}
function HeroArt() {
  return (
    <div className="art" aria-hidden="true">
      <svg className="doodles" viewBox="0 0 740 560" fill="none">
        <g stroke="#3988f8" strokeWidth="2.3" strokeLinecap="round" opacity=".69" strokeDasharray="7 8">
          <path d="M19 338C-29 269 150 205 96 146C46 101 27 225 137 172" />
          <path d="M586 325C775 229 780 410 682 388C619 373 748 307 787 254" />
        </g>
        <g stroke="#318aff" opacity=".55" strokeWidth="3.6" strokeLinecap="round">
          <path d="m232 93-7-22m-10 28-19-17m11 33-21-3M556 78l13-24m-1 37 26-13" />
        </g>
        <g fill="#ffb928">
          <path d="M128 257q4 19 18 20-15 4-18 21-2-17-18-21 15-2 18-20M644 218q3 16 16 17-13 3-16 17-3-14-16-17 13-1 16-17" />
        </g>
        <path
          fill="white"
          d="M30 30q3 16 16 17-13 3-16 17-3-14-16-17 13-1 16-17M711 149q3 14 13 15-11 2-13 14-2-12-14-14 11-1 14-15"
        />
        <g stroke="#5599f4" opacity=".7" strokeWidth="3.1" transform="translate(656 295) rotate(20)">
          <ellipse rx="42" ry="15" />
          <ellipse rx="42" ry="15" transform="rotate(60)" />
          <ellipse rx="42" ry="15" transform="rotate(-60)" />
          <circle r="4" fill="#5599f4" />
        </g>
        <g
          transform="translate(26 350) rotate(-13)"
          stroke="#398ffc"
          strokeWidth="3"
          strokeLinejoin="round"
          opacity=".7"
        >
          <path d="m0 0 101-27L50 39 38 16Z" fill="#fff" />
          <path d="m38 16 63-43-48 43-3 23" fill="#8dd4ff" />
        </g>
      </svg>
      <img src={asset('hat.webp')} className="hat" alt="" />
      <img src={asset('pencil.webp')} className="pencil" alt="" />
      <img
        className="students"
        width="1300"
        height="1040"
        fetchPriority="high"
        src={asset('students.webp')}
        alt=""
      />
    </div>
  )
}
export function Home() {
  const { t, subjects, lessons, exams, posts, p, subject } = useApp()
  const upcoming = exams.filter((x) => x.date && x.date >= day())
  const { points } = learning(p)
  return (
    <>
      <section className="hero">
        <div className="wrap relative">
          <div className="copy">
            <div className="tag">
              <GraduationCap size={20} strokeWidth={2.3} />
              {t('Learn Today. Lead Tomorrow.')}
            </div>
            <h1>
              {t('Your Education.')}
              <br />
              {t('Your Future.')}
              <br />
              <span>
                {t('Your Success.')}
                <svg viewBox="0 0 260 15" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 12Q114 -10 256 9Q262 11 255 13Q124 3 5 15Q-1 15 2 12" fill="#15c2f6" />
                </svg>
              </span>
            </h1>
            <p>
              {t(
                'Everything you need to achieve your academic goals. Learn smarter, practise harder and prepare for your future with Ashemu.',
              )}
            </p>
            <div className="buttons">
              <Link to="/learn" className="btn">
                {t('Start Learning')} <ArrowRight size={20} />
              </Link>
              <Link to="/levels" className="btn outline">
                <BookOpen size={20} />
                {t('Explore O/L and A/L')}
              </Link>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>
      <div className="wrap home">
        <Shortcuts />
        <section className="popular">
          <div className="between">
            <h2>{t('Popular Subjects')}</h2>
            <Link className="link" to="/learn">
              {t('View all subjects')} <ArrowRight size={17} />
            </Link>
          </div>
          <div className="popular-grid">
            {['math', 'science', 'english', 'ict', 'physics', 'history'].map((id) => (
              <Link to={'/subject/' + id} key={id} className="interactive">
                <SubjectIcon id={id} />
                <strong>{subject(id).name}</strong>
                <small>{subject(id).level}</small>
              </Link>
            ))}
          </div>
        </section>
        <div className="twocol">
          <section>
            <h2>{t('Study Resources')}</h2>
            <div className="stack">
              {['math-10', 'science-11', 'physics-12']
                .map((id) => lessons.find((l) => l.id === id)!)
                .map((l) => (
                  <RowLink
                    key={l.id}
                    icon={<FileText />}
                    title={l.title}
                    to={'/lesson/' + l.id}
                    sub={subject(l.subject).name + ' · ' + t('Grade') + ' ' + l.grade}
                  />
                ))}
            </div>
          </section>
          <section>
            <h2>{t('Upcoming Exams')}</h2>
            <div className="stack">
              {upcoming.map((e) => (
                <RowLink
                  icon={<CalendarDays />}
                  key={e.id}
                  to={'/exam/' + e.id}
                  title={e.title}
                  sub={e.date}
                />
              ))}
              <RowLink
                icon={<CalendarDays />}
                title={p.profile.deadline || t('Set your exam date')}
                sub={t('Study Planner')}
                to="/planner"
              />
              <RowLink
                icon={<Star />}
                title={t('Practise at your own pace')}
                sub={t('Online Exams')}
                to="/exams"
              />
              <a
                className="row interactive"
                href="https://www.doenets.lk/examcalendar"
                target="_blank"
                rel="noreferrer"
              >
                <CalendarDays />
                <div className="grow">
                  <h3>{t('Official examination calendar')}</h3>
                  <small>Department of Examinations, Sri Lanka</small>
                </div>
                <ArrowRight />
              </a>
            </div>
          </section>
          <section className="panel">
            <h3>
              <Trophy /> {t('Achievements')}
            </h3>
            <p className="my-4">
              You have {points} points. Complete a lesson to earn 10 points, or practise a quiz to unlock
              a badge.
            </p>
            <Link className="link" to="/dashboard">
              {t('Dashboard')} <ArrowRight size={16} />
            </Link>
          </section>
          <section className="panel">
            <h3>
              <Megaphone /> {t('Announcements')}
            </h3>
            {posts.length ? (
              posts.map((n) => (
                <div key={n.id} className="mt-4">
                  <b>{n.title}</b>
                  <p>{n.note}</p>
                </div>
              ))
            ) : (
              <p className="mt-4">
                Revision sheets, model papers and marking guides are available in the{' '}
                <Link className="link" to="/resources">
                  study library
                </Link>
                .
              </p>
            )}
          </section>
        </div>
        <div className="stats">
          {[
            [subjects.length + readingSubjects.length, 'All subjects'],
            [lessons.length, 'Lessons'],
            [exams.length, 'Online Exams'],
          ].map(([n, label]) => (
            <span key={label}>
              <strong>{n}</strong>
              {t(String(label))}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
