import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { PDFDocument } from 'pdf-lib'
import { initial, manual, score, learning, day, shift } from '../src/core.ts'
import { papers } from '../src/library.ts'
import { subjects, lessons, exams } from '../src/courses.ts'
import { olLessons, olExams, units, workbook } from '../src/ol/index.ts'
import { geometry } from '../src/ol/geometry.ts'
import { writtenTask } from '../src/ol/practice.ts'
import { makeCards } from '../src/ol/cards.ts'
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
      [...new Set(lessons.filter((x) => x.subject === s.id).map((l) => l.grade))],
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
test('Bilingual O/L chapters, answer keys, grade reviews and Ministry links align', () => {
  assert.equal(geometry.flatMap((section) => section.rules).length, 42)
  for (const [subject, counts] of Object.entries({
    science: [20, 15],
    history: [10, 8],
    math: [32, 25],
  })) {
    counts.forEach((count, i) => {
      const grade = 10 + i
      const chapters = olLessons.filter((l) => l.grade === grade && l.subject === subject)
      assert.equal(chapters.length, count)
      assert.equal(olExams.find((e) => e.id === subject + '-review-' + grade).questions.length, count)
      chapters.forEach((l, j) => {
        const u = units[l.id]
        const exercise = writtenTask(l.id)
        assert.equal(exercise.length, 4)
        exercise.forEach((line, i) => {
          assert.equal(line, line.trim(), l.id)
          assert.match(line, i % 2 ? /[\u0d80-\u0dff]/ : /[a-z]/i, l.id)
        })
        assert.equal(u.number, j + 1)
        assert.match(u.titleSi, /[\u0d80-\u0dff]/)
        for (const url of [u.enUrl, u.siUrl])
          assert.match(
            url,
            /^https:\/\/e-thaksalawa\.moe\.gov\.lk\/lcms\/course\/(view|section)\.php\?id=\d+(&lang=en)?$/,
          )
        assert.equal(papers.find((x) => x.id === l.id).language, 'English & Sinhala')
        const quiz = exams.find((e) => e.id === l.id)
        u.pairs.forEach(([en, si], n) => {
          assert.match(si, /[\u0d80-\u0dff]/)
          assert.match(en, /[a-z]/i)
          const q = quiz.questions[n]
          assert.equal(q.prompt.split('_____').length, 3)
          assert.doesNotMatch(q.prompt + q.why, /\[|\]|undefined/)
          for (const s of [en, si]) assert(q.answer.includes(s.match(/\[(.+?)\]/)[1]))
        })
      })
    })
  }
})
test('O/L lesson and grade cards cover every topic in both languages', () => {
  for (const { id } of olLessons) {
    const cards = makeCards({ lessonId: id })
    assert.equal(cards.length, 4, id)
    for (const card of cards.slice(0, 3)) {
      for (const lang of [0, 1]) {
        assert.ok(card.prompt[lang].includes('_____'))
        assert.equal(card.prompt[lang].replace('_____', card.answer[lang]), card.explanation[lang])
      }
    }
    assert.deepEqual([...cards[3].prompt, ...cards[3].answer], writtenTask(id))
  }
  for (const subject of ['math', 'science', 'history']) {
    for (const grade of [10, 11]) {
      const lessons = olLessons.filter((l) => l.grade === grade && l.subject === subject)
      assert.deepEqual(
        makeCards({ subject, grade }),
        lessons.map((l) => makeCards({ lessonId: l.id })[3]),
      )
    }
  }
  assert.match(writtenTask('math-combined-probability')[2], /4\/7/)
  assert.equal(writtenTask('math-constructor'), undefined)
})
test('Missed question cards match saved quiz and review prompts without changing results', () => {
  for (const exam of olExams) {
    const r = attempt(exam)
    assert.deepEqual(makeCards({ missed: r }), [], exam.id)
    r.answers[0] = ''
    const saved = structuredClone(r)
    const cards = makeCards({ missed: r })
    assert.deepEqual(r, saved)
    assert.equal(cards.length, 1, exam.id)
    assert.equal(cards[0].prompt.join('\n'), exam.questions[0].prompt)
    r.answers.fill('')
    assert.deepEqual(
      makeCards({ missed: r }).map((c) => c.prompt.join('\n')),
      exam.questions.map((q) => q.prompt),
    )
  }
})
test('Local study library has readable notes per lesson and two papers per subject', async () => {
  const local = papers.filter((x) => !x.file.startsWith('https:'))
  assert.equal(local.length, lessons.length + 2 * subjects.length + 6)
  const books = new Map()
  for (const subject of ['math', 'history', 'science']) {
    for (const grade of [10, 11]) {
      const count = olLessons.filter((l) => l.subject === subject && l.grade === grade).length
      books.set(workbook(subject, grade), Math.ceil(count / 3) + Math.ceil(count / 4))
    }
  }
  for (const item of local) {
    const bytes = await readFile('public/study/' + item.file)
    const pages = (await PDFDocument.load(bytes)).getPageCount()
    assert(pages > 0)
    if (units[item.id]) assert.equal(pages, 1, item.file)
    if (books.has(item.file)) {
      assert.equal(pages, books.get(item.file), item.file)
      assert.equal(item.language, 'English & Sinhala')
      books.delete(item.file)
    }
  }
  assert.equal(books.size, 0)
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

test('O/L web notes have searchable bilingual paragraphs in every subject and topic', async () => {
  const { books, readingSubjects, booksFor, matchesBook } = await import('../src/ol/notes.ts')
  const courses = [...subjects, ...readingSubjects].filter((s) => s.level === 'O/L')
  assert.equal(new Set(books.map((b) => b.id)).size, 30)
  assert.equal(new Set(books.map((b) => b.subject)).size, 16)
  assert.equal(
    books.reduce((n, b) => n + b.pages, 0),
    1150,
  )
  for (const course of readingSubjects) assert.ok(booksFor(course.id).length)
  for (const b of books) {
    assert.match(b.id, /^[a-z0-9-]+$/)
    assert.equal(courses.filter((s) => s.id === b.subject).length, 1, b.id)
    assert.ok(b.title && b.titleSi && b.idea && b.ideaSi && b.topics.length, b.id)
    let prev = 0
    for (const [n, en, si] of b.topics) {
      assert.ok(Number.isInteger(n) && n > prev && n <= b.pages && en && si, b.id)
      prev = n
    }
    for (const g of ['10', '11', '12', '13']) {
      assert.equal(booksFor(b.subject, g).includes(b), +g <= 11 && (!b.grade || b.grade === +g), b.id)
    }

    assert.ok(b.source && !b.source.includes('\\'))
    assert.ok(b.sections.length >= b.topics.length)
    for (const [i, sec] of b.sections.entries()) {
      const label = b.id + ' ' + sec.title
      if (i < b.topics.length) assert.deepEqual([sec.sourcePage, sec.title, sec.titleSi], b.topics[i])
      assert.match(sec.titleSi, /\p{Script=Sinhala}/u, label)
      assert.ok(sec.paragraphs.length, label)
      const content = sec.paragraphs.flat().join(' ')
      assert.ok(content.length > 175, label)
      assert.doesNotMatch(content, /�|\.webp|<img|\.pdf/i, label)
      for (const [en, si] of sec.paragraphs) {
        assert.match(en, /[A-Za-z]/, label)
        assert.match(si, /\p{Script=Sinhala}/u, label)
      }
      for (const sentence of sec.paragraphs[0]) assert.ok(matchesBook(b, '', sentence), label)
    }
  }
  assert.equal(books.flatMap((b) => b.sections).length, 243)
  const ict = books.find((b) => b.id === 'ict')
  assert.ok(matchesBook(ict, '', 'u+0d9a', 'Sinhala'))
  assert.ok(matchesBook(ict, '', 'යුනිකෝඩ්', 'English'))
  assert.ok(!matchesBook(ict, '', 'Unicode', 'Tamil'))
  assert.ok(
    matchesBook(
      books.find((b) => b.id === 'biology'),
      '',
      'ප්රෝටීන',
    ),
  )
})

test('Full notes preserve all 1,150 source positions as searchable bilingual text', async () => {
  const { books, fold } = await import('../src/ol/notes.ts')
  let count = 0,
    blank = 0
  for (const book of books) {
    const pages = JSON.parse(
      await readFile(new URL('../src/ol/pages/' + book.id + '.json', import.meta.url), 'utf8'),
    )
    assert.equal(pages.length, book.pages, book.id)
    count += pages.length
    for (const [idx, { kind, pairs }] of pages.entries()) {
      const key = book.id + ' ' + (idx + 1)
      assert.ok(['front', 'text', 'blank', 'scan', 'partial'].includes(kind), key)
      if (kind === 'blank') {
        blank++
        assert.equal(book.source, 'Sinhala-Literature-Vichara-Short-Note.pdf')
        assert.equal(idx, 1)
        assert.deepEqual(pairs, [])
        continue
      }
      assert.ok(pairs.length, key)
      for (const pair of pairs) {
        assert.equal(pair.length, 2, key)
        for (const text of pair) {
          assert.equal(typeof text, 'string')
          assert.ok(text.trim(), key)
          assert.doesNotMatch(
            text,
            /<(?:img|embed|iframe|script|object)\b|data:image|\.pdf\b|\uFFFD|⁇|\b(?:jehovah|elderman)\b|the following pages link to|I'm not going to lie/i,
            key,
          )
        }
      }
      assert.match(pairs.map((p) => p[0]).join(' '), /[a-z]/i, key)
      assert.match(pairs.map((p) => p[1]).join(' '), /[අ-ෆ]/, key)
    }
    if (book.id === 'ict') {
      for (const side of [0, 1])
        assert.ok(pages[23].pairs.some((p) => p[side].includes('¬(A + B) = ¬A · ¬B')))
    }
    if (book.id === 'science-revision') {
      for (const n of [9, 23])
        for (const side of [0, 1])
          assert.ok(pages[n].pairs.some((p) => p[side].includes('1/R = 1/R₁ + 1/R₂ + 1/R₃')))
    }
    if (book.id === 'maths-formulas') {
      assert.equal(
        pages.flatMap((p) => p.pairs).filter(([line]) => line.startsWith('Theorem ')).length,
        42,
      )
      assert.ok(fold(pages[19].pairs.at(-1)[1]).includes(fold('ප්‍රමේයය අංක 42')))
    }
  }
  assert.equal(count, 1150)
  assert.equal(blank, 1)
})
