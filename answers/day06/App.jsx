const todos = [
  { id: 1, text: '리액트 6일차 공부', done: true },
  { id: 2, text: '점심 약속', done: false },
  { id: 3, text: '회의 자료 정리', done: false },
  { id: 4, text: '운동 가기', done: true },
]

export default function App() {
  const notDone = todos.filter((todo) => !todo.done)

  return (
    <div>
      <h1>할 일 {todos.length}개</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.done && '완료: '}
            {todo.text}
          </li>
        ))}
      </ul>

      <h2>아직 안 한 일</h2>
      <ul>
        {notDone.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  )
}
