export default {
  day: 5,
  title: '조건부 표시',
  goal: '상황에 따라 보여 주거나, 숨기거나, 바꿉니다.',
  concepts: [
    {
      title: '둘 중 하나를 고를 때는 ? : 를 씁니다',
      blocks: [
        { t: 'code', file: 'App.jsx', code: "<p>{isLogin ? '로그아웃' : '로그인'}</p>" },
        { t: 'p', text: '"맞아? 그럼 앞의 것, 아니면 뒤의 것"으로 읽습니다.' },
      ],
    },
    {
      title: '있을 때만 보여 줄 때는 && 를 씁니다',
      blocks: [
        { t: 'code', file: 'App.jsx', code: '{isNew && <span>NEW</span>}' },
        { t: 'p', text: '앞이 참일 때만 뒤를 보여 줍니다.' },
        { t: 'p', text: '왼쪽에 숫자를 두면 0이 화면에 그대로 찍힙니다. `count && ...` 대신 `count > 0 && ...`으로 씁니다.' },
      ],
    },
    {
      title: '아무것도 안 보일 때는 일찍 return 합니다',
      blocks: [
        { t: 'code', file: 'Notice.jsx', code: 'function Notice({ message }) {\n  if (!message) return null\n  return <p>{message}</p>\n}' },
        { t: 'p', text: '`null`을 돌려주면 화면에 아무것도 나오지 않습니다.' },
      ],
    },
  ],
  cards: [
    { id: 'd5_ternary', ask: 'isLogin이 참이면 "로그아웃", 거짓이면 "로그인"을 보여 주려면?', formula: "{isLogin ⟦?⟧ '로그아웃' ⟦:⟧ '로그인'}", tip: '물음표로 묻고, 콜론으로 "아니면".' },
    { id: 'd5_and', ask: 'isNew가 참일 때만 NEW를 보여 주려면?', formula: '{isNew ⟦&&⟧ <span>NEW</span>}', tip: '이것도 참이고(&&), 그러면 이것도 보여 줘.' },
    { id: 'd5_null', ask: '컴포넌트가 아무것도 안 보이게 하려면?', formula: 'if (!message) ⟦return null⟧', tip: '빈손(null)으로 돌아간다(return).' },
    { id: 'd5_zero', ask: '개수가 0일 때 화면에 0이 찍히지 않게 하려면?', formula: '{count ⟦> 0⟧ && <p>{count}개</p>}', tip: '숫자 말고 비교식을 왼쪽에.' },
  ],
  blanks: {
    word: { ask: '품절이면 "품절", 아니면 "판매 중"을 보여 줍니다.', code: "<p>{isSoldOut ⟦?⟧ '품절' ⟦:⟧ '판매 중'}</p>" },
    line: { ask: 'isFree가 참일 때만 <b>무료</b>를 보여 주는 한 줄을 쓰세요.', answer: '{isFree && <b>무료</b>}', hint: '{______ && <b>____</b>}' },
    full: { ask: 'message를 받아서, 없으면 아무것도 안 보이고 있으면 p 태그로 보여 주는 Notice 전체를 쓰세요. (export는 빼고)', answer: 'function Notice({ message }) {\n  if (!message) return null\n  return <p>{message}</p>\n}', hint: 'function Notice({ ... }) {\n  if (...) return ...\n  return ...\n}' },
  },
  live: {
    mission: '`isSoldOut`이 참이면 "품절", 거짓이면 "구매 가능"을 `<p>`에 보여 주세요. 그다음 `true`를 `false`로 바꿔 글자가 달라지는지 보세요.',
    code: `export default function App() {
  const isSoldOut = true

  return (
    <div>
      <h1>무선 키보드</h1>
      <p>상태</p>
    </div>
  )
}
`,
    solution: `export default function App() {
  const isSoldOut = true

  return (
    <div>
      <h1>무선 키보드</h1>
      <p>{isSoldOut ? '품절' : '구매 가능'}</p>
    </div>
  )
}
`,
    check: ({ root, code }) => {
      if (!/isSoldOut\s*\?/.test(code)) return 'isSoldOut 뒤에 ?를 써서 물어보세요.'
      const isTrue = /isSoldOut\s*=\s*true/.test(code)
      const text = root.querySelector('p')?.textContent ?? ''
      return text.includes(isTrue ? '품절' : '구매 가능') || '"품절"과 "구매 가능"의 앞뒤 순서를 확인해 보세요.'
    },
  },
  practice: {
    intro: '품절 여부와 무료배송 여부에 따라 달라지는 상품 카드를 만듭니다.',
    steps: [
      { text: '실습 화면을 켜고 5일을 고릅니다.', cmd: 'npm run practice' },
      { text: '무료배송 표시는 &&로, 버튼 글자는 ? :로 바꿉니다.' },
      { text: '품절이면 버튼이 눌리지 않게 disabled를 넣습니다.' },
      { text: 'App의 true와 false를 바꿔 보며 화면이 달라지는지 확인합니다.' },
    ],
  },
}
