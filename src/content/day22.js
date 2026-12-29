export default {
  day: 22,
  title: '컴포넌트끼리 값 나누기',
  goal: '두 컴포넌트가 같은 값을 함께 쓰게 합니다.',
  concepts: [
    {
      title: '같이 쓰는 값은 위에 둡니다',
      text: ['둘 다 쓰는 값은 둘을 감싸는 `App`에 만들고 props로 내려 줍니다. 버튼을 누르면 두 곳이 함께 바뀝니다.'],
      demo: `import { useState } from 'react'

function Header({ count }) {
  return <p>장바구니 {count}개</p>
}

function Product({ onAdd }) {
  return <button onClick={onAdd}>담기</button>
}

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header count={count} />
      <Product onAdd={() => setCount(count + 1)} />
    </>
  )
}`,
    },
    {
      title: '함수도 props로 보낼 수 있습니다',
      text: ['아래 컴포넌트는 위에 있는 값을 직접 바꾸지 못합니다. 그래서 "바꾸는 함수"를 내려받아 부릅니다. 이름은 보통 `on`으로 시작합니다.'],
    },
  ],
  cards: [
    { id: 'pass_fn', ask: 'Product에 add 함수를 onAdd로 보내려면?', formula: '<Product ⟦onAdd={add}⟧ />', tip: '함수도 값처럼 보낸다.' },
    { id: 'use_fn', ask: 'Product가 onAdd를 받아 버튼에 연결하려면?', formula: 'function Product({ ⟦onAdd⟧ }) {\n  return <button onClick={⟦onAdd⟧}>담기</button>\n}', tip: '받아서 그대로 onClick에.' },
  ],
  quiz: {
    pick: { ask: 'Header와 List가 같은 count를 쓰려면 useState를 어디에 둘까요?', options: ['Header 안', 'List 안', '둘을 감싸는 App 안'], answer: 2, why: '위에 두고 둘에게 내려 줍니다.' },
    word: { ask: '닫는 함수를 받아 연결하세요.', code: 'function Popup({ ⟦onClose⟧ }) {\n  return <button ⟦onClick⟧={onClose}>닫기</button>\n}', extra: ['close'] },
    line: { ask: 'Menu에 save 함수를 onSave라는 이름으로 보내는 태그를 써 보세요.', answer: '<Menu onSave={save} />', hint: '<Menu ______={save} />' },
  },
  live: [
    {
      mission: '`Header`가 항상 0개입니다. `count={0}`을 `count={count}`로 바꿔 보세요.',
      code: `import { useState } from 'react'

function Header({ count }) {
  return <p>장바구니 {count}개</p>
}

function Product({ onAdd }) {
  return <button onClick={onAdd}>담기</button>
}

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header count={0} />
      <Product onAdd={() => setCount(count + 1)} />
    </>
  )
}
`,
      solution: `import { useState } from 'react'

function Header({ count }) {
  return <p>장바구니 {count}개</p>
}

function Product({ onAdd }) {
  return <button onClick={onAdd}>담기</button>
}

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header count={count} />
      <Product onAdd={() => setCount(count + 1)} />
    </>
  )
}
`,
      check: async ({ text, click }) => {
        await click('담기')
        return text().includes('1개') || '<Header count={count} />가 되게 바꿔 보세요.'
      },
    },
    {
      mission: '"담기"가 움직이지 않습니다. `Product`가 `{ onAdd }`를 받고, 버튼에 `onClick={onAdd}`를 붙이게 해 보세요.',
      code: `import { useState } from 'react'

function Product() {
  return <button>담기</button>
}

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <p>장바구니 {count}개</p>
      <Product onAdd={() => setCount(count + 1)} />
    </>
  )
}
`,
      solution: `import { useState } from 'react'

function Product({ onAdd }) {
  return <button onClick={onAdd}>담기</button>
}

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <p>장바구니 {count}개</p>
      <Product onAdd={() => setCount(count + 1)} />
    </>
  )
}
`,
      check: async ({ text, code, click }) => {
        if (!/Product\(\s*\{\s*onAdd\s*\}\s*\)/.test(code)) return '먼저 Product() 괄호 안에 { onAdd }를 넣어 보세요.'
        await click('담기')
        return text().includes('1개') || '이제 <button>에 onClick={onAdd}를 붙여 보세요.'
      },
    },
  ],
}
