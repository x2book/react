export default {
  day: 6,
  title: '값 넘겨주기 (props)',
  goal: '같은 컴포넌트에 다른 값을 넣어 씁니다.',
  concepts: [
    {
      title: '태그에 값을 적어 보냅니다',
      text: ['`<Hello name="민지" />`는 "민지라는 값을 name이라는 이름으로 보낸다"는 뜻입니다. 이렇게 보내는 값을 `props`라고 합니다.'],
      demo: `function Hello({ name }) {
  return <p>{name}님, 안녕하세요</p>
}

export default function App() {
  return (
    <>
      <Hello name="민지" />
      <Hello name="준호" />
    </>
  )
}`,
    },
    {
      title: '받는 쪽은 괄호 안에 { 이름 }을 씁니다',
      text: ['보낸 이름과 받는 이름이 같아야 합니다. `name`으로 보냈으면 `{ name }`으로 받습니다.'],
    },
    {
      title: '숫자는 중괄호로 보냅니다',
      text: ['글자는 `name="민지"`, 숫자는 `age={20}`처럼 씁니다.'],
    },
  ],
  cards: [
    { id: 'props_send', ask: 'Hello에 name으로 "민지"를 보내려면?', formula: '<Hello ⟦name="민지"⟧ />', tip: '이름="값"' },
    { id: 'props_receive', ask: 'Hello에서 name을 받으려면?', formula: 'function Hello(⟦{ name }⟧) {', tip: '괄호 안에 중괄호.' },
  ],
  quiz: {
    pick: { ask: '숫자 20을 age로 보내는 올바른 코드는?', options: ['<User age=20 />', '<User {age} />', '<User age={20} />'], answer: 2, why: '숫자는 중괄호로 감싸서 보냅니다.' },
    word: { ask: 'title을 받아서 보여 주세요.', code: 'function Banner(⟦{ title }⟧) {\n  return <h2>⟦{title}⟧</h2>\n}', extra: ['title'] },
    line: { ask: 'Menu에 name으로 "비빔밥"을 보내는 태그를 써 보세요.', answer: '<Menu name="비빔밥" />', hint: '<Menu ____="비빔밥" />' },
  },
  live: [
    {
      mission: '`<Hello name="민지" />` 아래에 다른 이름으로 한 줄 더 써 보세요.',
      code: `function Hello({ name }) {
  return <p>{name}님, 안녕하세요</p>
}

export default function App() {
  return (
    <>
      <Hello name="민지" />
    </>
  )
}
`,
      solution: `function Hello({ name }) {
  return <p>{name}님, 안녕하세요</p>
}

export default function App() {
  return (
    <>
      <Hello name="민지" />
      <Hello name="준호" />
    </>
  )
}
`,
      check: ({ root }) => {
        const names = new Set([...root.querySelectorAll('p')].map((p) => p.textContent))
        return names.size >= 2 || '이름이 다른 <Hello name="..." />를 한 줄 더 써 보세요.'
      },
    },
    {
      mission: '`Menu`가 `name`을 받지 못하고 있습니다. `Menu()` 괄호 안에 `{ name }`을 넣어 보세요.',
      code: `function Menu() {
  return <p>오늘의 메뉴: {name}</p>
}

export default function App() {
  return <Menu name="비빔밥" />
}
`,
      solution: `function Menu({ name }) {
  return <p>오늘의 메뉴: {name}</p>
}

export default function App() {
  return <Menu name="비빔밥" />
}
`,
      check: ({ root }) => root.textContent.includes('비빔밥') || 'function Menu({ name })처럼 써 보세요.',
    },
  ],
}
