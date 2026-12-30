import { writtenTask } from './ol/practice'

export default function Written({ id, mode }: { id: string; mode: string }) {
  const task = writtenTask(id)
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
      <label className="grid gap-1">
        <small>
          {mode !== 'si' && 'Try your answer here. This draft clears when you leave.'}
          {mode === 'both' && ' '}
          {mode !== 'en' && <span lang="si">පිළිතුර ලියා බලන්න. පිටුවෙන් ඉවත් වූ විට එය මැකේ.</span>}
        </small>
        <textarea rows={3} maxLength={2400} className="w-full" autoComplete="off" />
      </label>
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
