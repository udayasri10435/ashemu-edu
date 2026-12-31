import { books } from './books.ts'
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
      : book.sections.filter((s) =>
          page
            ? s.start <= Number(page[1]) && s.end >= Number(page[1])
            : s.search.includes(term) || (formula && s.formula.includes(formula)),
        )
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
