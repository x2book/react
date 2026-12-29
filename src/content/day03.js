export default {
  day: 3,
  title: '변수 보여 주기',
  goal: '중괄호 { }로 변수와 계산 결과를 화면에 넣습니다.',
  concepts: [
    {
      title: '값에 이름을 붙여 둡니다',
      text: ['`const name = \'민지\'`는 "민지를 name이라고 부르자"는 뜻입니다. 글자는 따옴표로 감싸고, 숫자는 그냥 씁니다.'],
    },
    {
      title: '{ } 안에 이름을 쓰면 값이 나옵니다',
      text: ['중괄호가 없으면 name이라는 글자가 그대로 나옵니다.'],
      demo: `export default function App() {
  const name = '민지'

  return <h1>{name}님, 안녕하세요</h1>
}`,
    },
    {
      title: '계산도 됩니다',
      text: ['곱하기는 `*`입니다.'],
      demo: `export default function App() {
  const price = 1000

  return <p>두 개에 {price * 2}원</p>
}`,
    },
  ],
  cards: [
    { id: 'const_value', ask: '"민지"를 name이라고 부르기로 정하려면?', formula: "⟦const⟧ name ⟦=⟧ '민지'", tip: 'const 이름 = 값' },
    { id: 'brace', ask: '화면에 변수 name의 값을 보여 주려면?', formula: '<h1>⟦{name}⟧</h1>', tip: '중괄호에 넣으면 값으로 바뀐다.' },
  ],
  quiz: {
    pick: { ask: 'price가 1000일 때 화면에 나오는 것은?', code: '<p>{price * 3}원</p>', options: ['price * 3원', '1000원', '3000원'], answer: 2, why: '{ } 안은 먼저 계산하고 결과를 보여 줍니다.' },
    word: { ask: '이름을 정하고 화면에 보여 주세요.', code: "⟦const⟧ city = '부산'\n\nreturn <p>⟦{city}⟧</p>", extra: ['city'] },
    line: { ask: 'h1 태그 안에 변수 title의 값을 보여 주세요.', answer: '<h1>{title}</h1>', hint: '<h1>{_____}</h1>' },
  },
  live: [
    {
      mission: '"메뉴 이름"을 지우고 `{menu}`를 넣어 보세요.',
      code: `export default function App() {
  const menu = '김치찌개'

  return <h1>메뉴 이름</h1>
}
`,
      solution: `export default function App() {
  const menu = '김치찌개'

  return <h1>{menu}</h1>
}
`,
      check: ({ root, code }) => {
        if (!/\{\s*menu\s*\}/.test(code)) return '글자 자리에 {menu}를 써 보세요. 중괄호까지 넣어야 합니다.'
        return root.textContent.trim() !== '' || '화면이 비어 있습니다.'
      },
    },
    {
      mission: '0 대신 `price`와 `count`를 곱한 값을 보여 주세요.',
      code: `export default function App() {
  const price = 9000
  const count = 2

  return <p>합계 {0}원</p>
}
`,
      solution: `export default function App() {
  const price = 9000
  const count = 2

  return <p>합계 {price * count}원</p>
}
`,
      check: ({ code }) => /\{\s*(price\s*\*\s*count|count\s*\*\s*price)\s*\}/.test(code) || '{ } 안에 price * count를 써 보세요.',
    },
  ],
}
