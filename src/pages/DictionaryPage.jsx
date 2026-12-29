import { useState } from 'react'
import RingCard from '../components/RingCard.jsx'
import { cards, getDay } from '../content/index.js'
import { plainFormula } from '../lib/tokens.js'

export default function DictionaryPage() {
  const [query, setQuery] = useState('')
  const word = query.trim().toLowerCase()
  const found = cards.filter((card) => `${getDay(card.day).title} ${card.ask} ${plainFormula(card.formula)} ${card.tip}`.toLowerCase().includes(word))

  return (
    <div className="rs_page rs_page_wide">
      <h1>문법 사전</h1>
      <label className="rs_field">
        찾을 문법이나 하고 싶은 일
        <input id="rs_dict_query" type="search" value={query} placeholder="예: map, 불러오기, 조건" onChange={(event) => setQuery(event.target.value)} />
      </label>
      <p aria-live="polite">{found.length > 0 ? `${found.length}개` : `"${query}"에 맞는 문법이 없습니다. 다른 말로 찾아보세요.`}</p>
      <div className="rs_ring_grid">
        {found.map((card) => (
          <div key={card.id}>
            <RingCard card={card} />
            <a className="rs_ring_day" href={`#day-${card.day}`}>Day {card.day}에서 배움</a>
          </div>
        ))}
      </div>
    </div>
  )
}
