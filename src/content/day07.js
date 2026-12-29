export default {
  day: 7,
  title: '명함 앱 만들기',
  goal: '1주차 문법을 모두 써서 작은 앱을 완성합니다.',
  concepts: [
    {
      title: '화면을 보고 먼저 상자를 그립니다',
      blocks: [
        { t: 'p', text: '코드를 쓰기 전에 반복되는 것, 따로 이름 붙일 만한 것을 상자로 나눕니다. 상자 하나가 컴포넌트 하나입니다.' },
        { t: 'tree', items: [['App', '사람 목록을 가지고 있음'], ['  NameCard', '사람 한 명. 사람 수만큼 반복'], ['    Frame', '테두리. 안에 무엇이든 넣을 수 있음']] },
      ],
    },
    {
      title: 'children은 태그 사이에 넣은 내용입니다',
      blocks: [
        { t: 'code', file: 'Frame.jsx', code: 'function Frame({ children }) {\n  return <section className="card_frame">{children}</section>\n}\n\n<Frame>\n  <h2>김개발</h2>\n</Frame>' },
        { t: 'p', text: '`<Frame>`과 `</Frame>` 사이에 쓴 것이 `children`으로 들어옵니다. 테두리나 팝업처럼 "틀"을 만들 때 씁니다.' },
      ],
    },
    {
      title: '데이터는 위에서 아래로 내려갑니다',
      blocks: [
        { t: 'p', text: '`App`이 데이터를 가지고 있고, 아래 부품에는 필요한 값만 props로 내려 줍니다. 아래 부품은 받은 대로 그리기만 합니다.' },
        { t: 'code', file: 'App.jsx', code: '{people.map((person) => (\n  <NameCard key={person.id} name={person.name} job={person.job} />\n))}' },
      ],
    },
  ],
  cards: [
    { id: 'd7_children', ask: '태그 사이에 넣은 내용을 받는 props 이름은?', formula: 'function Frame({ ⟦children⟧ }) { return <div>⟦{children}⟧</div> }', tip: '태그가 품은 아이들(children).' },
    { id: 'd7_map_component', ask: 'people을 NameCard 여러 개로 그리려면?', formula: '{people.map((person) => <NameCard ⟦key={person.id}⟧ ⟦name={person.name}⟧ />)}', tip: 'li 자리에 내 컴포넌트를 넣으면 끝.' },
    { id: 'd7_empty', ask: '배열이 비어 있을 때 안내 문구를 보여 주려면?', formula: "{list⟦.length > 0⟧ ? <List items={list} /> : <p>⟦없습니다⟧</p>}", tip: '길이(length)를 물어보고 갈라 준다.' },
  ],
  blanks: {
    word: { ask: '안에 넣은 내용을 그대로 보여 주는 틀입니다.', code: 'function Box({ ⟦children⟧ }) {\n  return <div className="box">⟦{children}⟧</div>\n}' },
    line: { ask: 'Frame 태그 사이에 <h2>안녕</h2>을 넣은 한 줄을 쓰세요.', answer: '<Frame><h2>안녕</h2></Frame>', hint: '<Frame>______</Frame>' },
    full: { ask: 'people을 map으로 돌려 NameCard를 그리는 부분을 쓰세요. 하나는 person, key는 person.id, name은 person.name입니다. 바깥 중괄호부터 쓰세요.', answer: '{people.map((person) => (\n  <NameCard key={person.id} name={person.name} />\n))}', hint: '{people.map((...) => (\n  <NameCard key=... name=... />\n))}' },
  },
  live: {
    mission: '`Frame`이 `children`을 받아 보여 주도록 고쳐서, 비어 있는 테두리 안에 이름과 직업이 나오게 해 보세요.',
    code: `function Frame() {
  return (
    <section style={{ border: '3px solid #111111', padding: 16 }}>
    </section>
  )
}

export default function App() {
  return (
    <Frame>
      <h2>김개발</h2>
      <p>프론트엔드 개발자</p>
    </Frame>
  )
}
`,
    solution: `function Frame({ children }) {
  return (
    <section style={{ border: '3px solid #111111', padding: 16 }}>
      {children}
    </section>
  )
}

export default function App() {
  return (
    <Frame>
      <h2>김개발</h2>
      <p>프론트엔드 개발자</p>
    </Frame>
  )
}
`,
    check: ({ root }) => root.querySelector('section h2')?.textContent === '김개발' || '테두리 안이 아직 비어 있습니다. children을 받아서 {children}으로 보여 주세요.',
  },
  practice: {
    intro: '파일 세 개로 나눈 명함 앱입니다. 1주차의 마지막 과제입니다.',
    steps: [
      { text: '실습 화면을 켜고 7일을 고릅니다.', cmd: 'npm run practice' },
      { text: 'Frame.jsx를 만들어 children을 감쌉니다.' },
      { text: 'NameCard.jsx를 만들어 이름, 직업, 채용 중 표시, 기술 목록을 보여 줍니다.' },
      { text: 'App.jsx에서 people을 map으로 돌려 명함 세 장을 그립니다.' },
      { text: '기술이 없는 사람에게 "등록된 기술이 없습니다"가 나오는지 확인합니다.' },
    ],
  },
}
