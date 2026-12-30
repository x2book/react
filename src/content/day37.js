const app = ({ toggle, shown, left, tabs }) => `import { useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const [tab, setTab] = useState('all')
  const [todos, setTodos] = useState([
    { id: 1, text: '빨래', done: true },
    { id: 2, text: '청소', done: false },
  ])
  ${shown}
  ${left}

  function add(e) {
    e.preventDefault()
    if (text.trim() === '') return
    setTodos([...todos, { id: Date.now(), text, done: false }])
    setText('')
  }

  function toggle(id) {
    ${toggle}
  }

  return (
    <>
      <form onSubmit={add}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button>추가</button>
      </form>
      <p>
        <button onClick={() => setTab('all')}>전체</button>
        ${tabs}
      </p>
      <ul>
        {shown.map((todo) => (
          <li key={todo.id}>
            <label>
              <input type="checkbox" checked={todo.done} onChange={() => toggle(todo.id)} />
              {todo.text}
            </label>
          </li>
        ))}
      </ul>
      <p>남은 일 {left}개</p>
    </>
  )
}
`
const done = {
  toggle: 'setTodos(todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)))',
  shown: "const shown = tab === 'left' ? todos.filter((todo) => !todo.done) : todos",
  left: 'const left = todos.filter((todo) => !todo.done).length',
  tabs: "<button onClick={() => setTab('left')}>안 한 일</button>",
}

export default {
  day: 37,
  title: '연습: 할 일 앱 다시 만들기',
  goal: '체크, 거르기, 남은 개수가 있는 할 일 앱을 완성합니다. 새 문법은 없습니다.',
  concepts: [
    {
      title: '오늘 만들 앱입니다',
      text: ['21일차의 할 일 앱에 체크박스, 탭, 남은 개수를 더했습니다. Enter로도 추가됩니다.', '`{ text: text }`처럼 이름과 값의 이름이 같으면 `{ text }`로 줄여 쓸 수 있습니다.'],
      demo: app(done).trimEnd(),
    },
    {
      title: '저장하는 것은 세 가지뿐입니다',
      text: ['쓰는 글자(`text`), 고른 탭(`tab`), 할 일 목록(`todos`)만 저장합니다. 보여 줄 목록과 남은 개수는 계산합니다.'],
    },
  ],
  cards: [],
  quiz: {
    pick: { ask: '"안 한 일" 탭의 목록은 어떻게 만드는 게 좋을까요?', options: ['useState로 따로 저장한다', 'todos에서 filter로 계산한다', 'todos를 지운다'], answer: 1, why: '따로 저장하면 체크할 때마다 두 목록을 함께 고쳐야 합니다.' },
    word: { ask: '탭에 따라 보여 줄 목록을 정하세요.', code: "const shown = tab ⟦===⟧ 'left' ⟦?⟧ todos.⟦filter⟧((todo) => !todo.done) ⟦:⟧ todos", extra: ['&&', 'map'] },
    line: { ask: 'todos에서 안 끝낸 것의 개수를 left라는 이름으로 계산하는 한 줄을 써 보세요. 하나는 todo라고 부릅니다.', answer: done.left, hint: 'const left = todos.______((todo) => !todo.____).______' },
  },
  live: [
    {
      mission: '체크박스를 눌러도 바뀌지 않습니다. `toggle` 안을 채워 누른 할 일의 `done`만 뒤집어 보세요.',
      hint: done.toggle,
      code: app({ ...done, toggle: '// 여기에 done을 뒤집는 코드' }),
      solution: app(done),
      check: async ({ root, text, tick }) => {
        await tick(1)
        if (!text().includes('남은 일 0개')) return '청소를 체크하면 남은 일이 0개가 되어야 합니다. map과 { ...todo, done: !todo.done }을 써 보세요.'
        return (root.querySelectorAll('li').length === 2 && text().includes('청소')) || '할 일의 글자가 그대로 남아야 합니다.'
      },
    },
    {
      mission: '남은 일이 항상 0개입니다. `left`를 `todos`에서 계산해 보세요.',
      hint: done.left,
      code: app({ ...done, left: 'const left = 0' }),
      solution: app(done),
      check: async ({ text, type, click, tick }) => {
        if (!text().includes('남은 일 1개')) return '처음에는 1개여야 합니다. filter로 거르고 length를 붙여 보세요.'
        await type('장보기')
        await click('추가')
        if (!text().includes('남은 일 2개')) return '하나 추가하면 2개여야 합니다.'
        await tick(2)
        return text().includes('남은 일 1개') || '체크하면 다시 줄어야 합니다.'
      },
    },
    {
      mission: '"안 한 일" 탭을 만들어 보세요. 버튼을 추가하고, 그 탭에서는 끝낸 일이 보이지 않게 `shown`도 고칩니다.',
      hint: `${done.tabs}\n${done.shown}`,
      code: app({ ...done, shown: 'const shown = todos', tabs: '{/* 여기에 "안 한 일" 버튼 */}' }),
      solution: app(done),
      check: async ({ text, count, click }) => {
        await click('안 한 일')
        if (count('li') !== 1 || text().includes('빨래')) return '"안 한 일"을 누르면 청소만 나와야 합니다. shown을 tab에 따라 정해 보세요.'
        await click('전체')
        return count('li') === 2 || '"전체"를 누르면 다시 두 개가 나와야 합니다.'
      },
    },
  ],
}
