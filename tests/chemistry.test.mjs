import test from 'node:test'
import assert from 'node:assert/strict'
import { chemistry } from '../src/chemistry/content.ts'
import { findBooks, matchesChemistry, findChemistry, chemistryPath } from '../src/chemistry/model.ts'

test('NIE Chemistry units have bilingual explanations, examples and a review for both grades', () => {
  const counts = [5, 3, 3, 5, 4, 6, 4, 7, 6, 3, 5, 7, 4, 8]
  assert.equal(chemistry.length, counts.length)
  assert.equal(chemistry.flatMap((u) => u.topics).length, 142)
  assert.deepEqual(
    findChemistry('1.1').map((r) => r.unit.number),
    [1],
  )
  const pair = (values) => {
    assert.equal(values.length, 2)
    assert.match(values[0], /[A-Za-z]/)
    assert.match(values[1], /[\u0d80-\u0dff]/)
    assert.doesNotMatch(values.join(' '), /\.pdf|<img|�|CamScanner/i)
  }
  chemistry.forEach((unit, i) => {
    assert.equal(unit.number, i + 1)
    assert.equal(unit.grade, i < 10 ? 12 : 13)
    for (const key of ['title', 'question', 'answer']) pair(unit[key])
    assert.deepEqual(
      [...new Set(unit.topics.map((t) => t.code))],
      Array.from({ length: counts[i] }, (_, j) => i + 1 + '.' + (j + 1)),
    )
    for (const topic of unit.topics) {
      pair(topic.title)
      pair(topic.text)
      assert.ok(topic.example.trim().length > 0)
      for (const title of topic.title)
        assert.ok(
          findChemistry(title).some((result) => result.topics.includes(topic)),
          title,
        )
    }
  })
})
test('Chemistry search supports both scripts, grade, formulae, review text and competency', () => {
  assert.equal(findChemistry('', '12').length, 10)
  assert.equal(findChemistry('', '13').length, 4)
  assert.equal(findChemistry('පරමාණුක ව්‍යුහය'.replace(/\u200d/g, ''))[0].unit.number, 1)
  assert.equal(findChemistry('12.4')[0].topics.length, 3)
  assert.ok(findChemistry('H2SO4', '13').some((r) => r.unit.number === 14))
  assert.ok(findChemistry('0.635 g')[0].review)
  assert.equal(findChemistry('not_found').length, 0)
  assert.equal(chemistryPath(12, 'OH- & pH', '13', 'si'), '/chemistry/12?q=OH-+%26+pH&grade=13&lang=si')
})

test('All 395 chemistry page numbers have distinct bilingual text and searchable equations', () => {
  const catalog = findBooks()
  assert.deepEqual(
    catalog.map((r) => r.pages.length),
    [34, 18, 6, 17, 12, 15, 37, 24, 24, 5, 16, 28, 18, 20, 19, 23, 30, 8, 12, 15, 14],
  )
  const pages = catalog.flatMap((r) => r.pages)
  assert.equal(new Set(pages.map((p) => p.body[0])).size, 395)
  assert.equal(new Set(pages.map((p) => p.body[1])).size, 395)
  for (const { book, pages } of catalog) {
    pages.forEach(({ body, number }, i) => {
      assert.equal(number, i + 1)
      assert.match(body[0], /[A-Za-z]/)
      assert.match(body[1], /[\u0d80-\u0dff]/)
      assert.doesNotMatch(body.join(' '), /\.pdf|<img|�|CamScanner|https?:/i)
      for (const text of body.slice(0, 2))
        assert.ok(
          findBooks(text).some((r) => r.book === book && r.pages.some((p) => p.number === number)),
        )
    })
  }
  assert.equal(findBooks('Chadwick', '12')[0].pages[0].number, 10)
  assert.equal(findBooks('චැඩ්වික්', '13').length, 0)
  assert.ok(matchesChemistry('1.675 × 10-27'))
  assert.ok(findBooks('CuSO4').length)
  assert.equal(findBooks('', '13').length, 7)
})
