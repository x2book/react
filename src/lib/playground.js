import { useProgress } from './progress.jsx'
import { toFiles } from './runCode.js'

export const templates = [
  { name: '빈 화면', files: { 'App.jsx': `export default function App() {
  return <h1>여기에 써 보세요</h1>
}
` } },
  { name: '숫자 세기', files: { 'App.jsx': `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  console.log('지금 숫자', count)

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>더하기</button>
      <button onClick={() => setCount(0)}>처음으로</button>
    </>
  )
}
` } },
  { name: '파일과 CSS 나누기', files: { 'App.jsx': `import Card from './Card.jsx'
import './App.css'

export default function App() {
  return (
    <>
      <Card name="김개발" />
      <Card name="이기획" />
    </>
  )
}
`, 'Card.jsx': `export default function Card({ name }) {
  return <div className="name_card">{name}</div>
}
`, 'App.css': `.name_card { margin-bottom: 8px; padding: 16px; border-radius: 8px; background: #ffe066; }
` } },
  { name: '데이터 불러오기', files: { 'App.jsx': `import { useEffect, useState } from 'react'

export default function App() {
  const [foods, setFoods] = useState([])

  useEffect(() => {
    fetch('/api/foods')
      .then((res) => res.json())
      .then((data) => setFoods(data))
  }, [])

  return (
    <ul>
      {foods.map((food) => <li key={food.id}>{food.name} {food.price}원</li>)}
    </ul>
  )
}
` } },
]

const isFiles = (value) => Boolean(value) && typeof value === 'object' && typeof value['App.jsx'] === 'string' && Object.values(value).every((code) => typeof code === 'string')

// 연습장의 코드는 진도와 함께 저장됩니다.
export function usePlayground() {
  const { progress, dispatch } = useProgress()
  const saved = progress.drafts['play.files']
  const before = progress.drafts['play.before']
  const files = isFiles(saved) ? saved : templates[0].files
  const set = (key, value) => dispatch({ type: 'draft', key, value })

  return {
    files,
    canUndo: isFiles(before),
    change: (next) => set('play.files', next),
    // 다른 코드를 열 때는 지금 코드를 따로 보관해 되돌릴 수 있게 합니다.
    open: (next) => {
      set('play.before', files)
      set('play.files', toFiles(next))
    },
    undo: () => {
      set('play.before', files)
      set('play.files', before)
    },
  }
}
