import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { findPhysics, physicsPath } from './physics/model'
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calculator,
  ChartNoAxesCombined,
  ChevronRight,
  FlaskConical,
  Globe2,
  Landmark,
  Languages,
  Monitor,
  NotebookText,
  Search,
  Sprout,
  X,
} from 'lucide-react'
import { useApp } from './store'
import type { Subject } from './core'
import { booksFor } from './ol/notes'
import { chemistryPath, findChemistry, matchesChemistry } from './chemistry/model'
export const asset = (name: string) => import.meta.env.BASE_URL + name
export function Page({
  title,
  lead,
  children,
  action,
}: {
  title: string
  lead?: ReactNode
  children: ReactNode
  action?: ReactNode
}) {
  return (
    <section className="wrap page">
      <div className="heading">
        <div>
          <h1>{title}</h1>
          {lead && <p>{lead}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}
export function Modal({
  title,
  children,
  close,
  wide = false,
}: {
  title: string
  children: ReactNode
  close: () => void
  wide?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      className={wide ? 'wide' : ''}
    >
      <div className="between mb-5">
        <h2>{title}</h2>
        <button className="icon" aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  )
}
export function Choice({
  label,
  value,
  set,
  options,
  all,
}: {
  label: string
  value: string
  set: (x: string) => void
  options: (string | [string, string])[]
  all?: string
}) {
  const { t } = useApp()
  return (
    <select aria-label={label} value={value} onChange={(e) => set(e.target.value)}>
      {all && <option value="">{t(all)}</option>}
      {options.map((x) =>
        Array.isArray(x) ? (
          <option key={x[0]} value={x[0]}>
            {x[1]}
          </option>
        ) : (
          <option key={x} value={x}>
            {t(x)}
          </option>
        ),
      )}
    </select>
  )
}
export function SubjectChoice({
  value,
  set,
  all,
  items,
}: {
  value: string
  set: (x: string) => void
  all?: boolean
  items?: Subject[]
}) {
  const { subjects, t } = useApp()
  return (
    <Choice
      label={t('Subject')}
      all={all ? 'All subjects' : undefined}
      value={value}
      set={set}
      options={(items || subjects).map((s) => [s.id, s.level + ' · ' + s.name])}
    />
  )
}
export function Query({ value, set }: { value: string; set: (x: string) => void }) {
  const { t } = useApp()
  return (
    <label className="query">
      <Search size={19} />
      <input
        aria-label={t('Search')}
        placeholder={t('Search') + '…'}
        type="search"
        value={value}
        onChange={(e) => set(e.target.value)}
      />
    </label>
  )
}
export function Empty({ reset }: { reset?: () => void }) {
  const { t } = useApp()
  return (
    <div className="panel text-center">
      <h3>{t('No matches')}</h3>
      {reset && (
        <button className="link mt-3" onClick={reset}>
          {t('Reset filters')}
        </button>
      )}
    </div>
  )
}
const icons: Record<string, typeof Calculator> = {
  math: Calculator,
  science: FlaskConical,
  english: BookOpen,
  ict: Monitor,
  physics: Atom,
  history: Landmark,
  sinhala: Languages,
  geo: Globe2,
  econ: ChartNoAxesCombined,
  combined: Calculator,
  chem: FlaskConical,
  alict: Monitor,
  agri: Sprout,
}
export function SubjectIcon({ id }: { id: string }) {
  const Icon = icons[id] || NotebookText
  return (
    <span className={'symbol hue' + Math.max(0, Object.keys(icons).indexOf(id) % 6)}>
      <Icon />
    </span>
  )
}
export function SubjectCard({
  s,
  grade = '',
  query = '',
}: {
  s: Subject
  grade?: string
  query?: string
}) {
  const { lessons, t } = useApp()
  const count = lessons.filter((l) => l.subject === s.id && (!grade || l.grade === +grade)).length
  const notes =
    s.id === 'physics'
      ? findPhysics('', grade).length
      : s.id === 'chem'
        ? findChemistry('', grade).length
        : booksFor(s.id, grade).length
  return (
    <Link
      className="panel interactive course"
      to={
        s.id === 'chem' && query.trim() && matchesChemistry(query, grade)
          ? chemistryPath(undefined, query, grade)
          : s.id === 'physics' && query.trim() && findPhysics(query, grade).length
            ? physicsPath('', query, grade)
            : '/subject/' + s.id + (grade ? '?grade=' + grade : '')
      }
    >
      <SubjectIcon id={s.id} />
      <div>
        <small>
          {s.level} {s.stream && ' · ' + s.stream}
        </small>
        <h3>{s.name}</h3>
        <p>{s.intro}</p>
      </div>
      <span className="link mt-auto">
        {[
          count && count + ' ' + t('Lessons'),
          notes && notes + ' ' + t('Short notes'),
          s.id === 'agri' && t('Past Papers'),
        ]
          .filter(Boolean)
          .join(' · ')}{' '}
        <ArrowRight size={16} />
      </span>
    </Link>
  )
}
export function RowLink({
  to,
  title,
  sub,
  icon,
}: {
  to: string
  title: string
  sub?: string
  icon?: ReactNode
}) {
  return (
    <Link to={to} className="row interactive">
      {icon}
      <div className="grow">
        <h3>{title}</h3>
        <small>{sub}</small>
      </div>
      <ChevronRight size={18} />
    </Link>
  )
}
