import type { Subject } from '../core.ts'

export const agriculture: Subject = {
  id: 'agri',
  name: 'Agricultural Science',
  stream: 'Science',
  level: 'A/L',
  intro: 'කෘෂි විද්‍යාව · Sinhala-medium examination papers and practice answer sheets.',
}
export type Course = 'agri' | 'chem'
export const courses: Record<Course, [string, string]> = {
  agri: ['Agricultural Science', 'කෘෂි විද්‍යාව'],
  chem: ['Chemistry', 'රසායන විද්‍යාව'],
}

// One entry per source file. Starts are the first question on each Paper I
// page. Zero marks instructions, data sheets or excluded pages.
// Omitted pages are advertisements, blanks or duplicate scans (2009).
const sources: [course: Course, year: number, count: number, starts: number[], omit: number[]][] = [
  ['chem', 2000, 23, [1, 8, 17, 26, 31, 38, 51, 57], []],
  ['chem', 2001, 22, [1, 6, 17, 24, 33, 38, 43, 50], []],
  ['chem', 2002, 21, [0, 1, 8, 18, 22, 28, 34, 37, 41, 46, 51], []],
  ['chem', 2003, 21, [1, 8, 18, 29, 36, 41, 50], []],
  ['chem', 2004, 26, [0, 1, 9, 17, 22, 29, 36, 39, 41, 46, 51], []],
  ['chem', 2005, 22, [1, 6, 15, 23, 31, 38, 41, 50], []],
  ['chem', 2006, 22, [1, 6, 14, 22, 29, 34, 38, 41, 46, 51], []],
  ['chem', 2007, 23, [1, 7, 15, 21, 28, 37, 41, 47, 51], []],
  ['chem', 2008, 21, [1, 8, 19, 25, 28, 31, 35, 39, 44, 51], []],
  ['chem', 2009, 23, [1, 7, 17, 25, 31, 37, 0, 0, 43, 51], [7, 8]],
  ['chem', 2010, 23, [1, 7, 16, 24, 30, 35, 39, 44, 49], []],
  ['chem', 2011, 20, [1, 9, 15, 22, 28, 33, 41], []],
  ['chem', 2012, 22, [1, 6, 14, 20, 28, 34, 41], []],
  ['chem', 2013, 22, [1, 8, 16, 21, 25, 31, 35, 41], []],
  ['chem', 2014, 21, [1, 8, 16, 23, 27, 32, 39, 0], []],
  ['chem', 2015, 23, [1, 8, 17, 25, 29, 32, 41, 0], [23]],
  ['chem', 2016, 25, [1, 6, 16, 22, 27, 32, 41, 0], [24, 25]],
  ['chem', 2017, 24, [1, 7, 15, 22, 27, 31, 37, 44], [24]],
  ['chem', 2018, 27, [1, 7, 13, 21, 25, 28, 32, 40, 0, 0], [10, 27]],
  ['chem', 2019, 27, [1, 6, 12, 19, 25, 31, 36, 41, 0, 0], [10, 27]],
  ['chem', 2020, 26, [1, 6, 12, 19, 24, 30, 34, 41, 0, 0], [10, 26]],
  ['chem', 2021, 26, [1, 5, 11, 16, 22, 30, 35, 41, 0, 0], [10]],
  ['chem', 2022, 24, [1, 5, 11, 16, 23, 29, 33, 40, 0], []],
  ['chem', 2023, 24, [1, 6, 12, 18, 22, 28, 32, 40], []],
  ['chem', 2024, 27, [1, 7, 13, 18, 22, 26, 31, 35, 41, 0], [27]],
  ['chem', 2025, 16, [1, 6, 13, 17, 21, 26, 30, 34, 39], []],
  ['chem', 2026, 26, [1, 5, 10, 14, 17, 23, 28, 33, 40, 0], []],
  ['agri', 2011, 14, [1, 9, 19, 27, 33, 38, 44], []],
  ['agri', 2012, 15, [1, 10, 19, 26, 32, 39, 47], []],
  ['agri', 2013, 12, [1, 7, 17, 24, 32, 38, 48], []],
  ['agri', 2014, 14, [1, 9, 16, 25, 32, 39, 45], []],
  ['agri', 2015, 14, [1, 10, 20, 29, 37, 44], []],
  ['agri', 2016, 14, [1, 11, 23, 31, 39, 45], []],
  ['agri', 2017, 14, [1, 10, 21, 29, 37, 45], []],
  ['agri', 2018, 16, [1, 9, 22, 31, 40, 46], []],
  ['agri', 2019, 19, [1, 8, 16, 22, 29, 35, 41, 47], []],
  ['agri', 2020, 18, [1, 9, 20, 29, 35, 43, 47], []],
  ['agri', 2021, 18, [1, 6, 14, 22, 29, 36, 43, 48], [18]],
  ['agri', 2022, 9, [1, 8, 14, 20, 26, 33, 39, 46], []],
  ['agri', 2023, 9, [1, 11, 17, 23, 31, 37, 41, 46], []],
  ['agri', 2024, 20, [1, 8, 16, 23, 29, 34, 39, 45], [20]],
  ['agri', 2025, 19, [1, 7, 14, 20, 26, 32, 40, 45], []],
  ['agri', 2026, 9, [1, 9, 18, 26, 30, 35, 41, 47], []],
]

export const questionnaires = sources
  .map(([course, year, count, starts, omit]) => {
    const total = year <= 2010 ? 60 : 50
    const order = Array.from({ length: count }, (_, i) => i + 1).filter((n) => !omit.includes(n))
    // Printed page 10 of Chemistry II was scanned last.
    if (year === 2000) order.splice(17, 0, order.pop()!)
    const partial = course === 'chem' ? year === 2025 : [2022, 2023, 2026].includes(year)
    const pages = order.map((n) => {
      const first = starts[n - 1] || 0
      const last = first ? (starts.slice(n).find(Boolean) || total + 1) - 1 : 0
      const kind = first
        ? 'mcq'
        : n <= starts.length ||
            (course === 'chem' && year >= 2015 && year !== 2025 && n === order.at(-1))
          ? 'reference'
          : 'written'
      return { n, kind, first, last, path: 'questionnaires/' + course + '/' + year + '/' + n + '.webp' }
    })
    return {
      course,
      year,
      count,
      omit,
      total,
      partial,
      pages,
      url: '/questionnaires/' + course + '/' + year,
    }
  })
  .sort((a, b) => b.year - a.year)
export type PaperSet = (typeof questionnaires)[number]
export function findPapers({
  sub = '',
  level = '',
  query = '',
  year = '',
  language = '',
  type = '',
} = {}) {
  if (
    (level && level !== 'A/L') ||
    (language && language !== 'Sinhala') ||
    (type && type !== 'Past paper')
  )
    return []
  const tokens = query.toLowerCase().trim().split(/\s+/)
  return questionnaires.filter((p) => {
    if ((sub && sub !== p.course) || (year && Number(year) !== p.year)) return false
    const label = [
      ...courses[p.course],
      p.year,
      'A/L Sinhala සිංහල past paper questions MCQ ප්‍රශ්න පත්‍ර',
      p.course === 'agri' ? 'agriculture' : '',
    ]
      .join(' ')
      .toLowerCase()
    return tokens.every((word) => label.includes(word))
  })
}
export type Sheet = { page: number; choices: Record<number, number>; written: Record<number, string> }
export const emptySheet = (): Sheet => ({ page: 0, choices: {}, written: {} })
export function parseSheet(raw: string | null, paper: PaperSet) {
  const sheet = emptySheet()
  if (!raw) return sheet
  const data = JSON.parse(raw)
  if (Number.isInteger(data?.page) && paper.pages[data.page]) sheet.page = data.page
  for (let i = 1; i <= paper.total; i++) {
    const value = data?.choices?.[i]
    if (Number.isInteger(value) && value > 0 && value <= 5) sheet.choices[i] = value
  }
  for (const { n, kind } of paper.pages)
    if (kind === 'written' && typeof data?.written?.[n] === 'string') sheet.written[n] = data.written[n]
  return sheet
}
