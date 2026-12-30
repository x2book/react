import { useState } from 'react'
import Concept from '../components/Concept.jsx'
import Icon from '../components/Icon.jsx'
import LiveEditor from '../components/LiveEditor.jsx'
import Quiz from '../components/Quiz.jsx'
import RecallDeck from '../components/RecallDeck.jsx'
import RingCard from '../components/RingCard.jsx'
import { cardById, cards, courseOf, getDay } from '../content/index.js'
import { dueCards, useProgress } from '../lib/progress.jsx'

// 복습일이 된 카드를 먼저 보여 주고, 없으면 가장 최근에 배운 공식을 다시 물어봅니다.
function pickRecall(progress, day) {
  const due = dueCards(progress).filter((id) => cardById[id].day < day).slice(0, 3)
  return due.length > 0 ? due : cards.filter((card) => card.day < day).slice(-2).map((card) => card.id)
}

export default function DayPage({ lesson }) {
  const { day } = lesson
  const course = courseOf(day)
  const { progress, dispatch } = useProgress()
  const [recallIds] = useState(() => pickRecall(progress, day))
  const steps = progress.steps[day] ?? {}
  const isDone = Boolean(progress.done[day])

  const status = {
    recall: Boolean(steps.recall),
    quiz: Boolean(steps.pick && steps.word && steps.line),
    live: lesson.live.every((_, i) => steps[`m${i}`]),
  }
  const sections = [
    ...(recallIds.length > 0 ? [{ id: 'recall', title: '떠올리기' }] : []),
    { id: 'learn', title: '배우기' },
    { id: 'quiz', title: '퀴즈' },
    { id: 'live', title: '고쳐 보기' },
  ]
  const left = sections.filter((s) => ['quiz', 'live'].includes(s.id) && !status[s.id]).map((s) => s.title)
  const go = (id) => document.getElementById(`rs_step_${id}`).scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="rs_page rs_page_wide">
      <header className="rs_day_head">
        <p className="rs_day_num">{course.name} Day {day}</p>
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

      {recallIds.length > 0 && (
        <section id="rs_step_recall" className="rs_step">
          <h2>떠올리기</h2>
          <p>앞에서 외운 것을 먼저 꺼내 봅니다. 기억이 안 나도 괜찮습니다.</p>
          <RecallDeck ids={recallIds} onFinish={() => dispatch({ type: 'step', day, step: 'recall' })} />
        </section>
      )}

      <section id="rs_step_learn" className="rs_step">
        <h2>배우기</h2>
        {lesson.concepts.map((concept) => <Concept key={concept.title} concept={concept} />)}
        {lesson.cards.length > 0 && (
          <>
            <h3 className="rs_formula_title">오늘 외울 공식 {lesson.cards.length}개</h3>
            <p>빨간 글자만 외우세요. 빨간 시트를 덮고 말해 본 뒤, 가려진 곳을 눌러 확인합니다.</p>
            <div className="rs_ring_grid">{lesson.cards.map((card) => <RingCard key={card.id} card={card} />)}</div>
          </>
        )}
        {lesson.docs && <p>공식 문서에서 더 보기: <a href={lesson.docs.url} target="_blank" rel="noreferrer">{lesson.docs.title}</a></p>}
      </section>

      <section id="rs_step_quiz" className="rs_step">
        <h2>퀴즈</h2>
        <Quiz day={day} quiz={lesson.quiz} />
      </section>

      <section id="rs_step_live" className="rs_step">
        <h2>고쳐 보기</h2>
        <p>코드를 고치면 화면이 바로 바뀝니다. 망가져도 "처음 코드로"를 누르면 됩니다. 미션에서 밑줄 친 코드는 누르면 복사됩니다.</p>
        <LiveEditor day={day} missions={lesson.live} />
      </section>

      <footer className="rs_finish">
        {isDone ? (
          <>
            <h2>Day {day} 학습을 끝냈습니다</h2>
            {lesson.cards.length > 0 && <p>오늘 외운 공식은 복습 카드에 들어갔습니다.</p>}
            {day === course.to && getDay(day + 1) && <p>{course.name} 30일을 모두 마쳤습니다. 이제 중급 30일이 이어집니다.</p>}
            {getDay(day + 1) ? <a className="rs_btn rs_btn_yellow" href={`#day-${day + 1}`}>Day {day + 1}로 가기</a> : <><p>60일을 모두 마쳤습니다. 이제 만들고 싶은 것을 직접 만들어 보세요.</p><a className="rs_btn rs_btn_yellow" href="#playground">연습장 열기</a></>}
          </>
        ) : (
          <>
            <h2>Day {day} 마무리</h2>
            {left.length > 0 ? <p>남은 것: {left.join(', ')}</p> : <p>모두 해냈습니다. 끝내면 다음 날이 열립니다.</p>}
            {left.length === 0 && <button type="button" className="rs_btn rs_btn_yellow" onClick={() => dispatch({ type: 'finish', day })}>Day {day} 끝내기</button>}
          </>
        )}
      </footer>
    </div>
  )
}
