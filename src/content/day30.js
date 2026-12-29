const app = ({ total, remove, bottom }) => `import { useState } from 'react'

const products = [
  { id: 1, name: '키보드', price: 30000 },
  { id: 2, name: '마우스', price: 20000 },
  { id: 3, name: '모니터', price: 150000 },
]

export default function App() {
  const [page, setPage] = useState('shop')
  const [cart, setCart] = useState([])
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  function add(product) {
    setCart([...cart, { ...product, cartId: Date.now() }])
  }

  function remove(cartId) {
    ${remove}
  }

  return (
    <>
      <button onClick={() => setPage('shop')}>상품</button>
      <button onClick={() => setPage('cart')}>장바구니 {cart.length}</button>

      {page === 'shop' && (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.name} <button onClick={() => add(product)}>담기</button>
            </li>
          ))}
        </ul>
      )}

      {page === 'cart' && (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.cartId}>
                {item.name} <button onClick={() => remove(item.cartId)}>빼기</button>
              </li>
            ))}
          </ul>
          <p>합계 ${total}원</p>${bottom}
        </>
      )}
    </>
  )
}
`
const removeDone = 'setCart(cart.filter((item) => item.cartId !== cartId))'
const empty = '\n          {cart.length === 0 && <p>장바구니가 비었습니다</p>}'
const fill = async ({ click }) => {
  await click('담기', 0)
  await click('담기', 1)
  await click('장바구니')
}

export default {
  day: 30,
  title: '연습: 쇼핑 앱 2',
  goal: '장바구니 화면을 만들어 앱을 완성합니다. 마지막 날입니다.',
  concepts: [
    {
      title: '완성된 앱입니다',
      text: ['화면 두 개, 담기, 빼기, 합계가 모두 들어 있습니다. 30일 동안 배운 것만으로 만들었습니다.'],
      demo: app({ total: '{total}', remove: removeDone, bottom: empty }).trimEnd(),
    },
    {
      title: '합계는 이 한 줄로 구합니다',
      text: ['`cart.reduce((sum, item) => sum + item.price, 0)`는 "0에서 시작해 가격을 하나씩 더해"라는 뜻입니다. 외우지 말고 필요할 때 문법 사전에서 복사해 쓰세요.'],
    },
  ],
  cards: [
    { id: 'reduce_sum', ask: 'cart의 가격을 모두 더하려면?', formula: 'cart⟦.reduce⟧((sum, item) => ⟦sum + item.price⟧, ⟦0⟧)', tip: '0에서 시작해 하나씩 더하기. 복사해 써도 됨.' },
  ],
  quiz: {
    pick: { ask: '장바구니를 모두 비우는 코드는?', options: ['setCart([])', 'setCart(cart)', 'cart.map()'], answer: 0, why: '빈 배열로 바꾸면 비워집니다.' },
    word: { ask: '장바구니에서 하나를 빼세요.', code: 'setCart(cart.⟦filter⟧((item) => item.cartId ⟦!==⟧ cartId))', extra: ['===', 'map'] },
    line: { ask: 'cart가 비었을 때만 <p>비었습니다</p>를 보여 주는 코드를 { }까지 써 보세요.', answer: '{cart.length === 0 && <p>비었습니다</p>}', hint: '{cart.______ === 0 && <p>비었습니다</p>}' },
  },
  live: [
    {
      mission: '합계가 항상 0원입니다. "합계 0원"의 `0`을 `{total}`로 바꿔 보세요. 담은 뒤 장바구니를 눌러 확인합니다.',
      code: app({ total: '0', remove: removeDone, bottom: empty }),
      solution: app({ total: '{total}', remove: removeDone, bottom: empty }),
      check: async (tools) => {
        await fill(tools)
        return tools.text().includes('50000원') || '<p>합계 {total}원</p>이 되게 바꿔 보세요.'
      },
    },
    {
      mission: '"빼기"가 움직이지 않습니다. `// 여기에 빼는 코드`를 지우고 `filter`로 누른 것만 빼 보세요.',
      code: app({ total: '{total}', remove: '// 여기에 빼는 코드', bottom: empty }),
      solution: app({ total: '{total}', remove: removeDone, bottom: empty }),
      check: async (tools) => {
        await fill(tools)
        await tools.click('빼기', 0)
        return (tools.count('li') === 1 && tools.text().includes('20000원')) || 'setCart(cart.filter((item) => item.cartId !== cartId))를 써 보세요.'
      },
    },
    {
      mission: '마지막 미션입니다. 합계 아랫줄에, 장바구니가 비었을 때만 `<p>장바구니가 비었습니다</p>`가 나오게 해 보세요.',
      code: app({ total: '{total}', remove: removeDone, bottom: '' }),
      solution: app({ total: '{total}', remove: removeDone, bottom: empty }),
      check: async (tools) => {
        await tools.click('장바구니')
        if (!tools.text().includes('비었습니다')) return '{cart.length === 0 && <p>장바구니가 비었습니다</p>}를 써 보세요.'
        await tools.click('상품')
        await fill(tools)
        return !tools.text().includes('비었습니다') || '담은 것이 있을 때는 안내가 나오지 않아야 합니다.'
      },
    },
  ],
}
