import { mathPractice } from './mathPractice.ts'
import { sciencePractice } from './sciencePractice.ts'
import { historyPractice } from './historyPractice.ts'

const tasks = { math: mathPractice, science: sciencePractice, history: historyPractice }

export function writtenTask(id: string) {
  const divider = id.indexOf('-')
  const subject = id.slice(0, divider)
  const slug = id.slice(divider + 1)
  if (subject !== 'math' && subject !== 'science' && subject !== 'history') return
  const collection = tasks[subject]
  if (Object.hasOwn(collection, slug)) return collection[slug]
}
