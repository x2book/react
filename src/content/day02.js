export default {
  day: 2,
  title: '태그 두 개 이상 쓰기',
  goal: '여러 줄을 보여 주는 방법과 태그 닫는 법을 익힙니다.',
  concepts: [
    {
      title: '태그가 두 개 이상이면 하나로 묶습니다',
      text: ['`<>`와 `</>`로 감싸면 됩니다. 봉투에 넣는다고 생각하세요.'],
      demo: `export default function App() {
  return (
    <>
      <h1>오늘의 날씨</h1>
      <p>맑음</p>
    </>
  )
}`,
    },
    {
      title: '모든 태그는 닫습니다',
      text: ['글자를 감싸는 태그는 `</p>`로 닫습니다. 혼자 쓰는 태그는 끝에 `/`를 붙입니다. 예: `<hr />`'],
      demo: `export default function App() {
  return (
    <>
      <p>위</p>
      <hr />
      <p>아래</p>
    </>
  )
}`,
    },
  ],
  cards: [
    { id: 'fragment', ask: '태그 여러 개를 하나로 묶으려면?', formula: '⟦<>⟧ <h1>제목</h1> <p>내용</p> ⟦</>⟧', tip: '이름 없는 봉투에 넣기.' },
    { id: 'self_close', ask: '혼자 쓰는 hr 태그를 닫는 법은?', formula: '<hr ⟦/>⟧', tip: '혼자면 끝에 / 하나.' },
  ],
  quiz: {
    pick: { ask: '올바른 코드는?', options: ['<hr>', '<hr />', '</hr>'], answer: 1, why: '혼자 쓰는 태그는 끝에 /를 붙여 닫습니다.' },
    word: { ask: '태그 두 개를 묶어 보세요.', code: 'return (\n  ⟦<>⟧\n    <h1>제목</h1>\n    <p>내용</p>\n  ⟦</>⟧\n)', extra: ['<hr />'] },
    line: { ask: '"맑음"을 보여 주는 p 태그를 써 보세요.', answer: '<p>맑음</p>', hint: '<p>__</_>' },
  },
  live: [
    {
      mission: '`<h1>` 아래에 `<p>빨래하기</p>`를 한 줄 넣어 보세요.',
      code: `export default function App() {
  return (
    <>
      <h1>오늘 할 일</h1>
    </>
  )
}
`,
      solution: `export default function App() {
  return (
    <>
      <h1>오늘 할 일</h1>
      <p>빨래하기</p>
    </>
  )
}
`,
      check: ({ root }) => Boolean(root.querySelector('p')?.textContent.trim()) || '<h1> 줄 아래에 <p>로 시작하는 줄을 넣어 보세요.',
    },
    {
      mission: '오류가 났습니다. 태그 두 개를 `<>`와 `</>`로 묶어서 고쳐 보세요.',
      code: `export default function App() {
  return (
    <h1>점심</h1>
    <p>김치찌개</p>
  )
}
`,
      solution: `export default function App() {
  return (
    <>
      <h1>점심</h1>
      <p>김치찌개</p>
    </>
  )
}
`,
      check: ({ root }) => Boolean(root.querySelector('h1') && root.querySelector('p')) || '<h1>과 <p>가 모두 보여야 합니다.',
    },
  ],
}
