export default {
  day: 8,
  title: '둘 중 하나 보여 주기',
  goal: '맞으면 이것, 아니면 저것을 보여 줍니다.',
  concepts: [
    {
      title: 'true는 "맞다", false는 "아니다"입니다',
      text: ['`const isOpen = true`는 "열려 있다"는 뜻입니다. 따옴표를 쓰지 않습니다.'],
    },
    {
      title: '? 앞이 맞으면 첫 번째, 아니면 두 번째가 나옵니다',
      text: ['"열렸어? 그럼 영업 중, 아니면 준비 중"이라고 읽으세요.'],
      demo: `export default function App() {
  const isOpen = true

  return <p>{isOpen ? '영업 중' : '준비 중'}</p>
}`,
    },
  ],
  cards: [
    { id: 'boolean', ask: 'isOpen을 "맞다"로 정하려면?', formula: 'const isOpen = ⟦true⟧', tip: '맞다 true, 아니다 false. 따옴표 없음.' },
    { id: 'ternary', ask: 'isOpen이 맞으면 "영업 중", 아니면 "준비 중"을 보여 주려면?', formula: "{isOpen ⟦?⟧ '영업 중' ⟦:⟧ '준비 중'}", tip: '물음표로 묻고, 콜론(:)은 "아니면".' },
  ],
  quiz: {
    pick: { ask: 'isRain이 false일 때 화면에 나오는 것은?', code: "{isRain ? '우산 챙기기' : '그냥 가기'}", options: ['우산 챙기기', '그냥 가기', 'false'], answer: 1, why: 'false는 "아니다"이므로 : 뒤의 것이 나옵니다.' },
    word: { ask: '로그인했으면 "로그아웃", 아니면 "로그인"을 보여 주세요.', code: "{isLogin ⟦?⟧ '로그아웃' ⟦:⟧ '로그인'}", extra: ['='] },
    line: { ask: "isOn이 맞으면 '켜짐', 아니면 '꺼짐'을 보여 주는 코드를 { }까지 써 보세요.", answer: "{isOn ? '켜짐' : '꺼짐'}", hint: "{isOn _ '켜짐' _ '꺼짐'}" },
  },
  live: [
    {
      mission: '`true`를 `false`로 바꾸고 글자가 달라지는지 보세요.',
      code: `export default function App() {
  const isOpen = true

  return <h1>{isOpen ? '영업 중' : '준비 중'}</h1>
}
`,
      solution: `export default function App() {
  const isOpen = false

  return <h1>{isOpen ? '영업 중' : '준비 중'}</h1>
}
`,
      check: ({ root }) => root.textContent.includes('준비 중') || 'true를 지우고 false를 써 보세요.',
    },
    {
      mission: '"상태" 대신, `isSoldOut`이 맞으면 "품절", 아니면 "판매 중"이 나오게 해 보세요.',
      code: `export default function App() {
  const isSoldOut = true

  return (
    <>
      <h2>키보드</h2>
      <p>상태</p>
    </>
  )
}
`,
      solution: `export default function App() {
  const isSoldOut = true

  return (
    <>
      <h2>키보드</h2>
      <p>{isSoldOut ? '품절' : '판매 중'}</p>
    </>
  )
}
`,
      check: ({ root, code }) => {
        if (!/isSoldOut\s*\?/.test(code)) return "{isSoldOut ? '품절' : '판매 중'}처럼 써 보세요."
        const wanted = /isSoldOut\s*=\s*true/.test(code) ? '품절' : '판매 중'
        return root.querySelector('p')?.textContent.includes(wanted) || '"품절"과 "판매 중"의 순서를 확인해 보세요.'
      },
    },
  ],
}
