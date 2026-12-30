import { useEffect, useRef, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { makeCards, type CardSource } from './ol/cards'

export default function Cards({
  source,
  si,
  close,
}: {
  source: CardSource
  si: boolean
  close: () => void
}) {
  const [original] = useState(() => makeCards(source))
  const [deck, setDeck] = useState(original)
  const [retry, setRetry] = useState<typeof deck>([])
  const [index, setIndex] = useState(0)
  const [shown, reveal] = useState(false)
  const [sinhala, language] = useState(si)
  const title = useRef<HTMLHeadingElement>(null)
  const answer = useRef<HTMLDivElement>(null)
  const lang = sinhala ? 1 : 0
  const card = deck[index]
  const tr = (en: string, sl: string) => (sinhala ? sl : en)

  useEffect(() => {
    if (shown) answer.current?.focus()
    else title.current?.focus()
  }, [deck, index, shown])

  function next(needsWork: boolean) {
    if (needsWork) setRetry([...retry, card])
    setIndex(index + 1)
    reveal(false)
  }

  function restart(cards: typeof deck) {
    setDeck(cards)
    setRetry([])
    setIndex(0)
  }

  if (!original.length)
    return (
      <p>{tr('No matching questions for this version of the lesson.', 'මෙම පාඩමට ගැළපෙන ප්‍රශ්න නැත.')}</p>
    )
  return (
    <div className="stack recall" lang={sinhala ? 'si' : 'en'}>
      <div className="between">
        <strong>
          {Math.min(index + 1, deck.length)} / {deck.length}
        </strong>
        <div className="flex gap-1">
          <button className="chip" aria-pressed={!sinhala} onClick={() => language(false)}>
            English
          </button>
          <button className="chip" aria-pressed={sinhala} onClick={() => language(true)}>
            සිංහල
          </button>
        </div>
      </div>
      <progress
        className="w-full h-2 accent-blue-600"
        value={index}
        max={deck.length}
        aria-label={tr('Cards completed', 'අවසන් කළ කාඩ්පත්')}
      />
      {card ? (
        <div className="stack" key={index}>
          <h3 tabIndex={-1} ref={title}>
            {card.title[lang]}
          </h3>
          <div className="grid gap-4 rounded-2xl bg-sky-50 p-4">
            <p className="font-semibold text-blue-950">{card.prompt[lang]}</p>
            <textarea
              rows={2}
              aria-label={tr('Practice answer', 'පුහුණු පිළිතුර')}
              autoComplete="off"
              maxLength={2400}
              placeholder={tr('Try an answer or say it aloud', 'පිළිතුර ලියන්න හෝ හඬ නගා කියන්න')}
            />
          </div>
          {shown ? (
            <>
              <div className="stack rounded-2xl bg-emerald-50 p-4" tabIndex={-1} ref={answer}>
                <small>{tr('Sample answer', 'ආදර්ශ පිළිතුර')}</small>
                <strong>{card.answer[lang]}</strong>
                {card.explanation && <p>{card.explanation[lang]}</p>}
                <Link
                  to={'/lesson/' + card.lessonId}
                  className="link justify-self-start"
                  onClick={close}
                >
                  {tr('Review this lesson', 'පාඩම නැවත බලන්න')}
                </Link>
              </div>
              <div className="buttons">
                <button className="btn outline" onClick={() => next(true)}>
                  <RotateCcw size={16} />
                  {tr('Review again', 'නැවත පුහුණු වන්න')}
                </button>
                <button className="btn" onClick={() => next(false)}>
                  <Check size={16} />
                  {tr('I knew it', 'මට මතකයි')}
                </button>
              </div>
            </>
          ) : (
            <button className="btn" onClick={() => reveal(true)}>
              {tr('Show answer', 'පිළිතුර බලන්න')}
            </button>
          )}
        </div>
      ) : (
        <div className="stack">
          <h3 tabIndex={-1} ref={title}>
            {tr('Round complete', 'වටය අවසන්')}
          </h3>
          <p>
            {tr('Remembered', 'මතකයි')} · {deck.length - retry.length}
            {'  /  '}
            {tr('To practise', 'පුහුණු වීමට')} · {retry.length}
          </p>
          {retry.length > 0 && (
            <button className="btn" onClick={() => restart(retry)}>
              {tr('Repeat selected cards', 'තෝරාගත් කාඩ්පත් නැවත බලන්න')} ({retry.length})
            </button>
          )}
          <div className="buttons">
            <button className="btn outline" onClick={() => restart(original)}>
              {tr('Start over', 'මුල සිට')}
            </button>
            <button className="link" onClick={close}>
              {tr('Finish', 'අවසන් කරන්න')}
            </button>
          </div>
        </div>
      )}
      <small>
        {tr(
          'Self-check only. Practice answers are temporary and do not affect exam marks.',
          'ස්වයං ඇගයීමක් පමණි. පුහුණු පිළිතුරු තාවකාලිකයි. විභාග ලකුණු වෙනස් නොවේ.',
        )}
      </small>
    </div>
  )
}
