import { useState } from 'react'
import { cardById } from '../content/index.js'
import { useProgress } from '../lib/progress.jsx'
import Formula from './Formula.jsx'

// 질문을 보고 떠올린 뒤 답을 확인합니다. 복습일이 된 카드만 다음 복습일이 바뀝니다.
export default function RecallDeck({ ids, onFinish }) {
  const { dispatch } = useProgress()
  const [index, setIndex] = useState(0)
  const [isShown, setShown] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)

  if (index >= ids.length) {
    return <p className="rs_deck_end" role="status">{ids.length}장 중 {correctCount}장을 떠올렸습니다.</p>
  }

  const card = cardById[ids[index]]
  function grade(correct) {
    dispatch({ type: 'grade', id: card.id, correct })
    if (correct) setCorrectCount(correctCount + 1)
    setShown(false)
    setIndex(index + 1)
    if (index + 1 === ids.length) onFinish?.()
  }

  return (
    <article className="rs_ring rs_deck">
      <p className="rs_deck_count">{ids.length}장 중 {index + 1}번째 (Day {card.day})</p>
      <h3 className="rs_ring_ask">{card.ask}</h3>
      {isShown ? (
        <>
          <Formula formula={card.formula} />
          <p className="rs_ring_tip">{card.tip}</p>
          <div className="rs_row">
            <button type="button" className="rs_btn rs_btn_main" onClick={() => grade(true)}>기억났어요</button>
            <button type="button" className="rs_btn" onClick={() => grade(false)}>못 떠올렸어요</button>
          </div>
        </>
      ) : (
        <button type="button" className="rs_btn rs_btn_main" onClick={() => setShown(true)}>답 보기</button>
      )}
    </article>
  )
}
