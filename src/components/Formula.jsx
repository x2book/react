import { useState } from 'react'
import { splitTokens } from '../lib/tokens.js'

// 빨간 글자가 외울 부분입니다. covered면 빨간 시트처럼 가려지고, 누르면 하나씩 보입니다.
// '--template' 같은 말이 하이픈에서 줄바꿈되지 않게 묶습니다.
const keepHyphens = (text) => text.split(/(\S*-\S*)/).map((word, i) => (i % 2 === 1 ? <span key={i} className="rs_nowrap">{word}</span> : word))

export default function Formula({ formula, covered = false }) {
  const [peeked, setPeeked] = useState([])
  return (
    <code className="rs_formula">
      {splitTokens(formula).map((part, i) => {
        if (i % 2 === 0) return <span key={i}>{keepHyphens(part)}</span>
        if (!covered || peeked.includes(i)) return <b key={i} className="rs_key">{part}</b>
        return (
          <button key={i} type="button" className="rs_key_cover" aria-label="가려진 부분 보기" onClick={() => setPeeked([...peeked, i])}>
            {part}
          </button>
        )
      })}
    </code>
  )
}
