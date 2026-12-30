const foods = `const foods = [
  { id: 1, name: '김밥', price: 4000 },
  { id: 2, name: '라면', price: 5000 },
  { id: 3, name: '떡볶이', price: 6000 },
]
`
const detail = (line, guard) => `import { useState } from 'react'

${foods}
export default function App() {
  const [id, setId] = useState(null)
  ${line}

  return (
    <>
      {foods.map((food) => (
        <button key={food.id} onClick={() => setId(food.id)}>{food.name}</button>
      ))}
      <button onClick={() => setId(99)}>없는 음식</button>
      ${guard}
    </>
  )
}
`
const find = 'const picked = foods.find((food) => food.id === id)'
const show = '{picked ? <p>{picked.name}은 {picked.price}원</p> : <p>고른 음식이 없습니다</p>}'

const cart = (line) => `import { useState } from 'react'

${foods}
export default function App() {
  const [cart, setCart] = useState([])

  function add(food) {
    ${line}
    if (isIn) return alert('이미 담았습니다')
    setCart([...cart, food])
  }

  return (
    <>
      {foods.map((food) => (
        <button key={food.id} onClick={() => add(food)}>{food.name}</button>
      ))}
      <p>담은 것 {cart.length}개</p>
    </>
  )
}
`
const some = 'const isIn = cart.some((item) => item.id === food.id)'

export default {
  day: 38,
  title: '찾기와 확인하기 (find, some)',
  goal: '목록에서 하나를 꺼내고, 들어 있는지 물어봅니다.',
  docs: { title: 'MDN: Array', url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Array' },
  concepts: [
    {
      title: 'find는 맞는 것 "하나"를 꺼냅니다',
      text: ['`filter`는 목록을 주고, `find`는 처음 찾은 하나를 줍니다. 그래서 `[0]`이 필요 없습니다.', '못 찾으면 비어 있습니다(`undefined`). 그대로 `.name`을 꺼내면 오류가 나므로, 있는지 먼저 확인합니다.'],
      demo: detail(find, show).trimEnd(),
    },
    {
      title: 'some은 "있어, 없어?"를 묻습니다',
      text: ['하나라도 맞으면 `true`입니다. 이미 담은 물건인지, 이름이 겹치는지 확인할 때 씁니다. 같은 음식을 두 번 눌러 보세요.'],
      demo: cart(some).trimEnd(),
    },
  ],
  cards: [
    { id: 'find', ask: 'id가 같은 음식 하나를 꺼내려면?', formula: 'foods⟦.find⟧((food) => food.id === id)', tip: 'filter는 목록, find는 하나.' },
    { id: 'some', ask: 'cart에 같은 id가 들어 있는지 물으려면?', formula: 'cart⟦.some⟧((item) => item.id === id)', tip: 'some = 하나라도 있어? 답은 true 또는 false.' },
  ],
  quiz: {
    pick: { ask: '[3, 7, 9].find((n) => n > 5)의 결과는?', options: ['[7, 9]', '7', 'true'], answer: 1, why: '처음으로 맞는 하나만 꺼냅니다. true를 주는 것은 some입니다.' },
    word: { ask: '하나를 찾고, 없으면 안내하세요.', code: 'const user = users.⟦find⟧((user) => user.id === id)\nif (⟦!⟧user) ⟦return⟧ <p>없습니다</p>', extra: ['some', 'filter'] },
    line: { ask: "names에 '민지'와 같은 것이 있는지 묻는 코드를 써 보세요. 하나는 name이라고 부릅니다.", answer: "names.some((name) => name === '민지')", hint: "names.____((name) => name ___ '민지')" },
  },
  live: [
    {
      mission: '`filter`는 목록을 주기 때문에 이름이 나오지 않습니다. 하나만 꺼내는 것으로 바꿔 보세요.',
      hint: find,
      code: detail('const picked = foods.filter((food) => food.id === id)', show),
      solution: detail(find, show),
      check: async ({ text, click }) => {
        await click('라면')
        return text().includes('라면은 5000원') || 'filter를 find로 바꿔 보세요.'
      },
    },
    {
      mission: '같은 음식이 계속 담깁니다. 이미 담았는지 `isIn`에 계산해 넣어 보세요.',
      hint: some,
      code: cart('const isIn = false'),
      solution: cart(some),
      check: async ({ text, alerts, click }) => {
        await click('김밥')
        await click('라면')
        if (!text().includes('담은 것 2개')) return '서로 다른 음식은 담겨야 합니다.'
        await click('김밥')
        return (text().includes('담은 것 2개') && alerts.length === 1) || '김밥을 두 번 누르면 "이미 담았습니다"가 나와야 합니다. cart.some을 써 보세요.'
      },
    },
    {
      mission: '"없는 음식"을 누르면 화면이 멈춥니다. 찾지 못했을 때는 `<p>고른 음식이 없습니다</p>`가 나오게 고쳐 보세요. 처음 화면에서도 나와야 합니다.',
      hint: show,
      code: detail(find, '{id && <p>{picked.name}은 {picked.price}원</p>}'),
      solution: detail(find, show),
      check: async ({ text, click }) => {
        if (!text().includes('고른 음식이 없습니다')) return '처음에는 아무것도 고르지 않았으니 안내가 나와야 합니다. picked ? ... : ... 모양을 써 보세요.'
        await click('김밥')
        if (!text().includes('김밥은 4000원')) return '김밥을 누르면 "김밥은 4000원"이 나와야 합니다.'
        await click('없는 음식')
        return text().includes('고른 음식이 없습니다') || '없는 음식을 눌러도 안내가 나와야 합니다. id가 아니라 picked를 확인하세요.'
      },
    },
  ],
}
