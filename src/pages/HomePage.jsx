import ProgressTools from '../components/ProgressTools.jsx'
import RingCard from '../components/RingCard.jsx'
import { cardById, courses } from '../content/index.js'
import { doneCount, dueCards, nextDay, useProgress } from '../lib/progress.jsx'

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

export default function HomePage({ course }) {
  const { progress } = useProgress()
  const lesson = nextDay(progress, course)
  const dueCount = dueCards(progress).length
  // 연습하는 날처럼 외울 공식이 없으면 기본 카드를 보여 줍니다.
  const heroCard = lesson?.cards[0] ?? cardById.map
  const [basic] = courses
  const isEarly = course !== basic && doneCount(progress, basic) < basic.to

  return (
    <>
      <section className="rs_hero">
        <div className="rs_hero_text">
          <h1>{lesson ? `Day ${lesson.day}, ${lesson.title}` : `${course.name} 30일을 모두 끝냈습니다`}</h1>
          <p>{lesson ? lesson.goal : '이제 연습장에서 만들고 싶은 것을 만들어 보세요. 복습 카드도 계속 나옵니다.'}</p>
          {isEarly && <p>기초 30일을 마친 뒤에 시작하면 훨씬 쉽습니다. 먼저 둘러봐도 괜찮습니다.</p>}
          <div className="rs_row">
            {lesson && <a className="rs_btn rs_btn_main" href={`#day-${lesson.day}`}>Day {lesson.day} 시작하기</a>}
            {!lesson && course === basic && <a className="rs_btn rs_btn_main" href="#middle">중급 30일 보기</a>}
            {!lesson && <a className="rs_btn" href="#playground">연습장 열기</a>}
            {dueCount > 0 && <a className="rs_btn" href="#review">복습 카드 {dueCount}장 보기</a>}
          </div>
        </div>
        <RingCard key={heroCard.id} card={heroCard} startCovered />
      </section>
      <section className="rs_plan">
        <nav className="rs_row" aria-label="과정 고르기">
          {courses.map((c) => <a key={c.id} href={`#${c.id}`} className="rs_mission_tab" aria-current={c === course ? 'true' : undefined}>{c.name} 30일</a>)}
        </nav>
        <h2>{course.name} 30일 계획</h2>
        <p>{course.intro} 하루를 끝내면 태그가 닫힙니다.</p>
        <div className="rs_plan_grid">
          {course.weeks.map((week) => (
            <section key={week.name}>
              <h3>{week.name} {week.title}</h3>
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
