export default {
  day: 11,
  title: '목록에 이름표 달기 (key)',
  goal: '정보가 여러 개인 목록을 그리고 key를 붙입니다.',
  concepts: [
    {
      title: '정보 여러 개는 { }로 묶고 점으로 꺼냅니다',
      text: ["`const item = { id: 1, name: '김밥' }`에서 이름을 꺼내려면 `item.name`이라고 씁니다. 점은 \"~의\"로 읽으세요."],
    },
    {
      title: 'key는 목록 한 줄마다 다는 이름표입니다',
      text: ['리액트가 어느 줄이 바뀌었는지 알아보는 데 씁니다. 서로 겹치지 않는 `id`를 넣습니다. 화면에는 보이지 않습니다.'],
      demo: `const items = [
  { id: 1, name: '김밥' },
  { id: 2, name: '라면' },
]

export default function App() {
  return (
    <ul>
      {items.map((item) => <li key={item.id}>{item.name}</li>)}
    </ul>
  )
}`,
    },
  ],
  cards: [
    { id: 'dot', ask: 'item에서 name을 꺼내려면?', formula: '{item⟦.name⟧}', tip: '점(.)은 "~의". item의 name.' },
    { id: 'key', ask: 'map으로 만든 li에 꼭 붙이는 것은?', formula: '<li ⟦key={item.id}⟧>', tip: '줄마다 이름표. 겹치지 않는 id로.' },
  ],
  quiz: {
    pick: { ask: 'key로 쓰기 가장 좋은 것은?', options: ['겹치지 않는 id', '모두 같은 숫자 1', '화면에 보이는 색'], answer: 0, why: '이름표이므로 서로 겹치지 않아야 합니다.' },
    word: { ask: '이름표를 달고 이름을 보여 주세요.', code: '<li ⟦key⟧={user⟦.id⟧}>{user⟦.name⟧}</li>', extra: ['name'] },
    line: { ask: 'book의 title을 화면에 보여 주는 코드를 { }까지 써 보세요.', answer: '{book.title}', hint: '{book______}' },
  },
  live: [
    {
      mission: '"상품" 대신 `{item.name}`을 넣어 이름이 나오게 해 보세요.',
      code: `const items = [
  { id: 1, name: '키보드' },
  { id: 2, name: '마우스' },
]

export default function App() {
  return (
    <ul>
      {items.map((item) => <li key={item.id}>상품</li>)}
    </ul>
  )
}
`,
      solution: `const items = [
  { id: 1, name: '키보드' },
  { id: 2, name: '마우스' },
]

export default function App() {
  return (
    <ul>
      {items.map((item) => <li key={item.id}>{item.name}</li>)}
    </ul>
  )
}
`,
      check: ({ root }) => root.textContent.includes('마우스') || '<li ...>와 </li> 사이에 {item.name}을 넣어 보세요.',
    },
    {
      mission: '`<li>`에 `key={book.id}`를 붙여 보세요. 화면은 그대로지만 꼭 필요합니다.',
      code: `const books = [
  { id: 1, title: '어린 왕자' },
  { id: 2, title: '데미안' },
]

export default function App() {
  return (
    <ul>
      {books.map((book) => <li>{book.title}</li>)}
    </ul>
  )
}
`,
      solution: `const books = [
  { id: 1, title: '어린 왕자' },
  { id: 2, title: '데미안' },
]

export default function App() {
  return (
    <ul>
      {books.map((book) => <li key={book.id}>{book.title}</li>)}
    </ul>
  )
}
`,
      check: ({ root, code }) => (/<li\s+key=\{\s*book\.id\s*\}/.test(code) && root.querySelectorAll('li').length === 2) || '<li 뒤에 한 칸 띄우고 key={book.id}를 써 보세요.',
    },
  ],
}
