import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { PDFDocument } from 'pdf-lib'
import { initial, manual, score, learning, day, shift } from '../src/core.ts'
import { papers } from '../src/library.ts'
import { subjects, lessons, exams } from '../src/courses.ts'
import {
  publication,
  readPDF,
  validateEntry,
  reconcile,
  snapshot,
  checkMarks,
} from '../supabase/functions/learning/validation.ts'
function attempt(exam) {
  return {
    id: crypto.randomUUID(),
    start: Date.now(),
    end: Date.now() + 1000,
    index: 0,
    manual: {},
    exam,
    answers: exam.questions.map((q) => q.answer.split('|')[0]),
  }
}
test('All subject, grade, quiz and revision routes have real material', () => {
  assert.deepEqual(
    ['O/L', 'A/L'].map((level) => subjects.filter((x) => x.level === level).length),
    [12, 15],
  )
  for (const items of [subjects, lessons, exams, papers])
    assert.equal(new Set(items.map((i) => i.id)).size, items.length)
  for (const s of subjects) {
    assert.deepEqual(
      lessons.filter((x) => x.subject === s.id).map((l) => l.grade),
      s.level === 'O/L' ? [10, 11] : [12, 13],
    )
    for (const type of ['Study notes', 'Model paper', 'Marking scheme', 'Past paper'])
      assert(papers.find((x) => x.subject === s.id && x.type === type))
    assert(exams.find((x) => x.id === s.id)?.questions.some(manual))
  }
  for (const l of lessons) assert.equal(exams.find((x) => x.id === l.id).questions.length, 3)
  for (const exam of exams) {
    const entry = publication.parse({ ...exam, kind: 'exam' })
    validateEntry(entry, [])
    const r = attempt(exam)
    assert.equal(score(r).pending, exam.questions.filter(manual).length)
    exam.questions.forEach((q, i) => {
      if (manual(q)) r.manual[i] = 3
    })
    assert.equal(score(r).percent, 100)
    r.answers.fill('')
    assert.equal(score(r).percent, 0)
  }
})
test('Local study library contains 108 readable PDFs with at least one page', async () => {
  const local = papers.filter((x) => !x.file.startsWith('https:'))
  assert.equal(local.length, 108)
  for (const item of local) {
    const bytes = await readFile('public/study/' + item.file)
    assert((await PDFDocument.load(bytes)).getPageCount() > 0)
  }
})
test('Upload validation rejects incomplete, active and oversized files', async () => {
  const valid = await readFile('public/study/math-10.pdf')
  assert.equal(readPDF(valid.toString('base64')).length, valid.length)
  for (const text of [
    'abc',
    '%PDF-1.4 /J#53 (test) %%EOF',
    '%PDF-1.5 /EmbeddedFile %%EOF',
    '%PDF-1.3 truncated',
  ])
    assert.throws(() => readPDF(btoa(text)))
  assert.throws(() => readPDF('x'.repeat(5592411)))
})
test('Quiz points are capped per best attempt, streaks count different days', () => {
  const p = initial(),
    a = attempt(exams[0])
  p.results = [a, attempt(exams[0])]
  p.sessions.push({ date: shift(day(), -1), seconds: 80, subject: 'math' })
  p.done['math-10'] = Date.now()
  assert.equal(learning(p).points, 30)
  assert.equal(learning(p).streak, 2)
  a.answers[0] = 'wrong'
  assert.equal(score(a).percent, 67)
  assert.equal(learning(p).points, 30)
})
test('A student cannot publish a grade or supply altered exam prompts to staff', () => {
  const p = initial(),
    r = attempt(structuredClone(exams.find((e) => e.id === 'math')))
  r.manual = { 4: 3, 5: 3 }
  r.feedback = 'self'
  r.exam.questions[0].prompt = 'changed'
  p.results = [r]
  const v = snapshot.parse({ progress: p, revision: 1 })
  const saved = reconcile(v.progress, null, [], [])
  assert.deepEqual(saved.progress.results[0].manual, {})
  assert.notEqual(saved.progress.results[0].exam.questions[0].prompt, 'changed')
  const marks = { 4: 2, 5: 3 }
  assert.throws(() => checkMarks(r, { 4: 2 }))
  checkMarks(r, marks)
  p.results[0].answers[0] = 'altered'
  const next = reconcile(p, saved.progress, [], [{ id: r.id, manual: marks, feedback: 'Reviewed' }])
  assert.equal(next.progress.results[0].feedback, 'Reviewed')
  assert.notEqual(next.progress.results[0].answers[0], 'altered')
  assert.equal(score(next.progress.results[0]).percent, 90)
})
