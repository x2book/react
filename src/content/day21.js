const app = (add, remove, bottom) => `import { useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState([{ id: 1, text: '리액트 공부' }])

  function add() {
    ${add}
    setText('')
  }

  function remove(id) {
    ${remove}
  }

  return (
    <>
      <h2>할 일</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={add}>추가</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text} <button onClick={() => remove(todo.id)}>지우기</button>
          </li>
        ))}
      </ul>
      ${bottom}
    </>
  )
}
`
const addDone = 'setTodos([...todos, { id: Date.now(), text: text }])'
const removeDone = 'setTodos(todos.filter((todo) => todo.id !== id))'
const todoAdd = '// 여기에 추가하는 코드'
const todoRemove = '// 여기에 지우는 코드'
const total = '<p>모두 {todos.length}개</p>'
const empty = '{todos.length === 0 && <p>할 일이 없습니다</p>}'

export default {
  day: 21,
  title: '연습: 할 일 앱',
  goal: '이번 주에 배운 것만으로 할 일 앱을 완성합니다. 새 문법은 없습니다.',
  concepts: [
    {
      title: '오늘 만들 앱입니다',
      text: ['입력창, 추가, 지우기가 모두 들어 있습니다. 직접 써 보고, 고쳐 보기에서 빠진 부분을 하나씩 채워 보세요.'],
      demo: app(addDone, removeDone, total).trimEnd(),
    },
  ],
  cards: [],
  quiz: {
    pick: { ask: '할 일을 추가한 뒤 입력창을 비우는 코드는?', options: ["setText('')", 'setTodos([])', 'text = 0'], answer: 0, why: '빈 따옴표는 빈 글자입니다.' },
    word: { ask: '추가하는 코드를 완성하세요.', code: '⟦setTodos⟧([⟦...todos⟧, { id: ⟦Date.now()⟧, text: text }])', extra: ['setText'] },
    line: { ask: '할 일의 개수를 보여 주는 p 태그를 써 보세요. 글자는 빼고 숫자만 보여 줍니다.', answer: '<p>{todos.length}</p>', hint: '<p>{todos.______}</p>' },
  },
  live: [
    {
      mission: '`// 여기에 추가하는 코드`를 지우고, 쓴 글자가 목록에 더해지게 해 보세요.',
      code: app(todoAdd, removeDone, total),
      solution: app(addDone, removeDone, total),
      check: async ({ text, count, type, click }) => {
        await type('장보기')
        await click('추가')
        return (count('li') === 2 && text().includes('장보기')) || 'setTodos([...todos, { id: Date.now(), text: text }])를 써 보세요.'
      },
    },
    {
      mission: '`// 여기에 지우는 코드`를 지우고, 누른 할 일만 사라지게 해 보세요.',
      code: app(addDone, todoRemove, total),
      solution: app(addDone, removeDone, total),
      check: async ({ text, count, type, click }) => {
        await type('장보기')
        await click('추가')
        await click('지우기')
        return (count('li') === 1 && text().includes('장보기')) || 'setTodos(todos.filter((todo) => todo.id !== id))를 써 보세요.'
      },
    },
    {
      mission: '할 일이 하나도 없을 때만 `<p>할 일이 없습니다</p>`가 나오게 해 보세요. `<p>모두 ...</p>` 자리에 쓰면 됩니다.',
      code: app(addDone, removeDone, total),
      solution: app(addDone, removeDone, empty),
      check: async ({ text, click }) => {
        if (text().includes('없습니다')) return '할 일이 있을 때는 안내가 나오지 않아야 합니다.'
        await click('지우기')
        return text().includes('없습니다') || '{todos.length === 0 && <p>할 일이 없습니다</p>}를 써 보세요. ===는 "같다"입니다.'
      },
    },
  ],
}
