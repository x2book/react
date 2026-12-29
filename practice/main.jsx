// 실습 화면의 틀입니다. 이 파일은 고치지 않아도 됩니다.
// 고칠 파일은 practice/day01/App.jsx 처럼 날짜 폴더 안에 있습니다.
import { Component, StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './practice.css'

const myFiles = import.meta.glob('./day*/App.jsx')
const answerFiles = import.meta.glob('../answers/day*/App.jsx')
const days = Object.keys(myFiles).map((path) => path.match(/day\d+/)[0]).sort()

function readHash() {
  const [day, mode] = window.location.hash.slice(1).split('-')
  return { day: days.includes(day) ? day : days[0], mode: mode === 'answer' ? 'answer' : 'mine' }
}

class ErrorBox extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) {
    return { error }
  }
  render() {
    if (this.state.error) return <pre className="pr_error">{String(this.state.error)}</pre>
    return this.props.children
  }
}

function Practice() {
  const [view, setView] = useState(readHash)
  const [loaded, setLoaded] = useState(null)
  const key = `${view.day}-${view.mode}`

  useEffect(() => {
    const onHash = () => setView(readHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    let alive = true
    const load = view.mode === 'answer' ? answerFiles[`../answers/${view.day}/App.jsx`] : myFiles[`./${view.day}/App.jsx`]
    load()
      .then((file) => alive && setLoaded({ key, App: file.default }))
      .catch((error) => alive && setLoaded({ key, error }))
    return () => {
      alive = false
    }
  }, [key, view.day, view.mode])

  const ready = loaded?.key === key
  const App = ready ? loaded.App : null

  return (
    <>
      <nav className="pr_nav">
        <div className="pr_days">
          {days.map((day) => (
            <a key={day} href={`#${day}-${view.mode}`} className={day === view.day ? 'pr_link pr_link_on' : 'pr_link'}>
              실습 {Number(day.slice(3))}
            </a>
          ))}
        </div>
        <div className="pr_days">
          <a href={`#${view.day}-mine`} className={view.mode === 'mine' ? 'pr_link pr_link_on' : 'pr_link'}>내 코드</a>
          <a href={`#${view.day}-answer`} className={view.mode === 'answer' ? 'pr_link pr_link_on' : 'pr_link'}>정답</a>
        </div>
      </nav>
      <p className="pr_path">{view.mode === 'mine' ? 'practice' : 'answers'}/{view.day}/App.jsx</p>
      <main className="pr_stage">
        {ready && loaded.error && <pre className="pr_error">{String(loaded.error)}</pre>}
        {ready && !loaded.error && !App && <pre className="pr_error">App.jsx에 export default가 없습니다.</pre>}
        {App && (
          <ErrorBox key={key}>
            <App />
          </ErrorBox>
        )}
      </main>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Practice />
  </StrictMode>,
)
