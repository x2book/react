const app = ({ sorted, head = '' }) => `import { useState } from 'react'

const foods = [
  { id: 1, name: '떡볶이', price: 6000 },
  { id: 2, name: '김밥', price: 4000 },
  { id: 3, name: '라면', price: 5000 },
]

export default function App() {
  const [order, setOrder] = useState('low')
${head}  ${sorted}

  return (
    <>
      <select value={order} onChange={(e) => setOrder(e.target.value)}>
        <option value="low">낮은 가격순</option>
        <option value="high">높은 가격순</option>
        <option value="name">이름순</option>
      </select>
      <ul>
        {sorted.map((food) => <li key={food.id}>{food.name} {food.price}원</li>)}
      </ul>
    </>
  )
}
`
const compare = `  const compare = {
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name),
  }
`
const byOrder = 'const sorted = [...foods].sort(compare[order])'
const low = 'const sorted = [...foods].sort((a, b) => a.price - b.price)'
const names = (root) => [...root.querySelectorAll('li')].map((li) => li.textContent.split(' ')[0]).join(', ')

export default {
  day: 40,
  title: '정렬하기',
  goal: '가격순, 이름순으로 줄을 다시 세웁니다.',
  docs: { title: 'MDN: toSorted', url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted' },
  concepts: [
    {
      title: 'a - b는 작은 것부터, b - a는 큰 것부터입니다',
      text: ['`sort`는 두 개씩 꺼내 비교합니다. 빼기 순서만 기억하면 됩니다. a - b는 작은 것부터입니다.', '글자는 뺄 수 없어서 `a.name.localeCompare(b.name)`을 씁니다. 가나다순이 됩니다.'],
      demo: app({ sorted: byOrder, head: compare }).trimEnd(),
    },
    {
      title: '[...foods]로 복사한 뒤 정렬합니다',
      text: ['`sort`는 원래 목록의 순서를 바꿔 버립니다. 원래 목록을 직접 바꾸면 안 되므로, 복사본을 만들어 정렬합니다.', '최신 브라우저에서는 `foods.toSorted(...)`를 써도 됩니다. 복사와 정렬을 한 번에 해 줍니다.'],
    },
  ],
  cards: [
    { id: 'sort_number', ask: '가격이 낮은 것부터 세우려면?', formula: '⟦[...foods]⟧.sort((a, b) => ⟦a.price - b.price⟧)', tip: '복사하고 정렬. a - b는 작은 것부터.' },
    { id: 'sort_name', ask: '이름을 가나다순으로 비교하려면?', formula: 'a.name⟦.localeCompare⟧(b.name)', tip: '글자는 빼기 대신 localeCompare.' },
  ],
  quiz: {
    pick: { ask: '[3, 1, 2].sort((a, b) => b - a)의 결과는?', options: ['[1, 2, 3]', '[3, 2, 1]', '[2, 1, 3]'], answer: 1, why: 'b - a는 큰 것부터입니다.' },
    word: { ask: '원래 목록은 두고, 나이가 많은 순으로 세우세요.', code: '[⟦...users⟧].⟦sort⟧((a, b) => ⟦b.age⟧ - ⟦a.age⟧)', extra: ['users', 'filter'] },
    line: { ask: 'items를 복사해서 price가 낮은 것부터 정렬하는 코드를 써 보세요. a와 b를 씁니다.', answer: '[...items].sort((a, b) => a.price - b.price)', hint: '[________].____((a, b) => a.price _ b.price)' },
  },
  live: [
    {
      mission: '낮은 가격순인데 비싼 것이 먼저 나옵니다. 빼는 순서를 바꿔 보세요.',
      hint: '(a, b) => a.price - b.price',
      code: app({ sorted: 'const sorted = [...foods].sort((a, b) => b.price - a.price)' }),
      solution: app({ sorted: low }),
      check: ({ root }) => names(root) === '김밥, 라면, 떡볶이' || `김밥, 라면, 떡볶이 순이어야 합니다. 지금은 ${names(root)}입니다.`,
    },
    {
      mission: '선택 상자를 바꿔도 순서가 그대로입니다. `order`가 `high`면 비싼 것부터, 아니면 싼 것부터 나오게 `? :`로 고쳐 보세요.',
      hint: "const sorted = [...foods].sort((a, b) => (order === 'high' ? b.price - a.price : a.price - b.price))",
      code: app({ sorted: low }),
      solution: app({ sorted: "const sorted = [...foods].sort((a, b) => (order === 'high' ? b.price - a.price : a.price - b.price))" }),
      check: async ({ root, pick }) => {
        if (names(root) !== '김밥, 라면, 떡볶이') return '처음에는 싼 것부터 나와야 합니다.'
        await pick('high')
        return names(root) === '떡볶이, 라면, 김밥' || `높은 가격순은 떡볶이, 라면, 김밥이어야 합니다. 지금은 ${names(root)}입니다.`
      },
    },
    {
      mission: '세 가지 순서를 모두 만들어 보세요. `compare`에 비교 방법 세 개를 넣고 `compare[order]`로 고릅니다. 이름순은 가나다순입니다.',
      hint: `${compare}  ${byOrder}`.replace(/^ {2}/gm, ''),
      code: app({ sorted: 'const sorted = [...foods]', head: '  const compare = {\n    low: (a, b) => a.price - b.price,\n  }\n' }),
      solution: app({ sorted: byOrder, head: compare }),
      check: async ({ root, pick }) => {
        if (names(root) !== '김밥, 라면, 떡볶이') return '낮은 가격순부터 맞춰 보세요. [...foods].sort(compare[order])'
        await pick('high')
        if (names(root) !== '떡볶이, 라면, 김밥') return '높은 가격순이 아직 맞지 않습니다. high를 만들어 보세요.'
        await pick('name')
        return names(root) === '김밥, 떡볶이, 라면' || '이름순은 김밥, 떡볶이, 라면이어야 합니다. localeCompare를 써 보세요.'
      },
    },
  ],
}
