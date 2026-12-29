const card = `export default function Card({ name }) {
  return <div className="card">{name}</div>
}
`

export default {
  day: 23,
  title: '파일 나누기',
  goal: '컴포넌트를 다른 파일로 옮기고 불러옵니다.',
  concepts: [
    {
      title: '컴포넌트 하나에 파일 하나가 보통입니다',
      text: ['코드가 길어지면 찾기 어렵습니다. `Card`는 `Card.jsx`에 두고, 쓰는 곳에서 불러옵니다.'],
      demo: {
        'App.jsx': `import Card from './Card.jsx'

export default function App() {
  return (
    <>
      <Card name="김개발" />
      <Card name="이기획" />
    </>
  )
}`,
        'Card.jsx': card.trimEnd(),
      },
    },
    {
      title: '내보내고(export), 불러옵니다(import)',
      text: ['1일차부터 쓴 `export default`가 "다른 파일에서 써도 돼"라는 뜻입니다.', '`./`는 "같은 폴더에 있는"이라는 뜻입니다. 빼먹으면 파일을 못 찾습니다.'],
    },
  ],
  cards: [
    { id: 'import_file', ask: '같은 폴더의 Card.jsx를 불러오려면?', formula: "⟦import⟧ Card ⟦from⟧ './Card.jsx'", tip: '누구를 import, 어디서 from.' },
    { id: 'same_folder', ask: '"같은 폴더"를 나타내는 것은?', formula: "'⟦./⟧Card.jsx'", tip: '점과 빗금. 빼먹기 쉬움.' },
  ],
  quiz: {
    pick: { ask: '같은 폴더의 Menu.jsx를 불러오는 올바른 코드는?', options: ["import Menu from 'Menu.jsx'", "import Menu from './Menu.jsx'", "export Menu from './Menu.jsx'"], answer: 1, why: '같은 폴더는 ./로 시작합니다.' },
    word: { ask: 'Header를 불러오세요.', code: "⟦import⟧ Header ⟦from⟧ '⟦./⟧Header.jsx'", extra: ['export'] },
    line: { ask: '같은 폴더의 Footer.jsx에서 Footer를 불러오는 한 줄을 써 보세요.', answer: "import Footer from './Footer.jsx'", hint: "import ______ from './______.jsx'" },
  },
  live: [
    {
      mission: '`Card`를 찾을 수 없다고 합니다. `App.jsx` 맨 위에 `Card`를 불러오는 줄을 써 보세요.',
      code: { 'App.jsx': `

export default function App() {
  return <Card name="김개발" />
}
`, 'Card.jsx': card },
      solution: { 'App.jsx': `import Card from './Card.jsx'

export default function App() {
  return <Card name="김개발" />
}
`, 'Card.jsx': card },
      check: ({ text }) => text().includes('김개발') || "맨 위에 import Card from './Card.jsx'를 써 보세요.",
    },
    {
      mission: '이번에는 `Hello.jsx`가 문제입니다. 위의 탭에서 `Hello.jsx`를 열고, `function` 앞에 빠진 것을 넣어 보세요.',
      code: { 'App.jsx': `import Hello from './Hello.jsx'

export default function App() {
  return <Hello />
}
`, 'Hello.jsx': `function Hello() {
  return <h2>다른 파일에서 왔어요</h2>
}
` },
      solution: { 'App.jsx': `import Hello from './Hello.jsx'

export default function App() {
  return <Hello />
}
`, 'Hello.jsx': `export default function Hello() {
  return <h2>다른 파일에서 왔어요</h2>
}
` },
      check: ({ text }) => text().includes('다른 파일') || 'Hello.jsx의 function 앞에 export default를 붙여 보세요.',
    },
  ],
}
