const todo = (change) => `import { useState } from 'react'

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: '빨래', done: false },
    { id: 2, text: '청소', done: false },
  ])

  function toggle(id) {
    setTodos(todos.map((todo) => (todo.id === id ? ${change} : todo)))
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.text} {todo.done ? '끝' : '아직'}
          <button onClick={() => toggle(todo.id)}>바꾸기</button>
        </li>
      ))}
    </ul>
  )
}
`
const cart = (body) => `import { useState } from 'react'

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: '우유', count: 1 },
    { id: 2, name: '달걀', count: 1 },
  ])

  function plus(id) {
    ${body}
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} {item.count}개
          <button onClick={() => plus(item.id)}>더하기</button>
        </li>
      ))}
    </ul>
  )
}
`

export default {
  day: 32,
  title: '목록에서 하나만 고치기',
  goal: '여러 줄 중 누른 줄만 내용을 바꿉니다.',
  docs: { title: '배열 State 업데이트하기', url: 'https://ko.react.dev/learn/updating-arrays-in-state' },
  concepts: [
    {
      title: 'map으로 훑으면서, 맞는 것만 바꿉니다',
      text: ['추가는 `...`, 지우기는 `filter`였습니다. 고치기는 `map`입니다. id가 같으면 고친 것을, 다르면 원래 것을 그대로 돌려줍니다.'],
      demo: todo('{ ...todo, done: !todo.done }').trimEnd(),
    },
    {
      title: '{ ...todo, done: true }는 "done만 바꾼 복사본"입니다',
      text: ['같은 이름이 두 번 나오면 뒤에 쓴 것이 남습니다. 그래서 `...todo`를 먼저 쓰고, 바꿀 것을 뒤에 씁니다.', '`todo.done = true`처럼 원래 것을 직접 바꾸면 화면이 바뀌지 않을 수 있습니다. 늘 새로 만들어 넣으세요.'],
    },
  ],
  cards: [
    { id: 'update_one', ask: '목록에서 id가 같은 것만 고치려면?', formula: 'items⟦.map⟧((item) => (item.id === id ⟦? 고친 것 : item⟧))', tip: '맞으면 고친 것, 아니면 원래 것.' },
    { id: 'spread_overwrite', ask: 'item에서 done만 true로 바꾼 복사본은?', formula: '{ ⟦...item⟧, done: true }', tip: '펼치고 나서 덮어쓰기. 순서가 중요.' },
  ],
  quiz: {
    pick: { ask: '이 코드의 결과는?', code: "const item = { name: '우유', count: 1 }\n{ ...item, count: 5 }", options: ["{ count: 5 }", "{ name: '우유', count: 5 }", "{ name: '우유', count: 1 }"], answer: 1, why: '원래 내용을 펼친 뒤 count만 5로 덮어씁니다.' },
    word: { ask: '누른 것만 끝낸 것으로 바꾸세요.', code: 'todos.⟦map⟧((todo) => (todo.id ⟦===⟧ id ? { ⟦...todo⟧, done: true } : ⟦todo⟧))', extra: ['filter', '!=='] },
    line: { ask: 'item의 내용은 그대로 두고 count만 0으로 바꾼 묶음을 { }까지 써 보세요.', answer: '{ ...item, count: 0 }', hint: '{ _______, count: 0 }', open: true },
  },
  live: [
    {
      mission: '"바꾸기"를 누르면 할 일 글자가 사라집니다. 바꿀 묶음의 `{` 바로 뒤에 원래 내용을 펼쳐 넣어 보세요.',
      hint: '{ ...todo, done: !todo.done }',
      code: todo('{ id: todo.id, done: !todo.done }'),
      solution: todo('{ ...todo, done: !todo.done }'),
      check: async ({ root, click }) => {
        await click('바꾸기', 0)
        const [one, two] = [...root.querySelectorAll('li')].map((li) => li.textContent)
        return (one?.includes('빨래 끝') && two?.includes('청소 아직')) || '"빨래 끝"과 "청소 아직"이 나와야 합니다. { ...todo, done: !todo.done }이 되게 해 보세요.'
      },
    },
    {
      mission: '하나만 눌렀는데 모두 늘어납니다. id가 같을 때만 늘어나고, 아니면 원래 `item`이 나오게 고쳐 보세요.',
      hint: 'item.id === id ? { ...item, count: item.count + 1 } : item',
      code: cart('setItems(items.map((item) => ({ ...item, count: item.count + 1 })))'),
      solution: cart('setItems(items.map((item) => (item.id === id ? { ...item, count: item.count + 1 } : item)))'),
      check: async ({ text, click }) => {
        await click('더하기', 1)
        return (text().includes('우유 1개') && text().includes('달걀 2개')) || '달걀만 2개가 되어야 합니다. item.id === id ? ... : item 모양을 써 보세요.'
      },
    },
    {
      mission: '이번에는 `plus` 안을 처음부터 써 보세요. 누른 물건의 개수만 1 늘어나야 합니다.',
      hint: 'setItems(items.map((item) => (item.id === id ? { ...item, count: item.count + 1 } : item)))',
      code: cart('// 여기에 하나만 늘리는 코드'),
      solution: cart('setItems(items.map((item) => (item.id === id ? { ...item, count: item.count + 1 } : item)))'),
      check: async ({ text, click }) => {
        await click('더하기', 0)
        await click('더하기', 0)
        return (text().includes('우유 3개') && text().includes('달걀 1개')) || `첫 번째를 두 번 누르면 "우유 3개", "달걀 1개"여야 합니다. 지금 화면: ${text()}`
      },
    },
  ],
}
