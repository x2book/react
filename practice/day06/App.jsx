// 6일차: 배열로 목록 그리기

const todos = [
  { id: 1, text: '리액트 6일차 공부', done: true },
  { id: 2, text: '점심 약속', done: false },
  { id: 3, text: '회의 자료 정리', done: false },
  { id: 4, text: '운동 가기', done: true },
]

export default function App() {
  return (
    <div>
      <h1>할 일 {todos.length}개</h1>
      <ul>
        {/* 할 일 1. todos.map 으로 <li>를 그리고 key 넣기 */}
        {/* 할 일 2. done이 true면 글자 앞에 "완료: " 붙이기 */}
      </ul>

      <h2>아직 안 한 일</h2>
      <ul>
        {/* 할 일 3. filter로 done이 false인 것만 골라서 그리기 */}
      </ul>
    </div>
  )
}
