import Sidebar from './components/Sidebar.jsx'
import { courseOf, courses, getDay } from './content/index.js'
import { isOpen, nextDay, useProgress } from './lib/progress.jsx'
import { useHash } from './lib/useHash.js'
import ChallengePage from './pages/ChallengePage.jsx'
import DayPage from './pages/DayPage.jsx'
import DictionaryPage from './pages/DictionaryPage.jsx'
import HomePage from './pages/HomePage.jsx'
import LockedPage from './pages/LockedPage.jsx'
import PlaygroundPage from './pages/PlaygroundPage.jsx'
import ReviewPage from './pages/ReviewPage.jsx'
import SetupPage from './pages/SetupPage.jsx'

export default function App() {
  const hash = useHash()
  const { progress } = useProgress()
  const dayNumber = Number(/^day-(\d+)$/.exec(hash)?.[1])
  const lesson = getDay(dayNumber)

  // #basic, #middle은 고른 과정을, 다른 화면은 지금 공부하는 과정을 보여 줍니다.
  const course = courses.find((c) => c.id === hash) ?? courseOf(lesson?.day ?? nextDay(progress)?.day ?? 60)

  let page = <HomePage key={course.id} course={course} />
  if (hash === 'review') page = <ReviewPage />
  if (hash === 'dictionary') page = <DictionaryPage />
  if (hash === 'playground') page = <PlaygroundPage />
  if (hash === 'challenge') page = <ChallengePage />
  if (hash === 'setup') page = <SetupPage />
  // key를 날짜로 주면 날짜가 바뀔 때 화면이 새로 시작됩니다.
  if (lesson) page = isOpen(progress, lesson.day) ? <DayPage key={lesson.day} lesson={lesson} /> : <LockedPage day={lesson.day} />

  return (
    <div className="rs_app">
      <Sidebar current={hash} course={course} />
      <main className="rs_main">{page}</main>
    </div>
  )
}
