export default {
  day: 4,
  title: '컴포넌트와 props',
  goal: '부품 하나를 만들고, 값만 바꿔 여러 번 씁니다.',
  concepts: [
    {
      title: '컴포넌트는 화면을 돌려주는 함수입니다',
      blocks: [
        { t: 'code', file: 'App.jsx', code: 'function Card() {\n  return <div>카드</div>\n}\n\n// 쓸 때는 태그처럼\n<Card />' },
        { t: 'p', text: '이름은 반드시 대문자로 시작합니다. 소문자면 리액트가 `div` 같은 HTML 태그로 여깁니다.' },
      ],
    },
    {
      title: 'props는 컴포넌트에 넘기는 값입니다',
      blocks: [
        { t: 'code', file: 'App.jsx', code: 'function Card({ name, age }) {\n  return <p>{name} ({age}살)</p>\n}\n\n<Card name="민지" age={28} />\n<Card name="준호" age={31} />' },
        { t: 'p', text: '보내는 쪽은 HTML 속성처럼 쓰고, 받는 쪽은 `{ }`로 꺼냅니다. 받는 쪽 이름과 보내는 쪽 이름이 같아야 합니다.' },
      ],
    },
    {
      title: '글자는 따옴표, 나머지는 중괄호입니다',
      blocks: [
        { t: 'list', items: ['글자: `name="민지"`', '숫자: `age={28}`', '참·거짓: `isNew={true}`', '배열과 변수: `items={list}`'] },
        { t: 'p', text: 'props는 받은 쪽에서 바꾸지 않습니다. 읽기만 합니다. 바뀌는 값은 8일차 `useState`에서 배웁니다.' },
      ],
    },
  ],
  cards: [
    { id: 'd4_component', ask: 'Card 컴포넌트를 만드는 기본 모양은?', formula: '⟦function Card()⟧ { ⟦return⟧ <div>카드</div> }', tip: '대문자로 시작하는 함수가 화면을 return.' },
    { id: 'd4_receive', ask: 'name과 age를 props로 받는 문법은?', formula: 'function Card(⟦{ name, age }⟧) { ... }', tip: '괄호 안에 중괄호. 택배 상자를 바로 뜯는다.' },
    { id: 'd4_send', ask: 'Card에 name은 민지, age는 28을 넘기려면?', formula: '<Card ⟦name="민지"⟧ ⟦age={28}⟧ />', tip: '글자는 따옴표, 숫자는 중괄호.' },
  ],
  blanks: {
    word: { ask: 'title을 받아서 보여 주는 컴포넌트를 완성하세요.', code: 'function Banner(⟦{ title }⟧) {\n  ⟦return⟧ <h2>{title}</h2>\n}' },
    line: { ask: 'Menu 컴포넌트에 name은 "비빔밥", price는 숫자 8500을 넘기는 한 줄을 쓰세요.', answer: '<Menu name="비빔밥" price={8500} />', hint: '<Menu name=___ price=___ />' },
    full: { ask: 'name을 받아 p 태그에 "○○님 환영합니다"를 보여 주는 Hello 컴포넌트 전체를 쓰세요. (export는 빼고)', answer: 'function Hello({ name }) {\n  return <p>{name}님 환영합니다</p>\n}', hint: 'function ...({ ... }) {\n  return ...\n}' },
  },
  live: {
    mission: '`Hello`가 `name`을 받도록 고치고, 민지, 준호, 서연 세 사람을 환영해 보세요.',
    code: `function Hello() {
  return <p>누구님 환영합니다</p>
}

export default function App() {
  return (
    <div>
      <Hello />
    </div>
  )
}
`,
    solution: `function Hello({ name }) {
  return <p>{name}님 환영합니다</p>
}

export default function App() {
  return (
    <div>
      <Hello name="민지" />
      <Hello name="준호" />
      <Hello name="서연" />
    </div>
  )
}
`,
    check: ({ root, code }) => {
      const uses = code.match(/<Hello\s+name=/g)?.length ?? 0
      if (uses < 3) return `<Hello name="..." />를 세 번 써 보세요. 지금은 ${uses}번입니다.`
      const missing = ['민지', '준호', '서연'].filter((name) => !root.textContent.includes(`${name}님`))
      return missing.length === 0 || `화면에 ${missing.join(', ')}님이 아직 없습니다. Hello가 name을 받는지 확인해 보세요.`
    },
  },
  practice: {
    intro: '메뉴 한 줄을 부품으로 만들고 세 번 사용합니다.',
    steps: [
      { text: '실습 화면을 켜고 4일을 고릅니다.', cmd: 'npm run practice' },
      { text: 'MenuItem이 name과 price를 받도록 고칩니다.' },
      { text: 'App에서 MenuItem을 세 번 쓰고 서로 다른 값을 넘깁니다.' },
      { text: '추가 도전: MenuItem을 MenuItem.jsx 파일로 옮기고 import 해 봅니다.' },
    ],
  },
}
