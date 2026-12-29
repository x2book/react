export default {
  day: 12,
  title: '골라서 보여 주기 (filter)',
  goal: '조건에 맞는 것만 남깁니다.',
  concepts: [
    {
      title: 'filter는 거름망입니다',
      text: ['조건이 맞는 것만 통과합니다. 아래는 만 원보다 싼 것만 남깁니다.'],
      demo: `const items = [
  { id: 1, name: '김밥', price: 4000 },
  { id: 2, name: '초밥', price: 15000 },
]

export default function App() {
  const cheap = items.filter((item) => item.price < 10000)

  return (
    <ul>
      {cheap.map((item) => <li key={item.id}>{item.name}</li>)}
    </ul>
  )
}`,
    },
    {
      title: '앞에 !를 붙이면 반대가 됩니다',
      text: ['`todo.done`은 "끝냈다", `!todo.done`은 "안 끝냈다"입니다.'],
    },
  ],
  cards: [
    { id: 'filter', ask: '만 원보다 싼 것만 남기려면?', formula: 'items⟦.filter⟧((item) => ⟦item.price < 10000⟧)', tip: 'filter = 거름망. 맞는 것만 통과.' },
    { id: 'not', ask: '"끝내지 않은 것"을 뜻하는 코드는?', formula: '⟦!⟧todo.done', tip: '느낌표는 반대로.' },
  ],
  quiz: {
    pick: { ask: '남는 숫자는?', code: '[1, 5, 9].filter((n) => n > 4)', options: ['1', '5와 9', '1과 5'], answer: 1, why: '4보다 큰 것만 통과합니다.' },
    word: { ask: '안 끝낸 일만 남기세요.', code: 'todos.⟦filter⟧((todo) => ⟦!⟧todo.done)', extra: ['map', '&&'] },
    line: { ask: 'users에서 user.age > 19인 것만 남기는 코드를 써 보세요. 하나는 user라고 부릅니다.', answer: 'users.filter((user) => user.age > 19)', hint: 'users.______((user) => user.age > 19)' },
  },
  live: [
    {
      mission: '`10000`을 `5000`으로 바꿔 5천 원보다 싼 것만 남겨 보세요.',
      code: `const items = [
  { id: 1, name: '김밥', price: 4000 },
  { id: 2, name: '비빔밥', price: 8000 },
  { id: 3, name: '초밥', price: 15000 },
]

export default function App() {
  const cheap = items.filter((item) => item.price < 10000)

  return (
    <ul>
      {cheap.map((item) => <li key={item.id}>{item.name}</li>)}
    </ul>
  )
}
`,
      solution: `const items = [
  { id: 1, name: '김밥', price: 4000 },
  { id: 2, name: '비빔밥', price: 8000 },
  { id: 3, name: '초밥', price: 15000 },
]

export default function App() {
  const cheap = items.filter((item) => item.price < 5000)

  return (
    <ul>
      {cheap.map((item) => <li key={item.id}>{item.name}</li>)}
    </ul>
  )
}
`,
      check: ({ root }) => {
        const names = [...root.querySelectorAll('li')].map((li) => li.textContent)
        return (names.length === 1 && names[0] === '김밥') || '김밥만 남아야 합니다. 비교하는 숫자를 5000으로 바꿔 보세요.'
      },
    },
    {
      mission: '지금은 끝낸 일이 나옵니다. `todo.done` 앞에 `!`를 붙여 안 끝낸 일만 보여 주세요.',
      code: `const todos = [
  { id: 1, text: '빨래', done: true },
  { id: 2, text: '청소', done: false },
  { id: 3, text: '장보기', done: false },
]

export default function App() {
  const left = todos.filter((todo) => todo.done)

  return (
    <ul>
      {left.map((todo) => <li key={todo.id}>{todo.text}</li>)}
    </ul>
  )
}
`,
      solution: `const todos = [
  { id: 1, text: '빨래', done: true },
  { id: 2, text: '청소', done: false },
  { id: 3, text: '장보기', done: false },
]

export default function App() {
  const left = todos.filter((todo) => !todo.done)

  return (
    <ul>
      {left.map((todo) => <li key={todo.id}>{todo.text}</li>)}
    </ul>
  )
}
`,
      check: ({ root }) => (root.querySelectorAll('li').length === 2 && root.textContent.includes('청소')) || '청소와 장보기만 나와야 합니다. => 뒤에 !를 붙여 보세요.',
    },
  ],
}
