const cart = (state, plus, line) => `import { useState } from 'react'

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: '우유', price: 3000 },
  ])
${state}
  function add() {
    setItems([...items, { id: Date.now(), name: '빵', price: 2000 }])${plus}
  }

  function clear() {
    setItems([])
  }

  return (
    <>
      <button onClick={add}>빵 담기</button>
      <button onClick={clear}>비우기</button>
      <p>${line}</p>
    </>
  )
}
`
const sum = 'const total = items.reduce((sum, item) => sum + item.price, 0)'

const pickOne = (state, set, middle) => `import { useState } from 'react'

const foods = [
  { id: 1, name: '김밥', price: 4000 },
  { id: 2, name: '라면', price: 5000 },
]

export default function App() {
  const [pickedId, setPickedId] = useState(1)
${state}
  return (
    <>
      {foods.map((food) => (
        <button key={food.id} onClick={() => ${set}}>{food.name}</button>
      ))}
      <p>${middle}</p>
    </>
  )
}
`

export default {
  day: 36,
  title: '계산할 수 있으면 저장하지 않기',
  goal: 'useState를 꼭 필요한 것에만 씁니다.',
  docs: { title: 'Effect가 필요하지 않은 경우', url: 'https://ko.react.dev/learn/you-might-not-need-an-effect' },
  concepts: [
    {
      title: '합계를 따로 저장하면 어긋납니다',
      text: ['`items`와 `total`을 둘 다 저장하면 바꿀 때마다 둘 다 고쳐야 합니다. 하나라도 잊으면 틀린 합계가 나옵니다. 아래에서 "비우기"를 눌러 보세요.'],
      demo: cart('  const [total, setTotal] = useState(3000)\n', '\n    setTotal(total + 2000)', '{items.length}개, 합계 {total}원').trimEnd(),
    },
    {
      title: '그릴 때마다 계산하면 늘 맞습니다',
      text: ['`items`가 바뀌면 화면을 다시 그리고, 그때 `total`도 다시 계산됩니다. 고칠 곳이 하나뿐이라 어긋날 수 없습니다.', '개수, 합계, 거른 목록, 검사 결과는 모두 계산으로 만들 수 있습니다. 저장하지 마세요.'],
      demo: cart(`  ${sum}\n`, '', '{items.length}개, 합계 {total}원').trimEnd(),
    },
  ],
  cards: [
    { id: 'derived', ask: 'items의 개수를 count로 쓰려면?', formula: '⟦const count = items.length⟧', tip: '계산할 수 있는 값은 useState로 만들지 않기.' },
  ],
  quiz: {
    pick: { ask: '셋 중 useState로 저장해야 하는 것은?', options: ['할 일의 개수', '입력창에 쓰고 있는 글자', '안 끝낸 할 일 목록'], answer: 1, why: '개수와 거른 목록은 할 일 목록에서 계산할 수 있습니다. 쓰는 글자는 다른 데서 알 수 없습니다.' },
    word: { ask: '저장하지 않고 계산하세요.', code: 'const [todos, setTodos] = ⟦useState⟧([])\nconst left = todos.⟦filter⟧((todo) => !todo.done).⟦length⟧', extra: ['setTodos'] },
    line: { ask: 'text가 빈칸인지를 isEmpty라는 이름으로 계산하는 한 줄을 써 보세요. trim은 쓰지 않습니다.', answer: "const isEmpty = text === ''", hint: "_____ isEmpty = text ___ ''" },
  },
  live: [
    {
      mission: '"비우기"를 눌러도 합계가 남습니다. `total`을 저장하지 말고 `items`에서 계산해 보세요. `useState`와 `setTotal` 줄은 지웁니다.',
      hint: sum,
      code: cart('  const [total, setTotal] = useState(3000)\n', '\n    setTotal(total + 2000)', '합계 {total}원'),
      solution: cart(`  ${sum}\n`, '', '합계 {total}원'),
      check: async ({ text, code, click }) => {
        if (code.includes('setTotal')) return 'total을 만드는 useState 줄과 setTotal 줄을 지우고, const total = ...로 계산해 보세요.'
        await click('빵 담기')
        if (!text().includes('합계 5000원')) return '빵을 하나 담으면 5000원이어야 합니다.'
        await click('비우기')
        return text().includes('합계 0원') || '비우면 0원이어야 합니다.'
      },
    },
    {
      mission: '고른 음식을 통째로 저장하지 말고 번호만 저장합니다. `picked`를 `pickedId`로 찾아 보세요. `filter`로 거른 뒤 첫 번째를 꺼내면 됩니다.',
      hint: 'const picked = foods.filter((food) => food.id === pickedId)[0]',
      code: pickOne('  const picked = foods[0]\n', 'setPickedId(food.id)', '{picked.name} {picked.price}원'),
      solution: pickOne('  const picked = foods.filter((food) => food.id === pickedId)[0]\n', 'setPickedId(food.id)', '{picked.name} {picked.price}원'),
      check: async ({ text, root, click }) => {
        await click('라면')
        return root.querySelector('p')?.textContent.includes('라면 5000원') || `라면을 누르면 "라면 5000원"이 나와야 합니다. 지금 화면: ${text()}`
      },
    },
    {
      mission: '"평균 ...원"을 보여 주세요. 새 `useState` 없이 `items`에서 계산합니다. 비었을 때는 0원이어야 합니다.',
      hint: `${sum}\nconst average = items.length === 0 ? 0 : total / items.length`,
      code: cart('', '', '평균 원'),
      solution: cart(`  ${sum}\n  const average = items.length === 0 ? 0 : total / items.length\n`, '', '평균 {average}원'),
      check: async ({ text, code, click }) => {
        if ((code.match(/useState\(/g) ?? []).length > 1) return 'useState는 하나만 두고 계산해 보세요.'
        if (!text().includes('평균 3000원')) return '처음에는 평균 3000원이어야 합니다. 합계를 개수로 나눠 보세요.'
        await click('빵 담기')
        if (!text().includes('평균 2500원')) return '빵을 담으면 평균 2500원이어야 합니다.'
        await click('비우기')
        return text().includes('평균 0원') || '0으로 나누면 이상한 값이 나옵니다. items.length === 0일 때는 0으로 정해 보세요.'
      },
    },
  ],
}
