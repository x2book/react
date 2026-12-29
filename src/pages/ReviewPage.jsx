import { useState } from 'react'
import RecallDeck from '../components/RecallDeck.jsx'
import { dueCards, nextDay, useProgress } from '../lib/progress.jsx'

function upcoming(cards) {
  const dates = Object.values(cards).map((card) => card.due).filter(Boolean).sort()
  return dates[0]
}

export default function ReviewPage() {
  const { progress } = useProgress()
  // 복습하는 동안 목록이 줄어들지 않도록 처음 목록을 기억합니다.
  const [ids] = useState(() => dueCards(progress))
  const next = upcoming(progress.cards)
  const lesson = nextDay(progress)

  return (
    <div className="rs_page">
      <h1>오늘 복습</h1>
      {ids.length > 0 ? (
        <>
          <p>질문을 보고 먼저 소리 내어 말하거나 손으로 써 본 뒤 답을 여세요.</p>
          <RecallDeck ids={ids} />
        </>
      ) : (
        <>
          <p>{next ? `오늘 볼 카드가 없습니다. 다음 복습일은 ${next}입니다.` : '하루를 끝내면 그날 배운 문법이 카드로 쌓이고, 다음 날부터 여기에 나옵니다.'}</p>
          {lesson && <a className="rs_btn rs_btn_main" href={`#day-${lesson.day}`}>Day {lesson.day} 공부하기</a>}
        </>
      )}
    </div>
  )
}
