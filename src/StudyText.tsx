import { formulaKey, normalize } from './studySearch'

export const languages = ['en', 'si']

export function Language({ mode, select }: { mode: string; select: (s: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1" role="group" aria-label="Reading language">
      {['both', ...languages].map((v, i) => (
        <button
          key={v}
          type="button"
          className="chip"
          aria-pressed={mode === v}
          onClick={() => select(v)}
        >
          {['Both', 'English', 'සිංහල'][i]}
        </button>
      ))}
    </div>
  )
}

// Preserve the displayed subscripts and joiners when the search uses plain keyboard text.
export function Highlight({ text, query }: { text: string; query: string }) {
  const formula = /[=^]/.test(query)
  const fold = formula ? formulaKey : normalize
  const term = fold(query)
  if (!term || !fold(text).includes(term)) return text
  const offsets: number[] = []
  let folded = ''
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    const value = !formula && /\s/.test(ch) ? (folded.endsWith(' ') ? '' : ' ') : fold(ch)
    for (let j = 0; j < value.length; j++) offsets.push(i)
    folded += value
  }
  offsets.push(text.length)
  const parts = []
  let cursor = 0
  for (let pos = folded.indexOf(term); pos !== -1; pos = folded.indexOf(term, pos + term.length)) {
    if (offsets[pos] < cursor) continue
    parts.push(text.slice(cursor, offsets[pos]))
    cursor = offsets[pos + term.length - 1] + 1
    parts.push(<mark key={pos}>{text.slice(offsets[pos], cursor)}</mark>)
  }
  return (
    <>
      {parts}
      {text.slice(cursor)}
    </>
  )
}

export function Columns({
  mode,
  title,
  body,
  query = '',
}: {
  mode: string
  title?: string[]
  body: string[]
  query?: string
}) {
  return (
    <div className={'unit-text ' + mode}>
      {languages.map(
        (lang, i) =>
          (mode === 'both' || mode === lang) && (
            <div key={lang} lang={lang}>
              {title && (
                <h3>
                  <Highlight text={title[i]} query={query} />
                </h3>
              )}
              <p>
                <Highlight text={body[i]} query={query} />
              </p>
            </div>
          ),
      )}
    </div>
  )
}
