import ProgressTools from '../components/ProgressTools.jsx'
import RingCard from '../components/RingCard.jsx'
import { cardById, weeks } from '../content/index.js'
import { dueCards, nextDay, useProgress } from '../lib/progress.jsx'

// 끝낸 날은 <Day1 /> 처럼 태그가 닫히고, 아직이면 <Day1> 로 열려 있습니다.
function PlanDay({ day, title }) {
  const { progress } = useProgress()
  const isDone = Boolean(progress.done[day])
  const tag = <code className={isDone ? 'rs_plan_tag rs_plan_done' : 'rs_plan_tag'}>{isDone ? `<Day${day} />` : `<Day${day}>`}</code>
  return (
    <li className="rs_plan_day">
      <a href={`#day-${day}`}>{tag}{title}</a>
    </li>
  )
}

export default function HomePage() {
  const { progress } = useProgress()
  const lesson = nextDay(progress)
  const dueCount = dueCards(progress).length
  const heroCard = lesson ? lesson.cards[0] : cardById.map

  return (
    <>
      <section className="rs_hero">
        <div className="rs_hero_text">
          <h1>{lesson ? `Day ${lesson.day}, ${lesson.title}` : '30일을 모두 끝냈습니다'}</h1>
          <p>{lesson ? lesson.goal : '이제 연습장에서 만들고 싶은 것을 만들어 보세요. 복습 카드도 계속 나옵니다.'}</p>
          <div className="rs_row">
            {lesson && <a className="rs_btn rs_btn_main" href={`#day-${lesson.day}`}>Day {lesson.day} 시작하기</a>}
            {!lesson && <a className="rs_btn rs_btn_main" href="#playground">연습장 열기</a>}
            {dueCount > 0 && <a className="rs_btn" href="#review">복습 카드 {dueCount}장 보기</a>}
          </div>
        </div>
        <RingCard key={heroCard.id} card={heroCard} startCovered />
      </section>
      <section className="rs_plan">
        <h2>30일 계획</h2>
        <p>하루를 끝내면 태그가 닫힙니다.</p>
        <div className="rs_plan_grid">
          {weeks.map((week, index) => (
            <section key={week.name}>
              <h3>{index + 1}주차 {week.title}</h3>
              <ul className="rs_plan_list">
                {week.titles.map((title, i) => <PlanDay key={title} day={week.from + i} title={title} />)}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <ProgressTools />
    </>
  )
}
