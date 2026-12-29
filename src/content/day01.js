export default {
  day: 1,
  title: '리액트 첫 코드',
  goal: '글자를 바꾸면 화면이 바뀌는 것을 직접 봅니다.',
  concepts: [
    {
      title: 'return 뒤에 쓴 것이 화면에 나옵니다',
      text: ['코드와 그 코드가 만든 화면을 나란히 두었습니다. `return` 뒤의 `<h1>`이 그대로 나옵니다.'],
      demo: `export default function App() {
  return <h1>안녕하세요</h1>
}`,
    },
    {
      title: '첫 줄과 마지막 줄은 매일 똑같습니다',
      text: ['지금은 뜻을 몰라도 됩니다. 화면을 만드는 틀이라고만 생각하고, `return` 뒤만 보세요.'],
    },
  ],
  cards: [
    { id: 'export_default', ask: '화면을 그리는 App의 첫 줄은?', formula: '⟦export default function⟧ App() {', tip: '매일 똑같은 첫 줄. 통째로 외우기.' },
    { id: 'return_view', ask: '화면에 보여 줄 것 앞에 쓰는 단어는?', formula: '⟦return⟧ <h1>안녕</h1>', tip: 'return = 화면으로 내보내기.' },
  ],
  quiz: {
    pick: { ask: '이 코드가 화면에 보여 주는 글자는?', code: 'return <h1>반가워요</h1>', options: ['h1', '반가워요', 'return'], answer: 1, why: '태그 사이에 있는 글자만 화면에 나옵니다.' },
    word: { ask: '빈칸에 들어갈 단어를 누르세요.', code: 'export default ⟦function⟧ App() {\n  ⟦return⟧ <h1>안녕</h1>\n}', extra: ['screen'] },
    line: { ask: '<h1>안녕</h1>을 화면에 내보내는 한 줄을 써 보세요.', answer: 'return <h1>안녕</h1>', hint: 'r_____ <h1>안녕</h1>' },
  },
  live: [
    {
      mission: '"안녕하세요"를 지우고 내 이름을 써 보세요.',
      code: `export default function App() {
  return <h1>안녕하세요</h1>
}
`,
      solution: `export default function App() {
  return <h1>김개발</h1>
}
`,
      check: ({ root }) => {
        const text = root.querySelector('h1')?.textContent.trim() ?? ''
        return (text !== '' && text !== '안녕하세요') || '<h1>과 </h1> 사이의 글자를 바꿔 보세요.'
      },
    },
    {
      mission: '화면이 비어 있습니다. `<h1>` 앞에 빠진 단어 하나를 넣어 보세요.',
      code: `export default function App() {
  <h1>화면에 나와라</h1>
}
`,
      solution: `export default function App() {
  return <h1>화면에 나와라</h1>
}
`,
      check: ({ root }) => Boolean(root.querySelector('h1')) || '화면으로 내보내는 단어가 필요합니다. r로 시작합니다.',
    },
  ],
}
