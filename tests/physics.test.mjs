import test from 'node:test'
import assert from 'node:assert/strict'
import { physics, findPhysics, physicsPath } from '../src/physics/model.ts'
import { pageNotes } from '../src/physics/pages.ts'

test('Individual page explanations can be found by number, formula and either language', () => {
  for (const { id, pages: count } of physics) {
    assert.equal(pageNotes[id].length, count, id)
    for (const language of [0, 1]) {
      assert.equal(new Set(pageNotes[id].map((d) => d[language])).size, count, id)
    }
    for (let n = 1; n <= count; n++) {
      const details = findPhysics('#' + n, '', id)[0].sections[0].details
      assert.equal(details.length, 1)
      assert.equal(details[0].page, n)
      assert.match(details[0].text[0], /[a-z]/i)
      assert.match(details[0].text[1], /[\u0d80-\u0dff]/)
    }
  }
  for (const query of ['eight identical cubes', 'ඝනක අටක්', 'Φ=q/(8ε₀)'])
    assert.ok(
      findPhysics(query, '', 'electric-fields').some((m) =>
        m.sections.some((s) => s.details.some((d) => d.page === 34)),
      ),
    )
  const lookup = (q) => findPhysics(q, '', 'properties-of-matter')[0].sections[0]
  assert.match(lookup('#20').title[0], /series/)
  assert.match(lookup('#21').title[0], /bar/)
  assert.equal(lookup('වළයාකාර කොටසේ').details[0].page, 18)
  assert.equal(lookup('Poiseuille').details[0].page, 14)
  assert.equal(lookup('38.75 mm').details[0].page, 37)
  assert.equal(lookup('520 Pa').details[0].page, 39)
})

test('New Physics notes match page-specific text and equations', () => {
  for (const [book, page, query] of [
    ['mechanics-2', 140, 'cubic speed dependence'],
    ['mechanics-3', 108, 'ගෝලයේ එම වෙනස'],
    ['waves', 187, 'oblique parallel bundle'],
    ['waves', 187, 'ආනත සමාන්තර කදම්බයක්'],
    ['electricity', 90, '23I=39'],
    ['heat', 32, 'hot bath'],
    ['magnetic-gravitational-fields', 110, 'three negative interaction energies'],
    ['electronics', 89, 'reference circuits'],
    ['matter-radiation', 55, 'shorter wavelength beam'],
  ]) {
    const result = findPhysics(query, '', book)
    assert.ok(
      result.some((m) => m.sections.some((s) => s.details.some((d) => d.page === page))),
      query,
    )
  }
})

test('All eleven Physics books have continuous, bilingual topic ranges', () => {
  const pages = {
    measurement: 12,
    'mechanics-2': 140,
    'mechanics-3': 108,
    waves: 187,
    heat: 64,
    'magnetic-gravitational-fields': 110,
    'electric-fields': 51,
    electricity: 117,
    electronics: 89,
    'properties-of-matter': 41,
    'matter-radiation': 55,
  }
  assert.deepEqual(
    physics.map((b) => b.id),
    Object.keys(pages),
  )
  assert.equal(
    physics.reduce((n, b) => n + b.pages, 0),
    974,
  )
  for (const book of physics) {
    assert.equal(book.pages, pages[book.id])
    let last = 0
    for (const s of book.sections) {
      assert.equal(s.start, last + 1)
      assert.ok(Number.isInteger(s.end) && s.end >= s.start)
      for (const [en, si] of [s.title, s.text]) {
        assert.match(en, /[a-z]/i)
        assert.match(si, /[\u0d80-\u0dff]/)
      }
      assert.ok(s.examples.trim())
      last = s.end
    }
    for (let n = 1; n <= book.pages; n++) {
      const hits = findPhysics('#' + n, '', book.id)
      assert.equal(hits.length, 1)
      assert.equal(hits[0].sections.length, 1)
    }
  }
})

test('Physics search preserves grade, page, scripts, formulas and deep links', () => {
  assert.equal(findPhysics('', '12').length, 5)
  assert.equal(findPhysics('', '13').length, 6)
  assert.equal(findPhysics('#188').length, 0)
  assert.equal(findPhysics('#0').length, 0)
  assert.equal(findPhysics('54 km', '12', 'measurement')[0].sections[0].end, 8)
  assert.ok(findPhysics('ඝනත්වය', '', 'measurement')[0].sections.some((s) => s.end === 9))
  assert.equal(findPhysics("Bernoulli's")[0].book.id, 'mechanics-3')
  assert.equal(findPhysics('E=mc^2', '13')[0].book.id, 'matter-radiation')
  assert.equal(
    physicsPath('measurement', '#12', '12', 'si'),
    '/physics/measurement?q=%2312&grade=12&lang=si',
  )
})
