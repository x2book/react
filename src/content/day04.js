export default {
  day: 4,
  title: '색과 모양 넣기',
  goal: 'style과 className으로 화면을 꾸밉니다.',
  concepts: [
    {
      title: 'style로 색을 바로 바꿉니다',
      text: ['중괄호를 두 번 씁니다. 색 이름은 따옴표로 감쌉니다.'],
      demo: `export default function App() {
  return <h1 style={{ color: 'red' }}>빨간 제목</h1>
}`,
    },
    {
      title: 'className으로 미리 만든 모양을 붙입니다',
      text: ['HTML의 `class`와 같은 일을 합니다. 리액트에서는 `className`이라고 씁니다.', '이 연습 화면에는 테두리가 있는 `card` 모양을 미리 넣어 두었습니다.'],
      demo: `export default function App() {
  return (
    <div className="card">
      <p>카드 안의 글</p>
    </div>
  )
}`,
    },
  ],
  cards: [
    { id: 'style', ask: '글자를 빨갛게 하려면?', formula: "<h1 style=⟦{{ color: 'red' }}⟧>", tip: 'style은 중괄호 두 번.' },
    { id: 'class_name', ask: 'card 모양을 붙이려면?', formula: '<div ⟦className⟧="card">', tip: 'class가 아니라 className. N만 대문자.' },
  ],
  quiz: {
    pick: { ask: '리액트에서 모양을 붙이는 올바른 코드는?', options: ['<div className="card">', '<div class="card">', '<div classname="card">'], answer: 0, why: 'className입니다. N은 대문자로 씁니다.' },
    word: { ask: '파란 글자로 만들어 보세요.', code: "<p ⟦style⟧=⟦{{⟧ color: 'blue' ⟦}}⟧>하늘</p>", extra: ['class'] },
    line: { ask: 'box 모양을 붙인 div를 여는 태그 하나를 써 보세요.', answer: '<div className="box">', hint: '<div c________="box">', open: true },
  },
  live: [
    {
      mission: "`'black'`을 `'red'`나 `'green'`으로 바꿔 보세요.",
      code: `export default function App() {
  return <h1 style={{ color: 'black' }}>색이 바뀌는 제목</h1>
}
`,
      solution: `export default function App() {
  return <h1 style={{ color: 'red' }}>색이 바뀌는 제목</h1>
}
`,
      check: ({ root }) => {
        const color = root.querySelector('h1')?.style.color
        if (!color) return '없는 색 이름입니다. red, green, blue 중에서 골라 보세요.'
        return color !== 'black' || '따옴표 안의 black을 다른 색 이름으로 바꿔 보세요.'
      },
    },
    {
      mission: '`<div>`에 `className="card"`를 붙여 테두리를 만들어 보세요.',
      code: `export default function App() {
  return (
    <div>
      <h2>김개발</h2>
      <p>개발자</p>
    </div>
  )
}
`,
      solution: `export default function App() {
  return (
    <div className="card">
      <h2>김개발</h2>
      <p>개발자</p>
    </div>
  )
}
`,
      check: ({ root }) => Boolean(root.querySelector('div.card')) || '<div 바로 뒤에 한 칸 띄우고 className="card"를 써 보세요.',
    },
  ],
}
