const app = ({ found, sorted, options }) => `import { useEffect, useState } from 'react'

export default function App() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [filter, setFilter] = useState({ word: '', category: '전체', order: 'low' })

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data)
        setIsLoading(false)
      })
  }, [])

  function change(e) {
    setFilter({ ...filter, [e.target.name]: e.target.value })
  }

  ${found}
  ${sorted}

  if (isLoading) return <p>불러오는 중...</p>

  return (
    <>
      <input name="word" placeholder="상품 찾기" value={filter.word} onChange={change} />
      <select name="category" value={filter.category} onChange={change}>
        ${options}
      </select>
      <select name="order" value={filter.order} onChange={change}>
        <option value="low">낮은 가격순</option>
        <option value="high">높은 가격순</option>
      </select>
      <p>{sorted.length}개</p>
      <ul>
        {sorted.map((item) => <li key={item.id}>{item.name} {item.price}원</li>)}
      </ul>
    </>
  )
}
`
const word = 'item.name.includes(filter.word)'
const category = "(filter.category === '전체' || item.category === filter.category)"
const done = {
  found: `const found = products.filter((item) => ${word} && ${category})`,
  sorted: "const sorted = [...found].sort((a, b) => (filter.order === 'low' ? a.price - b.price : b.price - a.price))",
  options: "{['전체', '전자', '문구', '생활'].map((name) => <option key={name} value={name}>{name}</option>)}",
}

export default {
  day: 44,
  title: '연습: 상품 검색 화면',
  goal: '불러오기, 검색, 분류, 정렬을 한 화면에 모읍니다.',
  concepts: [
    {
      title: '오늘 만들 화면입니다',
      text: ['검색 조건 세 개를 `filter` 하나에 모았습니다. 33일차의 `change` 함수가 입력창과 선택 상자를 모두 처리합니다.'],
      demo: app(done).trimEnd(),
    },
    {
      title: '거르고, 그다음 정렬합니다',
      text: ['불러온 상품(`products`) → 거른 상품(`found`) → 정렬한 상품(`sorted`) 순서로 계산합니다. 저장하는 것은 `products`뿐입니다.', '`||`는 "둘 중 하나라도 맞으면"입니다. 분류가 "전체"이거나, 상품의 분류와 같으면 통과합니다.'],
    },
  ],
  cards: [
    { id: 'or', ask: '"전체이거나 분류가 같으면"을 쓰려면?', formula: "category === '전체' ⟦||⟧ item.category === category", tip: '&&는 둘 다, ||는 하나라도.' },
  ],
  quiz: {
    pick: { ask: 'true || false의 결과는?', options: ['true', 'false', '오류'], answer: 0, why: '하나라도 true면 true입니다.' },
    word: { ask: '검색어와 분류를 모두 만족하는 것만 남기세요.', code: "items.⟦filter⟧((item) =>\n  item.name.⟦includes⟧(word) ⟦&&⟧ (type === '전체' ⟦||⟧ item.type === type))", extra: ['!=='] },
    line: { ask: "a가 1이거나 b가 1인지 묻는 코드를 써 보세요.", answer: 'a === 1 || b === 1', hint: 'a ___ 1 __ b ___ 1' },
  },
  live: [
    {
      mission: '검색창에 글자를 써도 모두 나옵니다. `found`를 이름에 `filter.word`가 들어 있는 상품만 남게 고쳐 보세요.',
      hint: `const found = products.filter((item) => ${word})`,
      code: app({ ...done, found: 'const found = products' }),
      solution: app({ ...done, found: `const found = products.filter((item) => ${word})` }),
      check: async ({ count, type, wait }) => {
        await wait(80)
        if (count('li') !== 7) return '처음에는 7개가 나와야 합니다.'
        await type('키보드')
        return count('li') === 2 || `"키보드"를 쓰면 2개가 나와야 하는데 ${count('li')}개입니다.`
      },
    },
    {
      mission: '분류를 바꿔도 그대로입니다. `found`의 조건 뒤에 `&&`로 분류 조건을 더해 보세요. "전체"일 때는 모두 나와야 합니다.',
      hint: `&& ${category}`,
      code: app({ ...done, found: `const found = products.filter((item) => ${word})` }),
      solution: app(done),
      check: async ({ count, type, pick, wait }) => {
        await wait(80)
        if (count('li') !== 7) return '"전체"일 때는 7개가 모두 나와야 합니다. ||를 써 보세요.'
        await pick('문구', 0)
        if (count('li') !== 2) return `"문구"를 고르면 2개가 나와야 하는데 ${count('li')}개입니다.`
        await pick('전자', 0)
        await type('무선')
        return count('li') === 2 || '"전자"에서 "무선"을 찾으면 2개가 나와야 합니다. 두 조건을 &&로 이으세요.'
      },
    },
    {
      mission: '`found`와 `sorted`를 모두 직접 써 보세요. 검색, 분류, 가격순이 함께 움직여야 합니다.',
      hint: `${done.found}\n${done.sorted}`,
      code: app({ ...done, found: '// 여기에 found를 계산하는 코드', sorted: '// 여기에 found를 정렬한 sorted\n  const sorted = products' }),
      solution: app(done),
      check: async ({ root, count, type, pick, wait }) => {
        await wait(80)
        const firstItem = () => root.querySelector('li')?.textContent ?? ''
        if (count('li') !== 7 || !firstItem().includes('볼펜')) return '처음에는 7개가 싼 것부터 나와야 합니다. 볼펜이 맨 위입니다.'
        await pick('high', 1)
        if (!firstItem().includes('무선 키보드')) return '높은 가격순이면 무선 키보드가 맨 위여야 합니다.'
        await pick('생활', 0)
        if (count('li') !== 2 || !firstItem().includes('텀블러')) return '"생활"을 고르면 텀블러, 머그컵 순이어야 합니다.'
        await type('머그')
        return count('li') === 1 || '"머그"를 찾으면 하나만 나와야 합니다.'
      },
    },
  ],
}
