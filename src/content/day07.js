export default {
  day: 7,
  title: '연습: 명함 만들기',
  goal: '이번 주에 배운 것만으로 명함을 완성합니다. 새 문법은 없습니다.',
  concepts: [
    {
      title: '오늘 만들 화면입니다',
      text: ['`Card` 하나를 만들고 값만 바꿔 두 번 썼습니다. 아래 고쳐 보기에서 한 단계씩 만들어 봅니다.'],
      demo: `function Card({ name, job }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>{job}</p>
    </div>
  )
}

export default function App() {
  return (
    <>
      <Card name="김개발" job="개발자" />
      <Card name="이기획" job="기획자" />
    </>
  )
}`,
    },
  ],
  cards: [],
  quiz: {
    pick: { ask: 'Card가 받는 값은 몇 개인가요?', code: 'function Card({ name, job }) {', options: ['1개', '2개', '3개'], answer: 1, why: 'name과 job, 두 개입니다. 여러 개는 쉼표로 이어 씁니다.' },
    word: { ask: '받은 값을 알맞은 자리에 넣으세요. 이름이 제목입니다.', code: '<div ⟦className⟧="card">\n  <h2>⟦{name}⟧</h2>\n  <p>⟦{job}⟧</p>\n</div>', extra: ['class'] },
    line: { ask: 'Card에 name은 "박디자", job은 "디자이너"를 보내는 태그를 써 보세요.', answer: '<Card name="박디자" job="디자이너" />', hint: '<Card name="___" job="____" />' },
  },
  live: [
    {
      mission: '"이름"과 "직업"을 `{name}`과 `{job}`으로 바꿔 보세요.',
      code: `function Card({ name, job }) {
  return (
    <div>
      <h2>이름</h2>
      <p>직업</p>
    </div>
  )
}

export default function App() {
  return <Card name="김개발" job="개발자" />
}
`,
      solution: `function Card({ name, job }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{job}</p>
    </div>
  )
}

export default function App() {
  return <Card name="김개발" job="개발자" />
}
`,
      check: ({ root, code }) => {
        if (!/\{\s*name\s*\}\s*<\/h2>/.test(code)) return '<h2> 안에 {name}을 넣어 보세요.'
        if (!/\{\s*job\s*\}\s*<\/p>/.test(code)) return '<p> 안에 {job}을 넣어 보세요.'
        return Boolean(root.querySelector('h2')?.textContent) || '화면이 비어 있습니다.'
      },
    },
    {
      mission: '`<div>`에 `card` 모양을 붙이고, 이름을 원하는 색으로 바꿔 보세요.',
      code: `function Card({ name, job }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{job}</p>
    </div>
  )
}

export default function App() {
  return <Card name="김개발" job="개발자" />
}
`,
      solution: `function Card({ name, job }) {
  return (
    <div className="card">
      <h2 style={{ color: 'green' }}>{name}</h2>
      <p>{job}</p>
    </div>
  )
}

export default function App() {
  return <Card name="김개발" job="개발자" />
}
`,
      check: ({ root }) => {
        if (!root.querySelector('div.card')) return '<div>에 className="card"를 붙여 보세요.'
        return Boolean(root.querySelector('h2')?.style.color) || "<h2>에 style={{ color: 'green' }}처럼 색을 넣어 보세요."
      },
    },
    {
      mission: '명함을 두 장 더 만들어 모두 세 장이 되게 해 보세요. 이름과 직업은 자유입니다.',
      code: `function Card({ name, job }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>{job}</p>
    </div>
  )
}

export default function App() {
  return (
    <>
      <Card name="김개발" job="개발자" />
    </>
  )
}
`,
      solution: `function Card({ name, job }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>{job}</p>
    </div>
  )
}

export default function App() {
  return (
    <>
      <Card name="김개발" job="개발자" />
      <Card name="이기획" job="기획자" />
      <Card name="박디자" job="디자이너" />
    </>
  )
}
`,
      check: ({ root }) => {
        const count = root.querySelectorAll('.card').length
        return count >= 3 || `명함이 지금 ${count}장입니다. <Card ... />를 더 써 보세요.`
      },
    },
  ],
}
