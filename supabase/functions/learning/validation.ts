import { z } from 'zod'
import { subjects, lessons, exams } from '../../../src/courses.ts'
import { manual, learning, type Entry, type Progress, type Result } from '../../../src/core.ts'
export class Problem extends Error {
  status: number
  constructor(message: string, status = 400) {
    super(message)
    this.status = status
  }
}
export function check(value: unknown, message = 'Invalid request.', status = 400): asserts value {
  if (!value) throw new Problem(message, status)
}
export const key = z
  .string()
  .regex(/^[a-z0-9][a-z0-9-]{0,69}$/)
  .refine((v) => v !== 'constructor')
export const line = (n: number) => z.string().trim().min(1).max(n)
export const grade = z.int().min(10).max(13)
const time = z.int().min(0).max(9999999999999)
const date = z.union([z.iso.date(), z.literal('')])
export const message = z.object({ role: z.enum(['user', 'assistant']), content: line(8000) })
const manualMarks = z.record(z.string().regex(/^\d{1,2}$/), z.int().min(0).max(3))
export const marking = z.object({ id: z.uuid(), manual: manualMarks, feedback: line(1000) })
export function checkMarks(result: Result, marks: Record<number, number>) {
  const indexes = result.exam.questions.flatMap((q, i) =>
    manual(q) && result.answers[i].trim() ? [i] : [],
  )
  check(
    indexes.length > 0 &&
      indexes.length === Object.keys(marks).length &&
      indexes.every((i) => marks[i] != null),
    'Grade every written response.',
  )
}
const question = z
  .object({
    type: z.enum(['Choice', 'True / false', 'Short answer', 'Structured', 'Essay']),
    topic: line(160),
    prompt: line(1200),
    options: z.array(line(240)).min(2).max(6).optional(),
    answer: line(2400),
    why: line(2400),
  })
  .refine((q) => {
    if (q.type === 'Choice' || q.type === 'True / false')
      return (
        !!q.options &&
        q.options.includes(q.answer) &&
        new Set(q.options).size === q.options.length &&
        !q.options.some((v) => v.includes('|')) &&
        (q.type !== 'True / false' || JSON.stringify(q.options) === '["True","False"]')
      )
    return (
      !q.options &&
      (q.type !== 'Short answer' || q.answer.split('|').every((v) => v.trim() && v.length <= 150))
    )
  }, 'Check answer options and the correct answer.')
const named = { id: key, title: line(160) }
const exam = z.object({
  ...named,
  minutes: z.int().min(1).max(240),
  subject: key,
  date: date.optional(),
  questions: z.array(question).min(1).max(40),
})
export const publication = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('exam'), ...exam.shape }),
  z.object({
    kind: z.literal('lesson'),
    ...named,
    subject: key,
    grade,
    note: line(6000),
    example: line(2400),
    diagram: line(300),
  }),
  z.object({ kind: z.literal('post'), ...named, note: line(6000) }),
  z.object({
    kind: z.literal('subject'),
    id: key,
    name: line(90),
    level: z.enum(['A/L', 'O/L']),
    stream: z.string().trim().max(60),
    intro: line(700),
  }),
  z.object({
    kind: z.literal('paper'),
    ...named,
    subject: key,
    type: z.enum(['Past paper', 'Model paper', 'Marking scheme', 'Study notes']),
    year: z.string().regex(/^(19\d\d|20\d\d|2100)?$/),
    language: z.enum(['Sinhala', 'English', 'Tamil']),
    source: line(240),
    file: z.string().max(100),
  }),
])
export function validateEntry(e: Entry, entries: Entry[]) {
  check(JSON.stringify(e).length < 75000, 'Shorten this publication or split it into parts.')
  const all = [
    ...entries,
    ...subjects.map((x) => ({ ...x, kind: 'subject' as const })),
    ...lessons.map((x) => ({ ...x, kind: 'lesson' as const })),
    ...exams.map((x) => ({ ...x, kind: 'exam' as const })),
  ]
  const original = all.find((x) => x.kind === e.kind && x.id === e.id)
  check(original || z.uuid().safeParse(e.id).success)
  if (e.kind === 'subject') {
    check(!!e.stream === (e.level === 'A/L'), 'A/L subjects need a stream.')
    check(
      original?.kind !== 'subject' || original.level === e.level,
      'Create a separate subject for a different level.',
    )
  }
  if ('subject' in e) {
    const s = all.find((x) => x.kind === 'subject' && x.id === e.subject)
    check(s?.kind === 'subject', 'Choose a published subject.')
    check(e.kind !== 'lesson' || (s.level === 'O/L') === e.grade < 12, 'Choose a matching grade.')
    if (original && 'subject' in original)
      check(original.subject === e.subject, 'Create a separate publication for a different subject.')
  }
  if (e.kind === 'paper') check(e.type !== 'Past paper' || e.year, 'Add the examination year.')
  return original
}
const draft = z.object({
  exam,
  start: time,
  index: z.int().min(0),
  answers: z.array(z.string().max(2400)).max(40),
})
const result = draft.extend({
  id: z.uuid(),
  end: time,
  manual: manualMarks,
  feedback: z.string().max(1000).optional(),
})
const profile = z.object({
  name: line(28),
  grade,
  stream: line(60),
  subjects: z.array(key).max(100),
  target: z.int().min(5).max(180),
  deadline: date,
  share: z.boolean(),
})
const progress = z.object({
  profile,
  done: z.record(key, time),
  results: z.array(result).max(60),
  drafts: z.record(key, draft),
  tasks: z
    .array(
      z.object({
        id: z.uuid(),
        subject: key,
        date: z.iso.date(),
        time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
        goal: line(120),
        done: z.boolean(),
        minutes: z.int().min(1).max(180),
      }),
    )
    .max(1000),
  sessions: z
    .array(z.object({ date: z.iso.date(), seconds: z.int().min(0).max(3600), subject: key }))
    .max(5000),
  timer: z.object({ subject: key, start: time }).optional(),
  chat: z.array(message).max(40),
})
export const snapshot = z.object({ progress, revision: z.int().min(0) })
// Keep the published questions and immutable submitted work even when a quiz is subsequently edited.
export function reconcile(
  p: Progress,
  prev: Progress | null,
  entries: Entry[],
  reviews: Pick<Result, 'id' | 'manual' | 'feedback'>[],
) {
  const published = [...entries.filter((e) => e.kind === 'exam'), ...exams]
  const done = new Set([...lessons, ...entries.filter((e) => e.kind === 'lesson')].map((x) => x.id))
  check(
    Object.keys(p.done).every((k) => done.has(k) || prev?.done[k]),
    'Unknown lesson.',
  )
  check(new Set(p.results.map((r) => r.id)).size === p.results.length)
  for (const [k, d] of Object.entries(p.drafts)) check(d.exam.id === k)
  for (const d of [...Object.values(p.drafts), ...p.results]) {
    const past = 'id' in d ? prev?.results.find((r) => r.id === d.id) : undefined
    const original =
      past?.exam || prev?.drafts[d.exam.id]?.exam || published.find((x) => x.id === d.exam.id)
    check(
      original && original.questions.length === d.answers.length && d.index < d.answers.length,
      'The examination changed. Reload the page.',
      409,
    )
    d.exam = original
    if ('id' in d) {
      if (past) Object.assign(d, past)
      const review = reviews.find((r) => r.id === d.id)
      Object.assign(d, { manual: review?.manual || {}, feedback: review?.feedback })
    }
  }
  check(
    new TextEncoder().encode(JSON.stringify(p)).length < 2000000,
    'Progress storage is full. Clear older tasks or tutor history.',
    413,
  )
  return { progress: p, points: learning(p).points, share: p.profile.share }
}
export function readPDF(encoded: string) {
  check(encoded.length < 5592410, 'PDF is too large.')
  let raw: string
  try {
    raw = atob(encoded)
  } catch {
    throw new Problem('Invalid PDF encoding.')
  }
  check(
    raw.length <= 4194304 && /^%PDF-\d\.\d/.test(raw) && /%%EOF\s*$/.test(raw),
    'Only complete PDF documents are supported.',
  )
  const decoded = raw.replace(/#([a-fA-F\d]{2})/g, (_, v) => String.fromCharCode(parseInt(v, 16)))
  check(
    !/\/(?:JavaScript|JS|Launch|OpenAction|AA|RichMedia|EmbeddedFile|Encrypt|XFA|SubmitForm|ImportData|GoToR|AcroForm)\b/i.test(
      decoded,
    ),
    'Export a plain PDF without scripts, forms, attachments or encryption.',
  )
  return Uint8Array.from(raw, (c) => c.charCodeAt(0))
}
