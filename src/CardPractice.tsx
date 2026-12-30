import { lazy, Suspense, useState } from 'react'
import { Layers } from 'lucide-react'
import type { CardSource } from './ol/cards'
import { Modal } from './ui'

const Cards = lazy(() => import('./Cards'))

export function CardPractice({ si, ...source }: CardSource & { si: boolean }) {
  const [open, show] = useState(false)
  const label =
    'missed' in source
      ? si
        ? 'වැරදුණු ප්‍රශ්න පුහුණු වන්න'
        : 'Practise missed questions'
      : 'grade' in source
        ? si
          ? 'පුහුණු කාඩ්පත්'
          : 'Review cards'
        : si
          ? 'කාඩ්පත් සමඟ පුහුණු වන්න'
          : 'Practise with cards'
  return (
    <>
      <button type="button" className="link" onClick={() => show(true)} aria-haspopup="dialog">
        <Layers size={17} />
        {label}
      </button>
      {open && (
        <Modal title={label} close={() => show(false)}>
          <Suspense fallback={<p role="status">{si ? 'රැඳී සිටින්න…' : 'Loading cards…'}</p>}>
            <Cards source={source} si={si} close={() => show(false)} />
          </Suspense>
        </Modal>
      )}
    </>
  )
}
