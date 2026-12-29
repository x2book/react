export default {
  day: 19,
  title: '목록에 추가하기',
  goal: '버튼을 누르면 목록이 한 줄 늘어나게 합니다.',
  concepts: [
    {
      title: '...은 "원래 있던 것 모두"입니다',
      text: ['`[...numbers, 4]`는 "원래 있던 것 모두, 그리고 4"입니다. 점 세 개를 빼먹으면 원래 있던 것이 사라집니다.'],
      demo: `import { useState } from 'react'

export default function App() {
  const [numbers, setNumbers] = useState([1, 2, 3])

  return (
    <>
      <button onClick={() => setNumbers([...numbers, numbers.length + 1])}>
        번호표 뽑기
      </button>
      <ul>
        {numbers.map((n) => <li key={n}>{n}번</li>)}
      </ul>
    </>
  )
}`,
    },
    {
      title: '새로 넣는 것에도 이름표(id)가 필요합니다',
      text: ['`Date.now()`는 지금 시각을 긴 숫자로 알려 줍니다. 겹치지 않아서 id로 쓰기 좋습니다.', '추가한 뒤 `setText(\'\')`를 하면 입력창이 비워집니다.'],
      demo: `import { useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const [items, setItems] = useState([{ id: 1, name: '우유' }])

  function add() {
    setItems([...items, { id: Date.now(), name: text }])
    setText('')
  }

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={add}>추가</button>
      <ul>
        {items.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
    </>
  )
}`,
    },
  ],
  cards: [
    { id: 'spread', ask: 'items 맨 뒤에 newItem을 더하려면?', formula: 'setItems([⟦...items⟧, newItem])', tip: '점 세 개 = 원래 있던 것 모두.' },
    { id: 'date_id', ask: '겹치지 않는 id를 쉽게 만들려면?', formula: '{ id: ⟦Date.now()⟧, name: text }', tip: '지금 시각 숫자는 겹치지 않는다.' },
  ],
  quiz: {
    pick: { ask: "items가 ['가', '나']일 때 [...items, '다']의 결과는?", options: ["['다']", "['가', '나', '다']", "['다', '가', '나']"], answer: 1, why: '원래 있던 것이 먼저 오고, 새것이 뒤에 붙습니다.' },
    word: { ask: '새 메뉴를 뒤에 더하세요.', code: '⟦setMenus⟧([⟦...menus⟧, newMenu])', extra: ['menus'] },
    line: { ask: 'todos 뒤에 newTodo를 더하는 한 줄을 써 보세요. 바꾸는 함수는 setTodos입니다.', answer: 'setTodos([...todos, newTodo])', hint: 'setTodos([___todos, newTodo])' },
  },
  live: [
    {
      mission: '누르면 원래 있던 번호가 사라집니다. `[` 바로 뒤에 `...numbers, `를 넣어 고쳐 보세요.',
      code: `import { useState } from 'react'

export default function App() {
  const [numbers, setNumbers] = useState([1, 2, 3])

  return (
    <>
      <button onClick={() => setNumbers([numbers.length + 1])}>뽑기</button>
      <ul>
        {numbers.map((n) => <li key={n}>{n}번</li>)}
      </ul>
    </>
  )
}
`,
      solution: `import { useState } from 'react'

export default function App() {
  const [numbers, setNumbers] = useState([1, 2, 3])

  return (
    <>
      <button onClick={() => setNumbers([...numbers, numbers.length + 1])}>뽑기</button>
      <ul>
        {numbers.map((n) => <li key={n}>{n}번</li>)}
      </ul>
    </>
  )
}
`,
      check: async ({ count, click }) => {
        await click('뽑기')
        return count('li') === 4 || `누른 뒤 목록이 4줄이어야 하는데 ${count('li')}줄입니다.`
      },
    },
    {
      mission: '무엇을 쓰든 "새 물건"만 추가됩니다. `\'새 물건\'`을 `text`로 바꿔 보세요. 따옴표도 지웁니다.',
      code: `import { useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const [items, setItems] = useState([{ id: 1, name: '우유' }])

  function add() {
    setItems([...items, { id: Date.now(), name: '새 물건' }])
    setText('')
  }

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={add}>추가</button>
      <ul>
        {items.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
    </>
  )
}
`,
      solution: `import { useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const [items, setItems] = useState([{ id: 1, name: '우유' }])

  function add() {
    setItems([...items, { id: Date.now(), name: text }])
    setText('')
  }

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={add}>추가</button>
      <ul>
        {items.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
    </>
  )
}
`,
      check: async ({ text, type, click }) => {
        await type('달걀')
        await click('추가')
        return (text().includes('달걀') && text().includes('우유')) || 'name: text가 되게 바꿔 보세요.'
      },
    },
  ],
}
