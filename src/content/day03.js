export default {
  day: 3,
  title: 'JSX 문법',
  goal: '자바스크립트 안에 화면을 쓰는 규칙을 익힙니다.',
  concepts: [
    {
      title: 'JSX는 자바스크립트 안에 쓰는 HTML 모양 문법입니다',
      blocks: [
        { t: 'p', text: 'HTML과 거의 같지만 몇 가지가 다릅니다. 다른 점만 외우면 됩니다.' },
        { t: 'compare', rows: [
          ['class="box"', 'className="box"', 'class는 자바스크립트가 이미 쓰는 단어입니다'],
          ['<br>', '<br />', '모든 태그는 닫습니다'],
          ['for="id"', 'htmlFor="id"', 'for도 자바스크립트가 이미 쓰는 단어입니다'],
          ['style="color: red"', "style={{ color: 'red' }}", '스타일은 객체로 넣습니다'],
        ] },
      ],
    },
    {
      title: '중괄호 { } 안은 자바스크립트입니다',
      blocks: [
        { t: 'code', file: 'App.jsx', code: "const name = '민지'\nconst price = 9000\n\nreturn <p>{name}님, {price * 2}원입니다</p>" },
        { t: 'p', text: '변수, 계산식, 함수 호출을 넣을 수 있습니다. `if`나 `for` 문은 넣을 수 없습니다. 값이 나오는 것만 들어갑니다.' },
      ],
    },
    {
      title: '돌려주는 것은 하나로 묶습니다',
      blocks: [
        { t: 'code', file: 'App.jsx', code: 'return (\n  <>\n    <h1>제목</h1>\n    <p>내용</p>\n  </>\n)' },
        { t: 'p', text: '태그가 둘 이상이면 `<div>`나 빈 태그 `<> </>`로 감쌉니다. 빈 태그는 실제 화면에 흔적을 남기지 않습니다.' },
      ],
    },
  ],
  cards: [
    { id: 'd3_brace', ask: 'JSX 안에서 변수 name의 값을 보여 주려면?', formula: '<h1>⟦{name}⟧</h1>', tip: '중괄호를 열면 자바스크립트 세상.' },
    { id: 'd3_class', ask: 'JSX에서 CSS 클래스를 붙이는 속성은?', formula: '<div ⟦className⟧="box">', tip: 'class가 아니라 className. N은 대문자.' },
    { id: 'd3_fragment', ask: 'div 없이 여러 태그를 하나로 묶으려면?', formula: '⟦<>⟧ <h1>제목</h1> <p>내용</p> ⟦</>⟧', tip: '이름 없는 봉투로 묶기.' },
    { id: 'd3_style', ask: 'JSX에서 글자색을 빨갛게 바로 넣으려면?', formula: "<p style=⟦{{ color: 'red' }}⟧>", tip: '바깥 { }는 자바스크립트, 안쪽 { }는 객체.' },
  ],
  blanks: {
    word: { ask: '클래스와 변수를 알맞게 넣으세요.', code: '<div ⟦className⟧="card">\n  <h1>⟦{title}⟧</h1>\n</div>' },
    line: { ask: 'price에 count를 곱한 값 뒤에 "원"이 붙는 p 태그 한 줄을 쓰세요.', answer: '<p>{price * count}원</p>', hint: '<p>{_____ * _____}원</p>' },
    full: { ask: "name이 '민지'일 때 h1에 이름, p에 \"반갑습니다\"를 빈 태그로 묶어 보여 주는 App 전체를 쓰세요.", answer: "export default function App() {\n  const name = '민지'\n  return (\n    <>\n      <h1>{name}</h1>\n      <p>반갑습니다</p>\n    </>\n  )\n}", hint: "export default function App() {\n  const name = ...\n  return (\n    <>\n      ...\n    </>\n  )\n}" },
  },
  live: {
    mission: '"메뉴 이름" 자리에 `name`을, "합계" 자리에 `price * count`를 계산한 값과 "원"을 보여 주세요.',
    code: `export default function App() {
  const name = '김치찌개'
  const price = 9000
  const count = 4

  return (
    <div>
      <h1>메뉴 이름</h1>
      <p>합계</p>
    </div>
  )
}
`,
    solution: `export default function App() {
  const name = '김치찌개'
  const price = 9000
  const count = 4

  return (
    <div>
      <h1>{name}</h1>
      <p>합계 {price * count}원</p>
    </div>
  )
}
`,
    check: ({ root, code }) => {
      if (!/\{\s*name\s*\}/.test(code)) return '제목에 {name}을 넣어 보세요.'
      if (!/\{\s*(price\s*\*\s*count|count\s*\*\s*price)\s*\}/.test(code)) return '{ } 안에서 price와 count를 곱해 보세요.'
      return root.textContent.includes('36000원') || '계산한 값 바로 뒤에 "원"을 붙여 보세요.'
    },
  },
  practice: {
    intro: '이름, 나이, 좋아하는 것이 들어간 소개 카드를 만듭니다.',
    steps: [
      { text: '실습 화면을 켜고 3일을 고릅니다.', cmd: 'npm run practice' },
      { text: 'practice/day03/App.jsx의 할 일 네 가지를 순서대로 합니다.' },
      { text: 'className을 붙였을 때 테두리가 생기는지 확인합니다. 스타일은 App.css에 있습니다.' },
      { text: '<hr />의 /를 지워 보고 오류를 읽은 뒤 되돌립니다.' },
    ],
  },
}
