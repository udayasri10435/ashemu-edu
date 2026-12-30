import type { Lesson, Exam, Question } from '../core.ts'
import type { Chapter } from './types.ts'
import { m10a } from './m10a.ts'
import { m10b } from './m10b.ts'
import { m11a } from './m11a.ts'
import { m11b } from './m11b.ts'
import { h10 } from './h10.ts'
import { h11 } from './h11.ts'
import { s10a } from './s10a.ts'
import { s10b } from './s10b.ts'
import { s11 } from './s11.ts'

export const subjectSi: Record<string, string> = { math: 'ගණිතය', science: 'විද්‍යාව', history: 'ඉතිහාසය' }
type Pair = [string, string]
export type Unit = {
  number: number
  titleSi: string
  pairs: Pair[]
  enUrl: string
  siUrl: string
}
export const units: Record<string, Unit> = Object.create(null)
export const workbook = (subject: string, grade: number) => subject + '-workbook-' + grade + '.pdf'
export const olLessons: Lesson[] = []
export const olExams: Exam[] = []
export const labels: Pair[] = [
  ['Key idea', 'මූලික අදහස'],
  ['Explanation', 'පැහැදිලි කිරීම'],
  ['Application', 'යෙදීම'],
]
const term = /\[([^\]]+)\]/
export const plain = (s: string) => s.replace(term, '$1')
export const keyword = (s: string) => s.match(term)![1]
export const blank = (s: string) => s.replace(term, '_____')
const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i)
const root = 'https://e-thaksalawa.moe.gov.lk/lcms/course/'
const section = (n: number) => root + 'section.php?id=' + n

// Keep option order identical in the browser, saved attempts and the cloud grading function.
function question(id: string, title: string, pair: Pair, terms: string[], index: number): Question {
  const answer = terms[index]
  const base = { topic: title, prompt: pair.map(blank).join('\n'), why: pair.map(plain).join('\n') }
  if (id.startsWith('math-') && /^\d+(\.\d+)?$/.test(answer)) {
    return {
      ...base,
      type: 'Short answer',
      answer: [...new Set([answer, String(Number(answer))])].join('|'),
    }
  }
  const options = terms.filter((_, i) => i !== index)
  const seed = Array.from(id + index).reduce(
    (acc, c) => Math.imul(acc ^ c.charCodeAt(0), 16777619) >>> 0,
    2166136261,
  )
  if (seed % 2) options.reverse()
  options.splice((seed >>> 1) % 3, 0, answer)
  return { ...base, type: 'Choice', options, answer }
}

function group(
  subject: string,
  grade: number,
  chapters: Chapter[],
  english: number[] | number,
  sinhala: number[],
) {
  const review: Question[] = []
  chapters.forEach(([slug, title, titleSi, a, b, c, d, e, f], i) => {
    const id = subject + '-' + slug
    const pairs: Pair[] = [
      [a, b],
      [c, d],
      [e, f],
    ]
    units[id] = {
      number: i + 1,
      titleSi,
      pairs,
      enUrl:
        typeof english === 'number' ? root + 'view.php?id=' + english + '&lang=en' : section(english[i]),
      siUrl: section(sinhala[i]),
    }
    const terms = pairs.map((pair) => [...new Set(pair.map(keyword))].join(' · '))
    olLessons.push({
      id,
      subject,
      grade,
      title,
      note: plain(a) + ' ' + plain(c),
      diagram: [a, c, e].map(keyword).join(' · '),
      example: plain(e),
      pdf: id + '.pdf',
    })
    const questions = pairs.map((pair, n) => question(id, title, pair, terms, n))
    olExams.push({ id, subject, title, minutes: 5, questions })
    review.push(questions[subject === 'math' ? 2 : i % 3])
  })
  olExams.push({
    id: subject + '-review-' + grade,
    subject,
    title: 'Grade ' + grade + ' review · ' + grade + ' ශ්‍රේණිය පුනරීක්ෂණය',
    minutes: Math.ceil(review.length * 1.5),
    questions: review,
  })
}

// Ministry of Education e-thaksalawa sections, in textbook order. History's English resources are course-wide.
group(
  'math',
  10,
  [...m10a, ...m10b],
  [...range(13205, 13208), ...range(13230, 13257)],
  [...range(6273, 6276), ...range(6852, 6879)],
)
group(
  'math',
  11,
  [...m11a, ...m11b],
  [...range(12774, 12781), ...range(12784, 12800)],
  [...range(7329, 7332), ...range(7365, 7380), 7384, 7382, 7383, 7386, 7387],
)
group(
  'science',
  10,
  [...s10a, ...s10b],
  [...range(13282, 13285), ...range(14618, 14633)],
  [...range(6984, 6987), ...range(7225, 7238), 7244, 7245],
)
group('science', 11, s11, range(12805, 12819), [...range(7339, 7342), ...range(7414, 7424)])
group('history', 10, h10, 846, [...range(8056, 8059), ...range(12485, 12490)])
group('history', 11, h11, 802, range(7546, 7553))
