export default {
  day: 20,
  title: '목록에서 지우기',
  goal: '지우기 버튼을 누른 줄만 사라지게 합니다.',
  concepts: [
    {
      title: '지우기는 "이것만 빼고 남기기"입니다',
      text: ['12일차에 배운 `filter`를 씁니다. `!==`는 "같지 않다"입니다.', '`items.filter((item) => item.id !== id)`는 "누른 것과 id가 다른 것만 남겨"라는 뜻입니다.'],
      demo: `import { useState } from 'react'

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: '우유' },
    { id: 2, name: '달걀' },
    { id: 3, name: '두부' },
  ])

  function remove(id) {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} <button onClick={() => remove(item.id)}>지우기</button>
        </li>
      ))}
    </ul>
  )
}`,
    },
    {
      title: '값을 넘길 때는 () => 를 붙입니다',
      text: ['`onClick={() => remove(item.id)}`처럼 씁니다. `() =>`가 없으면 누르기도 전에 모두 지워집니다.'],
    },
  ],
  cards: [
    { id: 'remove', ask: 'id가 같은 것만 빼고 남기려면?', formula: 'items.filter((item) => item.id ⟦!==⟧ id)', tip: '지우기 = 다른 것만 남기기.' },
    { id: 'click_with_value', ask: '누르면 remove에 item.id를 넘기려면?', formula: 'onClick={⟦() =>⟧ remove(item.id)}', tip: '값을 넘길 땐 () => 먼저.' },
  ],
  quiz: {
    pick: { ask: '[1, 2, 3].filter((n) => n !== 2)의 결과는?', options: ['[2]', '[1, 3]', '[1, 2, 3]'], answer: 1, why: '2와 다른 것만 남습니다.' },
    word: { ask: '누른 할 일을 지우세요.', code: 'setTodos(todos.⟦filter⟧((todo) => todo.id ⟦!==⟧ id))', extra: ['===', 'map'] },
    line: { ask: '누르면 remove(todo.id)를 실행하는 부분만 써 보세요. onClick부터 쓰세요.', answer: 'onClick={() => remove(todo.id)}', hint: 'onClick={__ __ remove(todo.id)}', open: true },
  },
  live: [
    {
      mission: '거꾸로 됐습니다. 누른 것만 남습니다. `===`를 `!==`로 바꿔 보세요.',
      code: `import { useState } from 'react'

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: '우유' },
    { id: 2, name: '달걀' },
    { id: 3, name: '두부' },
  ])

  function remove(id) {
    setItems(items.filter((item) => item.id === id))
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} <button onClick={() => remove(item.id)}>지우기</button>
        </li>
      ))}
    </ul>
  )
}
`,
      solution: `import { useState } from 'react'

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: '우유' },
    { id: 2, name: '달걀' },
    { id: 3, name: '두부' },
  ])

  function remove(id) {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} <button onClick={() => remove(item.id)}>지우기</button>
        </li>
      ))}
    </ul>
  )
}
`,
      check: async ({ text, count, click }) => {
        await click('지우기', 1)
        return (count('li') === 2 && !text().includes('달걀')) || '달걀을 지우면 우유와 두부가 남아야 합니다.'
      },
    },
    {
      mission: '"지우기" 버튼에 `onClick={() => remove(item.id)}`를 붙여 보세요.',
      code: `import { useState } from 'react'

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: '빨래' },
    { id: 2, name: '청소' },
  ])

  function remove(id) {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} <button>지우기</button>
        </li>
      ))}
    </ul>
  )
}
`,
      solution: `import { useState } from 'react'

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: '빨래' },
    { id: 2, name: '청소' },
  ])

  function remove(id) {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} <button onClick={() => remove(item.id)}>지우기</button>
        </li>
      ))}
    </ul>
  )
}
`,
      check: async ({ text, count, click }) => {
        await click('지우기')
        return (count('li') === 1 && text().includes('청소')) || '첫 번째 지우기를 누르면 "빨래"만 사라져야 합니다.'
      },
    },
  ],
}
