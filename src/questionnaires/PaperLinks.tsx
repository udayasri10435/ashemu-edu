import { FlaskConical, Sprout } from 'lucide-react'
import { useApp } from '../store'
import { RowLink } from '../ui'
import { courses, type PaperSet } from './model'

export function PaperLinks({ items }: { items: PaperSet[] }) {
  const { lang } = useApp()
  if (!items.length) return null
  const si = lang === 'si'
  return (
    <div className="stack mb-6">
      {(['agri', 'chem'] as const).map((id) => {
        const papers = items.filter((p) => p.course === id)
        if (!papers.length) return null
        const first = papers[0],
          single = papers.length === 1
        return (
          <RowLink
            key={id}
            to={single ? first.url : '/questionnaires/' + id}
            title={
              'A/L ' +
              courses[id][si ? 1 : 0] +
              ' · ' +
              (single ? first.year : papers.at(-1)!.year + '–' + first.year)
            }
            sub={
              (si ? 'සිංහල මාධ්‍යය · ' : 'Sinhala medium · ') +
              (single
                ? si
                  ? 'පිළිතුරු සපයන්න'
                  : 'Practise this paper'
                : si
                  ? 'පසුගිය ප්‍රශ්න පත්‍ර ' + papers.length
                  : papers.length + ' interactive past papers')
            }
            icon={id === 'agri' ? <Sprout /> : <FlaskConical />}
          />
        )
      })}
    </div>
  )
}
