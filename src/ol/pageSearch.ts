import { useEffect, useMemo, useState } from 'react'
import { books, fold } from './notes'

export type Mode = 'en' | 'si' | 'both'
type PageText = {
  kind: 'text' | 'scan' | 'partial' | 'blank' | 'front'
  pairs: [string, string][]
}
export type PageHit = { page: number; line: string }
const files = import.meta.glob<{ default: PageText[] }>('./pages/*.json')
export type IndexedPage = PageText & { number: number; index: string[][] }
const cache = new Map<string, Promise<IndexedPage[]>>()

export function loadBook(id: string) {
  const saved = cache.get(id)
  if (saved) return saved
  const pending = files['./pages/' + id + '.json']()
    .then(({ default: pages }) =>
      pages.map((page, i) => ({
        ...page,
        number: i + 1,
        index: page.pairs.map((pair) => pair.map(fold)),
      })),
    )
    .catch((err) => {
      cache.delete(id)
      throw err
    })
  cache.set(id, pending)
  return pending
}

export function findPages(pages: IndexedPage[], q: string, mode: Mode = 'both') {
  const hits: PageHit[] = []
  for (const p of pages) {
    for (let i = 0; i < p.index.length; i++) {
      const [en, si] = p.index[i]
      const side = mode !== 'si' && en.includes(q) ? 0 : mode !== 'en' && si.includes(q) ? 1 : -1
      if (side === -1) continue
      hits.push({ page: p.number, line: p.pairs[i][side] })
      break
    }
  }
  return hits
}

// Keep book data out of the main bundle. Fetch the library only after a search starts.
export function usePageIndex(query: string) {
  const key = fold(query.trim())
  const [library, setLibrary] = useState<Record<string, IndexedPage[]>>({})
  const [attempt, retry] = useState(0)
  const [error, setError] = useState(false)
  const active = !!key
  useEffect(() => {
    if (!active) return
    let cancelled = false
    const timer = setTimeout(async () => {
      const results = await Promise.allSettled(books.map((b) => loadBook(b.id)))
      if (cancelled) return
      const entries: Record<string, IndexedPage[]> = {}
      results.forEach((r, i) => {
        if (r.status === 'fulfilled') entries[books[i].id] = r.value
      })
      setLibrary(entries)
      setError(results.some((r) => r.status === 'rejected'))
    }, 180)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [active, attempt])
  const hits = useMemo(() => {
    const found: Record<string, PageHit[] | undefined> = {}
    if (key)
      for (const [id, pages] of Object.entries(library)) {
        const matches = findPages(pages, key)
        if (matches.length) found[id] = matches
      }
    return found
  }, [key, library])
  return {
    hits,
    loading: active && !error && Object.keys(library).length < books.length,
    error: active && error,
    retry: () => {
      setError(false)
      retry((n) => n + 1)
    },
  }
}
