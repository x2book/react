import { useState } from 'react'
import Blanks from '../components/Blanks.jsx'
import Concept from '../components/Concept.jsx'
import Icon from '../components/Icon.jsx'
import LiveEditor from '../components/LiveEditor.jsx'
import Practice from '../components/Practice.jsx'
import RecallDeck from '../components/RecallDeck.jsx'
import RingCard from '../components/RingCard.jsx'
import { cardById, getDay } from '../content/index.js'
import { dueCards, useProgress } from '../lib/progress.jsx'

// 복습일이 된 카드를 먼저 보여 주고, 없으면 어제 배운 문법을 다시 물어봅니다.
function pickRecall(progress, day) {
  const due = dueCards(progress).filter((id) => cardById[id].day < day).slice(0, 4)
  return due.length > 0 ? due : getDay(day - 1).cards.slice(0, 3).map((card) => card.id)
}

export default function DayPage({ lesson }) {
  const { day } = lesson
  const { progress, dispatch } = useProgress()
  const [recallIds] = useState(() => (day > 1 ? pickRecall(progress, day) : []))
  const steps = progress.steps[day] ?? {}
  const todos = progress.todos[day] ?? {}
  const isDone = Boolean(progress.done[day])

  const status = {
    recall: Boolean(steps.recall),
    learn: Boolean(steps.word),
    blank: Boolean(steps.word && steps.line && steps.full),
    live: Boolean(steps.live),
    practice: lesson.practice.steps.every((_, i) => todos[i]),
  }
  const sections = [
    ...(day > 1 ? [{ id: 'recall', title: '떠올리기' }] : []),
    { id: 'learn', title: '외우기' },
    { id: 'blank', title: '빈칸 채우기' },
    { id: 'live', title: '바로 고쳐 보기' },
    { id: 'practice', title: '내 PC에서 만들기' },
  ]
  const left = sections.filter((s) => ['blank', 'live', 'practice'].includes(s.id) && !status[s.id]).map((s) => s.title)
  const go = (id) => document.getElementById(`rs_step_${id}`).scrollIntoView({ behavior: 'smooth' })
  const title = (id) => <h2>{sections.find((s) => s.id === id).title}</h2>

  return (
    <div className="rs_page rs_page_wide">
      <header className="rs_day_head">
        <p className="rs_day_num">Day {day}</p>
        <h1>{lesson.title}</h1>
        <p className="rs_day_goal">{lesson.goal}</p>
      </header>
      <nav className="rs_steps" aria-label="오늘의 순서">
        {sections.map((s) => (
          <button key={s.id} type="button" className="rs_step_btn" onClick={() => go(s.id)}>
            {status[s.id] && <><Icon name="check" /><span className="rs_sr">완료</span></>}
            {s.title}
          </button>
        ))}
      </nav>

      {day > 1 && (
        <section id="rs_step_recall" className="rs_step">
          {title('recall')}
          <p>새로 배우기 전에 앞에서 외운 것을 먼저 꺼내 봅니다.</p>
          <RecallDeck ids={recallIds} onFinish={() => dispatch({ type: 'step', day, step: 'recall' })} />
        </section>
      )}

      <section id="rs_step_learn" className="rs_step">
        {title('learn')}
        {lesson.concepts.map((concept) => <Concept key={concept.title} concept={concept} />)}
        <h3 className="rs_formula_title">오늘 외울 공식 {lesson.cards.length}개</h3>
        <p>빨간 글자가 외울 부분입니다. 빨간 시트를 덮고 말해 본 뒤, 가려진 곳을 눌러 확인하세요.</p>
        <div className="rs_ring_grid">{lesson.cards.map((card) => <RingCard key={card.id} card={card} />)}</div>
      </section>

      <section id="rs_step_blank" className="rs_step">
        {title('blank')}
        <p>단어, 한 줄, 전체 순서로 점점 많이 씁니다. 띄어쓰기와 따옴표 종류는 달라도 됩니다.</p>
        <Blanks day={day} blanks={lesson.blanks} />
      </section>

      <section id="rs_step_live" className="rs_step">
        {title('live')}
        <LiveEditor day={day} live={lesson.live} />
      </section>

      <section id="rs_step_practice" className="rs_step">
        {title('practice')}
        <Practice day={day} practice={lesson.practice} />
      </section>

      <footer className="rs_finish">
        {isDone ? (
          <>
            <h2>Day {day} 학습을 끝냈습니다</h2>
            <p>오늘 외운 공식 {lesson.cards.length}개는 복습 카드에 들어갔습니다.</p>
            {getDay(day + 1) ? <a className="rs_btn rs_btn_yellow" href={`#day-${day + 1}`}>Day {day + 1}로 가기</a> : <p>다음 일차는 준비 중입니다.</p>}
          </>
        ) : (
          <>
            <h2>Day {day} 마무리</h2>
            {left.length > 0 ? <p>남은 단계: {left.join(', ')}</p> : <p>모든 단계를 마쳤습니다. 끝내면 다음 날이 열립니다.</p>}
            {left.length === 0 && <button type="button" className="rs_btn rs_btn_yellow" onClick={() => dispatch({ type: 'finish', day })}>Day {day} 끝내기</button>}
          </>
        )}
      </footer>
    </div>
  )
}
