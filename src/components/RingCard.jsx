import { useState } from 'react'
import { plainFormula } from '../lib/tokens.js'
import CopyButton from './CopyButton.jsx'
import Formula from './Formula.jsx'

export default function RingCard({ card, startCovered = false }) {
  const [covered, setCovered] = useState(startCovered)
  return (
    <article className="rs_ring">
      <h3 className="rs_ring_ask">{card.ask}</h3>
      <Formula key={String(covered)} formula={card.formula} covered={covered} />
      <p className="rs_ring_tip">{card.tip}</p>
      <div className="rs_ring_foot">
        <button type="button" className="rs_sheet" aria-pressed={covered} onClick={() => setCovered(!covered)}>
          {covered ? '빨간 시트 걷기' : '빨간 시트 덮기'}
        </button>
        <CopyButton text={plainFormula(card.formula)} />
      </div>
    </article>
  )
}
