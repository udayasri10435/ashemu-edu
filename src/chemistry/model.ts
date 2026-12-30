import { books } from './books.ts'
import { chemistry } from './content.ts'

type Pair = [english: string, sinhala: string]

export type ChemistryTopic = {
  code: string
  title: Pair
  text: Pair
  example: string
}

export type ChemistryUnit = {
  number: number
  grade: 12 | 13
  title: Pair
  topics: ChemistryTopic[]
  question: Pair
  answer: Pair
}

// Match keyboard input such as H2SO4 against H₂SO₄, and Sinhala with or without joiners.
export function normalize(text: string) {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\u200b-\u200d]/g, '')
    .replace(/[−–]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
}

export function findChemistry(query = '', grade = '') {
  const term = normalize(query)
  const subject = ['A/L Chemistry', 'Chemistry', 'රසායන විද්‍යාව', 'A/L'].some(
    (name) => normalize(name) === term,
  )
  const isCode = chemistry.some((u) => u.topics.some((t) => t.code === term))
  return chemistry.flatMap((unit) => {
    if (grade && unit.grade !== Number(grade)) return []
    const whole = !term || subject || normalize(unit.title.join(' ')).includes(term)
    const topics = whole
      ? unit.topics
      : unit.topics.filter((topic) =>
          isCode
            ? topic.code === term
            : normalize([...topic.title, ...topic.text, topic.example].join(' ')).includes(term),
        )
    const review =
      whole || (!isCode && normalize([...unit.question, ...unit.answer].join(' ')).includes(term))
    return topics.length || review ? [{ unit, topics, review }] : []
  })
}

export function chemistryPath(
  number?: number | 'books',
  q = '',
  grade = '',
  mode = 'both',
  book?: number,
  related?: number,
) {
  const params = new URLSearchParams()
  if (q.trim()) params.set('q', q.trim())
  if (grade) params.set('grade', grade)
  if (mode !== 'both') params.set('lang', mode)
  if (book) params.set('book', String(book))
  if (related) params.set('unit', String(related))
  return '/chemistry' + (number ? '/' + number : '') + (params.size ? '?' + params : '')
}

export type ChemistryBook = {
  title: Pair
  unit: number
  pages: [english: string, sinhala: string, examples: string][]
}

// The alkyl halides and alcohols book spans units 8 and 9.
const catalog = books.map((book, i) => ({
  ...book,
  id: i + 1,
  grade: chemistry[book.unit - 1].grade,
  name: normalize(book.title.join(' ')),
  pages: book.pages.map((body, j) => ({ number: j + 1, body, text: normalize(body.join(' ')) })),
}))

export function findBooks(query = '', grade = '', unit?: number) {
  const term = normalize(query)
  return catalog.flatMap((book) => {
    if (grade && book.grade !== Number(grade)) return []
    if (unit && book.unit !== unit && !(book.id === 14 && unit === 9)) return []
    const pages =
      !term || book.name.includes(term) ? book.pages : book.pages.filter((p) => p.text.includes(term))
    return pages.length ? [{ book, pages }] : []
  })
}

export function matchesChemistry(q: string, grade = '') {
  return findChemistry(q, grade).length > 0 || findBooks(q, grade).length > 0
}
