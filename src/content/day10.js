export default {
  day: 10,
  title: '목록 보여 주기 (map)',
  goal: '여러 개의 값을 한 번에 목록으로 만듭니다.',
  concepts: [
    {
      title: '여러 값은 [ ] 안에 모아 둡니다',
      text: ["`const fruits = ['사과', '포도']`처럼 대괄호로 묶고 쉼표로 나눕니다. 이것을 `배열`이라고 합니다."],
    },
    {
      title: 'map은 하나씩 꺼내 화면으로 바꿉니다',
      text: ['"fruits에서 하나씩 꺼내 fruit이라 부르고, `<li>`로 만든다"고 읽으세요.'],
      demo: `export default function App() {
  const fruits = ['사과', '포도', '귤']

  return (
    <ul>
      {fruits.map((fruit) => <li>{fruit}</li>)}
    </ul>
  )
}`,
    },
  ],
  cards: [
    { id: 'array', ask: '사과와 포도를 묶어 fruits라고 하려면?', formula: "const fruits = ⟦[⟧'사과', '포도'⟦]⟧", tip: '여러 개는 대괄호에.' },
    { id: 'map', ask: 'fruits를 하나씩 li로 바꾸려면?', formula: '{fruits⟦.map⟧((fruit) ⟦=>⟧ <li>{fruit}</li>)}', tip: '묶음.map((하나) => 화면)' },
  ],
  quiz: {
    pick: { ask: '<li>는 몇 개 나올까요?', code: "const days = ['월', '화', '수']\n\n{days.map((day) => <li>{day}</li>)}", options: ['1개', '2개', '3개'], answer: 2, why: '배열에 든 개수만큼 만들어집니다.' },
    word: { ask: '메뉴를 목록으로 만드세요.', code: '{menus.⟦map⟧((menu) ⟦=>⟧ <li>⟦{menu}⟧</li>)}', extra: ['menus'] },
    line: { ask: "'빨강'과 '파랑'을 묶어 colors라고 정하는 한 줄을 써 보세요.", answer: "const colors = ['빨강', '파랑']", hint: "const colors = _'빨강', '파랑'_" },
  },
  live: [
    {
      mission: "`'귤'` 뒤에 쉼표를 찍고 과일을 하나 더 넣어 보세요. 목록이 저절로 늘어납니다.",
      code: `export default function App() {
  const fruits = ['사과', '포도', '귤']

  return (
    <ul>
      {fruits.map((fruit) => <li>{fruit}</li>)}
    </ul>
  )
}
`,
      solution: `export default function App() {
  const fruits = ['사과', '포도', '귤', '딸기']

  return (
    <ul>
      {fruits.map((fruit) => <li>{fruit}</li>)}
    </ul>
  )
}
`,
      check: ({ root }) => root.querySelectorAll('li').length >= 4 || "'귤', '딸기'처럼 따옴표와 쉼표를 넣어 보세요.",
    },
    {
      mission: '"메뉴"라는 글자만 나옵니다. `{menu}`로 바꿔 진짜 메뉴 이름이 나오게 해 보세요.',
      code: `export default function App() {
  const menus = ['김밥', '라면', '떡볶이']

  return (
    <ul>
      {menus.map((menu) => <li>메뉴</li>)}
    </ul>
  )
}
`,
      solution: `export default function App() {
  const menus = ['김밥', '라면', '떡볶이']

  return (
    <ul>
      {menus.map((menu) => <li>{menu}</li>)}
    </ul>
  )
}
`,
      check: ({ root }) => root.querySelectorAll('li')[1]?.textContent.includes('라면') || '<li>와 </li> 사이에 {menu}를 넣어 보세요.',
    },
  ],
}
