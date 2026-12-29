export default {
  day: 5,
  title: '컴포넌트 만들기',
  goal: '화면 조각에 이름을 붙여 여러 번 씁니다.',
  concepts: [
    {
      title: '컴포넌트는 내가 만든 태그입니다',
      text: ['`Hello`라는 함수를 만들면 `<Hello />`라는 태그로 쓸 수 있습니다. 한 번 만들고 여러 번 씁니다.'],
      demo: `function Hello() {
  return <p>안녕하세요</p>
}

export default function App() {
  return (
    <>
      <Hello />
      <Hello />
    </>
  )
}`,
    },
    {
      title: '이름은 대문자로 시작합니다',
      text: ['`Hello`는 되고 `hello`는 안 됩니다. 소문자로 쓰면 내가 만든 것인 줄 모릅니다.'],
    },
  ],
  cards: [
    { id: 'component', ask: 'Hello 컴포넌트를 만드는 모양은?', formula: '⟦function Hello()⟧ {\n  ⟦return⟧ <p>안녕</p>\n}', tip: '대문자 이름의 함수가 화면을 return.' },
    { id: 'component_use', ask: '만든 Hello를 화면에 넣으려면?', formula: '⟦<Hello />⟧', tip: '태그처럼 쓰고 /로 닫기.' },
  ],
  quiz: {
    pick: { ask: '컴포넌트 이름으로 쓸 수 있는 것은?', options: ['menu', 'Menu', '1menu'], answer: 1, why: '컴포넌트 이름은 대문자로 시작합니다.' },
    word: { ask: 'Bye 컴포넌트를 완성하세요.', code: '⟦function⟧ ⟦Bye⟧() {\n  return <p>안녕히 가세요</p>\n}', extra: ['bye'] },
    line: { ask: 'Menu 컴포넌트를 화면에 넣는 태그를 써 보세요.', answer: '<Menu />', hint: '<M___ />' },
  },
  live: [
    {
      mission: '`<Hello />`를 두 번 더 써서 인사가 세 번 나오게 해 보세요.',
      code: `function Hello() {
  return <p>안녕하세요</p>
}

export default function App() {
  return (
    <>
      <Hello />
    </>
  )
}
`,
      solution: `function Hello() {
  return <p>안녕하세요</p>
}

export default function App() {
  return (
    <>
      <Hello />
      <Hello />
      <Hello />
    </>
  )
}
`,
      check: ({ root, code }) => {
        const count = code.match(/<Hello\s*\/>/g)?.length ?? 0
        return (count >= 3 && root.querySelectorAll('p').length >= 3) || `<Hello />가 지금 ${count}번 있습니다. 세 번이 되게 해 보세요.`
      },
    },
    {
      mission: '인사가 안 나옵니다. 이름의 첫 글자를 대문자로 바꿔 보세요. 두 군데입니다.',
      code: `function hello() {
  return <p>드디어 나왔다</p>
}

export default function App() {
  return <hello />
}
`,
      solution: `function Hello() {
  return <p>드디어 나왔다</p>
}

export default function App() {
  return <Hello />
}
`,
      check: ({ root }) => root.textContent.includes('드디어') || 'function 뒤의 이름과 태그 이름을 모두 Hello로 바꿔 보세요.',
    },
  ],
}
