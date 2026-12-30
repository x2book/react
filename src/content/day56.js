const app = ({ badge = 'const { items } = useCart()', product = 'const { add } = useCart()', wrap = ['<CartProvider>', '</CartProvider>'] } = {}) => `import { CartProvider, useCart } from './cart.jsx'

function Badge() {
  ${badge}
  return <p>장바구니 {items.length}개</p>
}

function Product({ name }) {
  ${product}
  return <button onClick={() => add(name)}>{name} 담기</button>
}

export default function App() {
  return (
    ${wrap[0]}
      <Badge />
      <Product name="키보드" />
      <Product name="마우스" />
    ${wrap[1]}
  )
}
`
const cart = ({ value = '{ items, add, clear }', inside = '{children}', hook = 'return useContext(CartContext)' } = {}) => `import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  function add(name) {
    setItems([...items, name])
  }

  function clear() {
    setItems([])
  }

  return <CartContext value={${value}}>${inside}</CartContext>
}

export function useCart() {
  ${hook}
}
`
const files = (main = app(), store = cart()) => ({ 'App.jsx': main, 'cart.jsx': store })
const clearButton = 'const { items, clear } = useCart()'

export default {
  day: 56,
  title: 'Provider로 묶기',
  goal: '값과 바꾸는 함수를 한 파일에 담아 어디서나 씁니다.',
  docs: { title: 'Reducer와 Context로 앱 확장하기', url: 'https://ko.react.dev/learn/scaling-up-with-reducer-and-context' },
  concepts: [
    {
      title: '장바구니에 관한 것은 모두 cart.jsx에 있습니다',
      text: ['`CartProvider`가 값과 함수를 갖고 방송합니다. 쓰는 쪽은 `useCart()` 한 줄로 필요한 것만 꺼냅니다.', '`App`에는 `useState`가 하나도 없습니다. 화면이 늘어나도 `useCart()`만 부르면 됩니다.'],
      demo: files(app().trimEnd(), cart().trimEnd()),
    },
    {
      title: 'Provider는 13일차의 감싸는 컴포넌트입니다',
      text: ['`children`을 받아 `<CartContext>`로 감싸 줍니다. 그래서 `<CartProvider>` 안에 넣은 모든 컴포넌트가 값을 꺼낼 수 있습니다.', '여러 개를 줄 때는 `value={{ items, add }}`처럼 묶음으로 줍니다. 바깥 { }는 "코드", 안쪽 { }는 "묶음"입니다.'],
    },
  ],
  cards: [
    { id: 'provider', ask: '값과 함수를 함께 방송하는 Provider의 return은?', formula: 'return <CartContext value={⟦{ items, add }⟧}>⟦{children}⟧</CartContext>', tip: '묶어서 주고, 안쪽은 children.' },
    { id: 'context_hook', ask: '꺼내 쓰기 쉽게 훅으로 만들려면?', formula: 'export function ⟦useCart⟧() {\n  return ⟦useContext(CartContext)⟧\n}', tip: 'useCart() 한 줄로 어디서나.' },
  ],
  quiz: {
    pick: { ask: 'CartProvider 밖에 있는 컴포넌트에서 useCart()를 부르면?', options: ['새 장바구니가 생긴다', '처음에 넣은 null이 나온다', '안쪽과 같은 값이 나온다'], answer: 1, why: '방송 범위 밖이라 createContext에 넣은 처음 값이 나옵니다.' },
    word: { ask: 'Provider를 완성하세요.', code: 'export function UserProvider({ ⟦children⟧ }) {\n  const [user, setUser] = ⟦useState⟧(null)\n  return <UserContext ⟦value⟧={{ user, setUser }}>⟦{children}⟧</UserContext>\n}', extra: ['user'] },
    line: { ask: 'useCart에서 items와 clear를 꺼내는 한 줄을 써 보세요.', answer: 'const { items, clear } = useCart()', hint: 'const { _____, _____ } = _______()' },
  },
  live: [
    {
      mission: '`items`를 꺼낼 수 없다는 오류가 납니다. `App`의 내용을 `CartProvider`로 감싸 보세요.',
      hint: '<CartProvider>\n</CartProvider>',
      code: files(app({ wrap: ['<>', '</>'] })),
      solution: files(),
      check: async ({ text, click }) => {
        await click('키보드')
        await click('마우스')
        return text().includes('장바구니 2개') || '두 개를 담으면 2개가 나와야 합니다.'
      },
    },
    {
      mission: '"비우기" 버튼을 `Badge`에 만들어 보세요. `clear`는 이미 `cart.jsx`에 있습니다. 꺼내서 `<p>` 안에 버튼을 넣고 연결합니다.',
      hint: `${clearButton}\nreturn <p>장바구니 {items.length}개 <button onClick={clear}>비우기</button></p>`,
      code: files(),
      solution: files(app({ badge: clearButton }).replace('개</p>', '개 <button onClick={clear}>비우기</button></p>')),
      check: async ({ text, click }) => {
        await click('키보드')
        if (!text().includes('장바구니 1개')) return '담으면 1개가 되어야 합니다.'
        await click('비우기')
        return text().includes('장바구니 0개') || '"비우기"를 누르면 0개가 되어야 합니다. onClick={clear}를 붙여 보세요.'
      },
    },
    {
      mission: '`cart.jsx`를 완성해 보세요. `CartProvider`가 값과 함수를 묶어 주고 안쪽 내용을 보여 줘야 합니다. `useCart`는 그 값을 꺼냅니다.',
      hint: 'return <CartContext value={{ items, add, clear }}>{children}</CartContext>\n\nreturn useContext(CartContext)',
      code: files(app(), cart({ value: 'null', inside: '', hook: '// 여기에서 꺼내 돌려주기' })),
      solution: files(),
      check: async ({ text, click }) => {
        if (!text().includes('장바구니 0개')) return '아직 화면이 비어 있습니다. value, {children}, useCart 세 곳을 채워 보세요.'
        await click('키보드')
        await click('마우스')
        return text().includes('장바구니 2개') || '담으면 개수가 늘어야 합니다. value에 add도 들어 있는지 확인해 보세요.'
      },
    },
  ],
}
