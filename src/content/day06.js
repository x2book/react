export default {
  day: 6,
  title: '리스트와 key',
  goal: '배열 데이터를 목록 화면으로 바꿉니다.',
  concepts: [
    {
      title: 'map은 배열을 하나씩 화면으로 바꿉니다',
      blocks: [
        { t: 'code', file: 'App.jsx', code: "const fruits = [\n  { id: 1, name: '사과' },\n  { id: 2, name: '포도' },\n]\n\n<ul>\n  {fruits.map((fruit) => (\n    <li key={fruit.id}>{fruit.name}</li>\n  ))}\n</ul>" },
        { t: 'p', text: '"fruits에서 하나씩 꺼내 fruit이라 부르고, 각각을 li로 바꾼다"로 읽습니다.' },
        { t: 'p', text: '화살표 뒤에 `( )`를 쓰면 바로 돌려줍니다. `{ }`를 쓰면 그 안에 `return`을 직접 써야 합니다.' },
      ],
    },
    {
      title: 'key는 각 항목의 이름표입니다',
      blocks: [
        { t: 'p', text: '목록이 바뀔 때 리액트는 `key`를 보고 어느 항목이 추가되고 사라졌는지 압니다.' },
        { t: 'list', items: ['목록 안에서 겹치지 않는 값을 씁니다. 보통 데이터의 `id`입니다.', '순서 번호(`index`)는 항목이 추가·삭제·정렬되면 엉뚱한 항목과 짝지어질 수 있어 피합니다.', '`map` 안에서 가장 바깥 태그에 붙입니다.'] },
      ],
    },
    {
      title: 'filter는 골라내고, map은 바꿉니다',
      blocks: [
        { t: 'code', file: 'App.jsx', code: 'const cheap = items.filter((item) => item.price < 10000)' },
        { t: 'p', text: '조건이 참인 것만 남긴 새 배열이 나옵니다. 원래 배열은 그대로입니다.' },
      ],
    },
  ],
  cards: [
    { id: 'd6_map', ask: 'items 배열을 li 목록으로 바꾸는 공식은?', formula: '{items⟦.map⟧((item) ⟦=>⟧ <li key={item.id}>{item.name}</li>)}', tip: '배열.map(하나 => 화면)' },
    { id: 'd6_key', ask: 'map으로 목록을 그릴 때 꼭 넣는 속성은?', formula: '<li ⟦key={item.id}⟧>', tip: '줄마다 이름표. 겹치지 않는 id로.' },
    { id: 'd6_filter', ask: 'done이 false인 것만 골라내려면?', formula: 'todos⟦.filter⟧((todo) => ⟦!todo.done⟧)', tip: 'filter는 거름망. 참인 것만 통과.' },
  ],
  blanks: {
    word: { ask: '과일 목록을 그립니다.', code: '{fruits.⟦map⟧((fruit) => (\n  <li ⟦key⟧={fruit.id}>{fruit.name}</li>\n))}' },
    line: { ask: 'users에서 isAdmin이 참인 것만 골라 admins에 담는 한 줄을 쓰세요. 하나는 user라고 부릅니다.', answer: 'const admins = users.filter((user) => user.isAdmin)', hint: 'const admins = users.______((user) => ____.______)' },
    full: { ask: 'items를 받아 ul 안에 li로 그리는 List 전체를 쓰세요. 하나는 item, key는 item.id, 글자는 item.name입니다. (export는 빼고)', answer: 'function List({ items }) {\n  return (\n    <ul>\n      {items.map((item) => (\n        <li key={item.id}>{item.name}</li>\n      ))}\n    </ul>\n  )\n}', hint: 'function List({ ... }) {\n  return (\n    <ul>\n      {items.map(...)}\n    </ul>\n  )\n}' },
  },
  live: {
    mission: '`books`를 `map`으로 돌려 책 제목 세 개를 `<li>`로 보여 주세요. `key`도 넣어야 합니다.',
    code: `const books = [
  { id: 1, title: '어린 왕자' },
  { id: 2, title: '데미안' },
  { id: 3, title: '노인과 바다' },
]

export default function App() {
  return (
    <ul>
      <li>책 제목</li>
    </ul>
  )
}
`,
    solution: `const books = [
  { id: 1, title: '어린 왕자' },
  { id: 2, title: '데미안' },
  { id: 3, title: '노인과 바다' },
]

export default function App() {
  return (
    <ul>
      {books.map((book) => (
        <li key={book.id}>{book.title}</li>
      ))}
    </ul>
  )
}
`,
    check: ({ root, code }) => {
      if (!/books\s*\.map\s*\(/.test(code)) return 'books.map( 으로 시작해 보세요.'
      if (!/key=\{/.test(code)) return '<li>에 key를 넣어 보세요.'
      const items = [...root.querySelectorAll('li')].map((li) => li.textContent)
      return (items.length === 3 && items.includes('데미안')) || `지금 화면의 목록은 ${items.length}개입니다. 책 제목 세 개만 나와야 합니다.`
    },
  },
  practice: {
    intro: '할 일 배열을 목록으로 그리고, 안 한 일만 따로 모읍니다.',
    steps: [
      { text: '실습 화면을 켜고 6일을 고릅니다.', cmd: 'npm run practice' },
      { text: 'todos를 map으로 그립니다.' },
      { text: 'key를 지운 뒤 F12를 눌러 Console 탭의 경고를 읽어 보고 되돌립니다.' },
      { text: 'filter로 안 한 일만 골라 아래 목록에 그립니다.' },
    ],
  },
}
