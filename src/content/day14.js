const items = `const items = [
  { id: 1, name: '김밥', price: 4000, isSoldOut: false },
  { id: 2, name: '라면', price: 5000, isSoldOut: true },
  { id: 3, name: '떡볶이', price: 6000, isSoldOut: false },
]
`

export default {
  day: 14,
  title: '연습: 메뉴판 만들기',
  goal: '이번 주에 배운 것만으로 메뉴판을 완성합니다. 새 문법은 없습니다.',
  concepts: [
    {
      title: '오늘 만들 화면입니다',
      text: ['목록은 `map`, 품절 표시는 `&&`로 만들었습니다. 아래 고쳐 보기에서 한 단계씩 만들어 봅니다.'],
      demo: `${items}
export default function App() {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} {item.price}원
          {item.isSoldOut && <b> 품절</b>}
        </li>
      ))}
    </ul>
  )
}`,
    },
  ],
  cards: [],
  quiz: {
    pick: { ask: '품절일 때만 표시하려면 무엇을 쓸까요?', options: ['map', '&&', 'key'], answer: 1, why: '&&는 앞이 맞을 때만 뒤를 보여 줍니다.' },
    word: { ask: '목록을 완성하세요.', code: '{items.⟦map⟧((item) => (\n  <li ⟦key⟧={item.id}>{item⟦.name⟧}</li>\n))}', extra: ['filter'] },
    line: { ask: 'item.isSoldOut이 맞을 때만 <b>품절</b>을 보여 주는 코드를 { }까지 써 보세요.', answer: '{item.isSoldOut && <b>품절</b>}', hint: '{item.isSoldOut __ <b>품절</b>}' },
  },
  live: [
    {
      mission: '이름 옆에 가격도 나오게 해 보세요. `{item.price}원`을 넣으면 됩니다.',
      code: `${items}
export default function App() {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name}
        </li>
      ))}
    </ul>
  )
}
`,
      solution: `${items}
export default function App() {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} {item.price}원
        </li>
      ))}
    </ul>
  )
}
`,
      check: ({ root }) => root.textContent.includes('6000원') || '{item.name} 뒤에 {item.price}원을 써 보세요.',
    },
    {
      mission: '품절인 메뉴에만 `<b>품절</b>`이 나오게 해 보세요.',
      code: `${items}
export default function App() {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} {item.price}원
        </li>
      ))}
    </ul>
  )
}
`,
      solution: `${items}
export default function App() {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} {item.price}원
          {item.isSoldOut && <b> 품절</b>}
        </li>
      ))}
    </ul>
  )
}
`,
      check: ({ root }) => {
        const marked = [...root.querySelectorAll('li')].filter((li) => li.textContent.includes('품절'))
        return (marked.length === 1 && marked[0].textContent.includes('라면')) || '라면에만 품절이 나와야 합니다. {item.isSoldOut && <b> 품절</b>}을 넣어 보세요.'
      },
    },
    {
      mission: '살 수 있는 메뉴만 보여 주세요. `item.isSoldOut` 앞에 `!`를 붙이면 됩니다.',
      code: `${items}
export default function App() {
  const canBuy = items.filter((item) => item.isSoldOut)

  return (
    <>
      <h2>주문 가능 {canBuy.length}개</h2>
      <ul>
        {canBuy.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
    </>
  )
}
`,
      solution: `${items}
export default function App() {
  const canBuy = items.filter((item) => !item.isSoldOut)

  return (
    <>
      <h2>주문 가능 {canBuy.length}개</h2>
      <ul>
        {canBuy.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
    </>
  )
}
`,
      check: ({ root }) => (root.querySelectorAll('li').length === 2 && root.textContent.includes('떡볶이')) || '김밥과 떡볶이 두 개만 나와야 합니다.',
    },
  ],
}
