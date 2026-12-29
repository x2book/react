const products = `const products = [
  { id: 1, name: '키보드', price: 30000 },
  { id: 2, name: '마우스', price: 20000 },
  { id: 3, name: '모니터', price: 150000 },
]
`
const app = (row, add) => `import { useState } from 'react'

${products}
export default function App() {
  const [cart, setCart] = useState([])

  function add(product) {
    ${add}
  }

  return (
    <>
      <h2>상품</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            ${row}
          </li>
        ))}
      </ul>
      <p>장바구니 {cart.length}개</p>
    </>
  )
}
`
const text = '{product.name} {product.price}원'
const button = ' <button onClick={() => add(product)}>담기</button>'
const addDone = 'setCart([...cart, { ...product, cartId: Date.now() }])'

export default {
  day: 29,
  title: '연습: 쇼핑 앱 1',
  goal: '상품을 보여 주고 장바구니에 담습니다.',
  concepts: [
    {
      title: '오늘과 내일 이틀 동안 만듭니다',
      text: ['오늘은 상품 목록과 담기까지 합니다. 아래 앱에서 담기를 눌러 보세요.'],
      demo: app(text + button, addDone).trimEnd(),
    },
    {
      title: '담을 때 새 이름표를 하나 더 붙입니다',
      text: ['같은 상품을 두 번 담으면 id가 겹칩니다. 그래서 `{ ...product, cartId: Date.now() }`로 "상품 정보 모두, 그리고 새 이름표"를 만듭니다. `...`은 { }에도 쓸 수 있습니다.'],
    },
  ],
  cards: [
    { id: 'spread_object', ask: 'product의 내용에 cartId를 더한 새 묶음을 만들려면?', formula: '{ ⟦...product⟧, cartId: Date.now() }', tip: '원래 내용 모두, 그리고 하나 더.' },
  ],
  quiz: {
    pick: { ask: "{ ...item, count: 2 }는 무슨 뜻인가요?", options: ['item을 두 번 반복한다', 'item의 내용 모두에 count: 2를 더한다', 'item을 지운다'], answer: 1, why: '원래 내용을 펼치고 뒤에 하나를 더합니다.' },
    word: { ask: '장바구니에 담으세요.', code: 'setCart([⟦...cart⟧, { ⟦...product⟧, cartId: ⟦Date.now()⟧ }])', extra: ['cart'] },
    line: { ask: '누르면 add(product)를 실행하는 "담기" 버튼을 써 보세요.', answer: '<button onClick={() => add(product)}>담기</button>', hint: '<button onClick={__ __ add(product)}>담기</button>' },
  },
  live: [
    {
      mission: '"상품"이라는 글자만 나옵니다. 상품마다 `{product.name} {product.price}원`이 나오게 해 보세요.',
      code: app('상품', addDone),
      solution: app(text, addDone),
      check: ({ text: read }) => (read().includes('키보드') && read().includes('150000원')) || '<li> 안의 "상품"을 {product.name} {product.price}원으로 바꿔 보세요.',
    },
    {
      mission: '가격 뒤에 "담기" 버튼을 넣어 보세요. 누르면 `add(product)`가 실행되어야 합니다.',
      code: app(text, addDone),
      solution: app(text + button, addDone),
      check: async ({ text: read, click }) => {
        await click('담기', 1)
        return read().includes('장바구니 1개') || '<button onClick={() => add(product)}>담기</button>을 써 보세요.'
      },
    },
    {
      mission: '아무리 담아도 1개입니다. `add` 안의 `[` 뒤에 `...cart, `를 넣어 계속 쌓이게 해 보세요.',
      code: app(text + button, 'setCart([{ ...product, cartId: Date.now() }])'),
      solution: app(text + button, addDone),
      check: async ({ text: read, click }) => {
        await click('담기', 0)
        await click('담기', 1)
        await click('담기', 1)
        return read().includes('장바구니 3개') || '세 번 담으면 3개가 되어야 합니다.'
      },
    },
  ],
}
