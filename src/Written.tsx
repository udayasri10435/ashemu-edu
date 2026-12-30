import { sciencePractice } from './ol/sciencePractice'
import { historyPractice } from './ol/historyPractice'

export default function Written({ id, mode }: { id: string; mode: string }) {
  const [subject, slug] = id.split('-')
  const task = (subject === 'history' ? historyPractice : sciencePractice)[slug]
  if (!task) return null
  const show = (offset: number) => (
    <div className="grid gap-3">
      {mode !== 'si' && <p lang="en">{task[offset]}</p>}
      {mode !== 'en' && <p lang="si">{task[offset + 1]}</p>}
    </div>
  )
  return (
    <section className="rounded-2xl bg-sky-50 p-5 grid gap-3">
      <h3>
        {mode === 'en'
          ? 'Try it yourself'
          : mode === 'si'
            ? 'ඔබම උත්සාහ කරන්න'
            : 'Try it yourself · ඔබම උත්සාහ කරන්න'}
      </h3>
      {show(0)}
      <details className="pb-0">
        <summary>
          {mode === 'en'
            ? 'Show sample answer'
            : mode === 'si'
              ? 'ආදර්ශ පිළිතුර බලන්න'
              : 'Show sample answer · ආදර්ශ පිළිතුර බලන්න'}
        </summary>
        {show(2)}
      </details>
    </section>
  )
}
