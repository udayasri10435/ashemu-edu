export type Level = 'O/L' | 'A/L'
export type Role = 'student' | 'editor' | 'admin'
export type Subject = { id: string; name: string; level: Level; stream: string; intro: string }
export type Lesson = {
  id: string
  subject: string
  grade: number
  title: string
  note: string
  example: string
  diagram: string
  pdf?: string
}
export type Question = {
  type: 'Choice' | 'True / false' | 'Short answer' | 'Structured' | 'Essay'
  prompt: string
  options?: string[]
  answer: string
  why: string
  topic: string
}
export type Exam = {
  id: string
  title: string
  subject: string
  minutes: number
  questions: Question[]
  date?: string
}
export type Draft = { exam: Exam; start: number; index: number; answers: string[] }
export type Result = Draft & {
  id: string
  end: number
  manual: Record<number, number>
  feedback?: string
}
export type Paper = {
  id: string
  title: string
  subject: string
  year: string
  language: string
  type: 'Past paper' | 'Model paper' | 'Marking scheme' | 'Study notes'
  file: string
  source: string
}
export type Post = { id: string; title: string; note: string }
export type Entry =
  | ({ kind: 'subject' } & Subject)
  | ({ kind: 'lesson' } & Lesson)
  | ({ kind: 'exam' } & Exam)
  | ({ kind: 'paper' } & Paper)
  | ({ kind: 'post' } & Post)
export type Task = {
  id: string
  subject: string
  date: string
  time: string
  goal: string
  done: boolean
  minutes: number
}
export type Message = { role: 'user' | 'assistant'; content: string }
export type Profile = {
  name: string
  grade: number
  stream: string
  subjects: string[]
  target: number
  deadline: string
  share: boolean
}
export type Progress = {
  profile: Profile
  done: Record<string, number>
  results: Result[]
  tasks: Task[]
  drafts: Record<string, Draft>
  sessions: { date: string; seconds: number; subject: string }[]
  chat: Message[]
  timer?: { subject: string; start: number }
}
export const initial = (): Progress => ({
  profile: {
    name: 'Learner',
    grade: 10,
    stream: 'Science',
    subjects: [],
    target: 30,
    deadline: '',
    share: false,
  },
  done: {},
  results: [],
  tasks: [],
  drafts: {},
  sessions: [],
  chat: [],
})
export const manual = (q: Question) => ['Structured', 'Essay'].includes(q.type)
export const maxMarks = (q: Question) => (manual(q) ? 3 : 1)
const normal = (s: string) => s.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ')
export function marks(r: Result, i: number) {
  const q = r.exam.questions[i]
  if (!r.answers[i]?.trim()) return 0
  return manual(q)
    ? r.manual[i]
    : Number(q.answer.split('|').some((a) => normal(a) === normal(r.answers[i])))
}
export function score(r: Result) {
  const values = r.exam.questions.map((_, i) => marks(r, i))
  const total = r.exam.questions.reduce((s, q) => s + maxMarks(q), 0)
  const earned = values.reduce((a, b) => a + (b ?? 0), 0)
  const correct = values.filter((v, i) => v === maxMarks(r.exam.questions[i])).length
  const pending = values.filter((v) => v === undefined).length
  const incorrect = values.filter((v) => v === 0).length
  const weak = [
    ...new Set(r.exam.questions.filter((q, i) => values[i] < maxMarks(q)).map((q) => q.topic)),
  ]
  return {
    values,
    earned,
    total,
    correct,
    incorrect,
    pending,
    weak,
    percent: Math.round((100 * earned) / total),
  }
}
export function day(time = new Date()) {
  return [
    time.getFullYear(),
    String(time.getMonth() + 1).padStart(2, '0'),
    String(time.getDate()).padStart(2, '0'),
  ].join('-')
}
export function shift(date: string, n: number) {
  const d = new Date(date + 'T12:00:00')
  d.setDate(d.getDate() + n)
  return day(d)
}
export function seconds(t: number) {
  return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0')
}
export function learning(p: Progress) {
  const days = new Set(
    [...Object.values(p.done), ...p.results.map((r) => r.end)]
      .map((t) => day(new Date(t)))
      .concat(p.sessions.filter((s) => s.seconds >= 60).map((s) => s.date)),
  )
  let streak = 0,
    d = days.has(day()) ? day() : shift(day(), -1)
  while (days.has(d)) {
    streak++
    d = shift(d, -1)
  }
  const best = new Map<string, number>()
  for (const r of p.results) {
    const s = score(r)
    best.set(
      r.exam.id,
      Math.max(best.get(r.exam.id) || 0, s.percent === 100 ? 20 : s.percent >= 50 ? 10 : 0),
    )
  }
  const points = Object.keys(p.done).length * 10 + [...best.values()].reduce((a, b) => a + b, 0)
  return { streak, points, days }
}
export const id = () => crypto.randomUUID()
export const dateText = (ms: number) =>
  new Date(ms).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
export const bySubject = <T extends { subject: string }>(items: T[], subject: string) =>
  items.filter((x) => x.subject === subject)
