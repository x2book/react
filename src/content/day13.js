export default {
  day: 13,
  title: '감싸는 컴포넌트 (children)',
  goal: '안에 무엇이든 넣을 수 있는 상자를 만듭니다.',
  concepts: [
    {
      title: '태그 사이에 넣은 것이 children으로 들어옵니다',
      text: ['`<Box>`와 `</Box>` 사이에 쓴 것이 `{children}` 자리에 나옵니다. 상자는 하나인데 내용은 매번 다르게 넣을 수 있습니다.'],
      demo: `function Box({ children }) {
  return <div className="card">{children}</div>
}

export default function App() {
  return (
    <>
      <Box><p>글자를 넣은 상자</p></Box>
      <Box><h2>제목을 넣은 상자</h2></Box>
    </>
  )
}`,
    },
  ],
  cards: [
    { id: 'children', ask: '태그 사이에 넣은 것을 받으려면?', formula: 'function Box(⟦{ children }⟧) {', tip: '이름이 정해져 있다. children.' },
    { id: 'children_use', ask: '받은 내용을 상자 안에 보여 주려면?', formula: '<div className="card">⟦{children}⟧</div>', tip: '넣고 싶은 자리에 {children}.' },
  ],
  quiz: {
    pick: { ask: 'Box 안에 들어가는 내용은?', code: '<Box>\n  <p>안녕</p>\n</Box>', options: ['<Box>', '<p>안녕</p>', '아무것도 없음'], answer: 1, why: '여는 태그와 닫는 태그 사이에 있는 것이 내용입니다.' },
    word: { ask: '받은 내용을 보여 주는 상자를 완성하세요.', code: 'function Box({ ⟦children⟧ }) {\n  return <div>⟦{children}⟧</div>\n}', extra: ['Box'] },
    line: { ask: 'Box 안에 <p>안녕</p>을 넣은 코드를 한 줄로 써 보세요.', answer: '<Box><p>안녕</p></Box>', hint: '<Box>____________</Box>' },
  },
  live: [
    {
      mission: '`<Box>`와 `</Box>` 사이에 `<p>`로 하고 싶은 말을 넣어 보세요.',
      code: `function Box({ children }) {
  return <div className="card">{children}</div>
}

export default function App() {
  return (
    <Box>
    </Box>
  )
}
`,
      solution: `function Box({ children }) {
  return <div className="card">{children}</div>
}

export default function App() {
  return (
    <Box>
      <p>오늘도 수고했어요</p>
    </Box>
  )
}
`,
      check: ({ root }) => Boolean(root.querySelector('.card p')?.textContent.trim()) || '<Box> 아랫줄에 <p>글자</p>를 넣어 보세요.',
    },
    {
      mission: '상자가 비어 있습니다. `Box`가 `{ children }`을 받고, `<div>` 안에 `{children}`을 보여 주게 해 보세요.',
      code: `function Box() {
  return <div className="card"></div>
}

export default function App() {
  return (
    <Box>
      <p>여기 있어요</p>
    </Box>
  )
}
`,
      solution: `function Box({ children }) {
  return <div className="card">{children}</div>
}

export default function App() {
  return (
    <Box>
      <p>여기 있어요</p>
    </Box>
  )
}
`,
      check: ({ root, code }) => {
        if (!/Box\(\s*\{\s*children\s*\}\s*\)/.test(code)) return '먼저 Box() 괄호 안에 { children }을 넣어 보세요.'
        return Boolean(root.querySelector('.card p')) || '이제 <div className="card">와 </div> 사이에 {children}을 넣어 보세요.'
      },
    },
  ],
}
