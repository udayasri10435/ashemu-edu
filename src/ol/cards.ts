import { marks, type Result } from '../core.ts'
import { blank, keyword, plain, olExams, olLessons, units } from './index.ts'
import { writtenTask } from './practice.ts'

export type CardSource = { lessonId: string } | { grade: number; subject: string } | { missed: Result }

type Pair = [string, string]
type Card = {
  lessonId: string
  title: Pair
  prompt: Pair
  answer: Pair
  explanation?: Pair
}

function unitCards(id: string): Card[] {
  const lesson = olLessons.find((l) => l.id === id)
  if (!lesson) return []
  const unit = units[id]
  const title: Pair = [lesson.title, unit.titleSi]
  return unit.pairs.map(([en, si]) => {
    return {
      lessonId: id,
      title,
      prompt: [blank(en), blank(si)],
      answer: [keyword(en), keyword(si)],
      explanation: [plain(en), plain(si)],
    }
  })
}

function writtenCard(id: string): Card[] {
  const task = writtenTask(id)
  const lesson = olLessons.find((l) => l.id === id)
  if (!task || !lesson) return []
  return [
    {
      lessonId: id,
      title: [lesson.title, units[id].titleSi],
      prompt: [task[0], task[1]],
      answer: [task[2], task[3]],
    },
  ]
}

export function makeCards(source: CardSource): Card[] {
  if ('lessonId' in source) return [...unitCards(source.lessonId), ...writtenCard(source.lessonId)]
  if ('grade' in source)
    return olLessons
      .filter((l) => l.grade === source.grade && l.subject === source.subject)
      .flatMap((l) => writtenCard(l.id))
  const r = source.missed
  if (!olExams.some((e) => e.id === r.exam.id)) return []
  // Match the saved prompt as well as the topic. An older attempt can have a different order.
  return r.exam.questions.flatMap((q, i) => {
    if (marks(r, i) !== 0) return []
    const lesson = olLessons.find((l) => l.subject === r.exam.subject && l.title === q.topic)
    return lesson ? unitCards(lesson.id).filter((c) => c.prompt.join('\n') === q.prompt) : []
  })
}
