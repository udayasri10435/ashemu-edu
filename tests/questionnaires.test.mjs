import { test } from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { findPapers, questionnaires, parseSheet } from '../src/questionnaires/model.ts'
test('Every exam page is accounted for and each MCQ has exactly one answer slot', () => {
  for (const [sub, sources, original, kept] of [
    ['agri', 16, 234, 232],
    ['chem', 27, 627, 613],
  ]) {
    const papers = findPapers({ sub })
    assert.deepEqual(
      papers.map((p) => p.year),
      Array.from({ length: sources }, (_, i) => 2026 - i),
    )
    assert.equal(
      papers.reduce((a, p) => a + p.count, 0),
      original,
    )
    assert.equal(papers.flatMap((p) => p.pages).length, kept)
    for (const p of papers) {
      assert.deepEqual(
        [...p.pages.map((x) => x.n), ...p.omit].sort((a, b) => a - b),
        Array.from({ length: p.count }, (_, i) => i + 1),
      )
      assert(p.pages.some((page) => page.kind === 'written'))
      assert.deepEqual(
        p.pages
          .filter((page) => page.kind === 'mcq')
          .flatMap(({ first, last }) => Array.from({ length: last - first + 1 }, (_, i) => first + i)),
        Array.from({ length: p.total }, (_, i) => i + 1),
      )
      for (const page of p.pages) assert(statSync('public/' + page.path).size > 1000)
    }
  }
  assert.equal(questionnaires.filter((p) => p.partial).length, 4)
  assert.equal(findPapers({ language: 'English' }).length, 0)
  assert.equal(findPapers({ level: 'O/L' }).length, 0)
  assert.equal(findPapers({ query: 'කෘෂි 2020' })[0].course, 'agri')
  assert.equal(findPapers({ query: 'chemistry 2000' })[0].pages[17].n, 23)
})
test('Drafts restore valid answers only for the current paper', () => {
  const p = findPapers({ sub: 'agri', year: '2026' })[0]
  assert.deepEqual(
    parseSheet(
      JSON.stringify({
        choices: { 1: 3, 2: 7, 3: '1', 51: 2 },
        written: { 1: 'invalid', 9: 'පිළිතුර' },
        page: 25,
      }),
      p,
    ),
    { choices: { 1: 3 }, written: { 9: 'පිළිතුර' }, page: 0 },
  )
})
