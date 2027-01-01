import { books } from './books.ts'
import { pageNotes } from './pages.ts'
import { formulaKey, normalize } from '../studySearch.ts'

type Pair = [english: string, sinhala: string]
export type PhysicsBook = {
  id: string
  title: Pair
  grade: 12 | 13
  notes: [lastPage: number, title: Pair, text: Pair, examples: string][]
}

export const physics = books.map(({ notes, ...book }, i) => ({
  ...book,
  number: i + 1,
  name: normalize(book.title.join(' ')),
  pages: notes.at(-1)![0],
  sections: notes.map(([end, title, text, examples], n) => ({
    start: n ? notes[n - 1][0] + 1 : 1,
    end,
    title,
    text,
    examples,
    search: normalize([...title, ...text, examples].join(' ')),
    formula: formulaKey(examples),
    details: (pageNotes[book.id] || [])
      .slice(n ? notes[n - 1][0] : 0, end)
      .map(([en, si, equations = ''], j) => ({
        page: (n ? notes[n - 1][0] : 0) + j + 1,
        text: [en, si],
        equations,
        search: normalize([en, si, equations].join(' ')),
        formula: formulaKey(equations),
      })),
  })),
}))

const subject = ['A/L Physics', 'Physics', 'භෞතික විද්‍යාව', 'A/L'].map(normalize)

export function findPhysics(query = '', grade = '', id = '') {
  const term = normalize(query)
  const page = /^#(\d+)$/.exec(term)
  const formula = /[=^]/.test(term) ? formulaKey(term) : ''
  return physics.flatMap((book) => {
    if ((id && book.id !== id) || (grade && book.grade !== Number(grade))) return []
    const whole = !term || subject.includes(term) || book.name.includes(term)
    const sections = whole
      ? book.sections
      : book.sections.flatMap((s) => {
          if (page) {
            const target = Number(page[1])
            return s.start <= target && target <= s.end
              ? [{ ...s, details: s.details.filter((d) => d.page === target) }]
              : []
          }
          const details = s.details.filter(
            (d) => d.search.includes(term) || (formula && d.formula.includes(formula)),
          )
          if (details.length) return [{ ...s, details }]
          return s.search.includes(term) || (formula && s.formula.includes(formula)) ? [s] : []
        })
    return sections.length ? [{ book, sections }] : []
  })
}

export function physicsPath(id = '', q = '', grade = '', lang = 'both') {
  const params = new URLSearchParams()
  if (q.trim()) params.set('q', q.trim())
  if (grade) params.set('grade', grade)
  if (lang !== 'both') params.set('lang', lang)
  return '/physics' + (id ? '/' + id : '') + (params.size ? '?' + params : '')
}
