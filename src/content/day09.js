export default {
  day: 9,
  title: '있을 때만 보여 주기',
  goal: '조건이 맞을 때만 나타나게 합니다.',
  concepts: [
    {
      title: '&& 앞이 맞을 때만 뒤가 나옵니다',
      text: ['아니면 아무것도 나오지 않습니다. "신상품이면 NEW도 보여 줘"라고 읽으세요.'],
      demo: `export default function App() {
  const isNew = true

  return (
    <>
      <h2>운동화</h2>
      {isNew && <b>NEW</b>}
    </>
  )
}`,
    },
    {
      title: '숫자는 크기를 비교해서 씁니다',
      text: ['`count > 0`은 "count가 0보다 크다"입니다. 비교하지 않고 `count &&`라고만 쓰면 0이 화면에 그대로 찍힙니다.'],
      demo: `export default function App() {
  const count = 3

  return <>{count > 0 && <p>알림 {count}개</p>}</>
}`,
    },
  ],
  cards: [
    { id: 'and', ask: 'isNew가 맞을 때만 NEW를 보여 주려면?', formula: '{isNew ⟦&&⟧ <b>NEW</b>}', tip: '&& = 맞으면 이것도.' },
    { id: 'and_compare', ask: 'count가 0보다 클 때만 보여 주려면?', formula: '{count ⟦> 0⟧ && <p>알림</p>}', tip: '숫자는 비교해서 쓰기.' },
  ],
  quiz: {
    pick: { ask: 'isNew가 false일 때 화면에 나오는 것은?', code: '{isNew && <b>NEW</b>}', options: ['NEW', 'false', '아무것도 안 나옴'], answer: 2, why: '앞이 false면 뒤는 나오지 않습니다.' },
    word: { ask: '무료일 때만 "무료배송"을 보여 주세요.', code: '{isFree ⟦&&⟧ <b>무료배송</b>}', extra: ['?', ':'] },
    line: { ask: 'isHot이 맞을 때만 <b>인기</b>를 보여 주는 코드를 { }까지 써 보세요.', answer: '{isHot && <b>인기</b>}', hint: '{isHot __ <b>인기</b>}' },
  },
  live: [
    {
      mission: '`false`를 `true`로 바꿔 쿠폰을 나타나게 해 보세요.',
      code: `export default function App() {
  const hasCoupon = false

  return (
    <>
      <h2>장바구니</h2>
      {hasCoupon && <p>쿠폰이 있어요</p>}
    </>
  )
}
`,
      solution: `export default function App() {
  const hasCoupon = true

  return (
    <>
      <h2>장바구니</h2>
      {hasCoupon && <p>쿠폰이 있어요</p>}
    </>
  )
}
`,
      check: ({ root }) => root.textContent.includes('쿠폰이 있어요') || 'hasCoupon을 true로 바꿔 보세요.',
    },
    {
      mission: '`<h2>` 아래에, `isFree`가 맞을 때만 `<b>무료배송</b>`이 나오게 해 보세요.',
      code: `export default function App() {
  const isFree = true

  return (
    <>
      <h2>키보드</h2>
    </>
  )
}
`,
      solution: `export default function App() {
  const isFree = true

  return (
    <>
      <h2>키보드</h2>
      {isFree && <b>무료배송</b>}
    </>
  )
}
`,
      check: ({ root, code }) => {
        if (!/isFree\s*&&/.test(code)) return '{isFree && <b>무료배송</b>}을 넣어 보세요.'
        return !/isFree\s*=\s*true/.test(code) || root.textContent.includes('무료배송') || '"무료배송" 글자가 아직 안 보입니다.'
      },
    },
  ],
}
