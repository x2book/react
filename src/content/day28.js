const pages = `function Home() {
  return <h2>홈입니다</h2>
}

function Cart() {
  return <h2>장바구니입니다</h2>
}
`

export default {
  day: 28,
  title: '화면 바꾸기',
  goal: '메뉴를 누르면 다른 화면이 나오게 합니다.',
  concepts: [
    {
      title: '지금 어떤 화면인지 기억해 둡니다',
      text: ['`page`에 화면 이름을 넣어 두고, 메뉴를 누르면 이름을 바꿉니다.'],
      demo: `import { useState } from 'react'

${pages}
export default function App() {
  const [page, setPage] = useState('home')

  return (
    <>
      <button onClick={() => setPage('home')}>홈</button>
      <button onClick={() => setPage('cart')}>장바구니</button>
      {page === 'home' && <Home />}
      {page === 'cart' && <Cart />}
    </>
  )
}`,
    },
    {
      title: '===는 "같다"입니다',
      text: ['`page === \'home\'`은 "지금 화면이 home과 같다"입니다. `=` 하나는 값을 넣는 것이고, 세 개는 비교입니다.', '주소까지 바뀌는 화면 이동은 React Router라는 도구를 씁니다. 원리는 오늘 배운 것과 같습니다.'],
    },
  ],
  cards: [
    { id: 'equal', ask: "page가 'home'과 같은지 물어보려면?", formula: "page ⟦===⟧ 'home'", tip: '= 는 넣기, === 는 비교.' },
    { id: 'show_page', ask: "page가 'cart'일 때만 Cart를 보여 주려면?", formula: "{page === 'cart' ⟦&&⟧ ⟦<Cart />⟧}", tip: '화면 이름이 같을 때만 보여 주기.' },
  ],
  quiz: {
    pick: { ask: '"같은지 비교"하는 것은?', options: ['=', '===', '=>'], answer: 1, why: '= 는 값을 넣기, === 는 비교, => 는 함수입니다.' },
    word: { ask: '메뉴를 누르면 소개 화면이 나오게 하세요.', code: "<button onClick={() => ⟦setPage⟧('about')}>소개</button>\n{page ⟦===⟧ 'about' && <About />}", extra: ['='] },
    line: { ask: "page가 'home'일 때만 <Home />을 보여 주는 코드를 { }까지 써 보세요.", answer: "{page === 'home' && <Home />}", hint: "{page ___ 'home' && <Home />}" },
  },
  live: [
    {
      mission: '"장바구니" 버튼을 눌러도 화면이 안 바뀝니다. 버튼에 `onClick={() => setPage(\'cart\')}`를 붙여 보세요.',
      code: `import { useState } from 'react'

${pages}
export default function App() {
  const [page, setPage] = useState('home')

  return (
    <>
      <button onClick={() => setPage('home')}>홈</button>
      <button>장바구니</button>
      {page === 'home' && <Home />}
      {page === 'cart' && <Cart />}
    </>
  )
}
`,
      solution: `import { useState } from 'react'

${pages}
export default function App() {
  const [page, setPage] = useState('home')

  return (
    <>
      <button onClick={() => setPage('home')}>홈</button>
      <button onClick={() => setPage('cart')}>장바구니</button>
      {page === 'home' && <Home />}
      {page === 'cart' && <Cart />}
    </>
  )
}
`,
      check: async ({ text, click }) => {
        await click('장바구니')
        return text().includes('장바구니입니다') || "장바구니 버튼에 onClick={() => setPage('cart')}를 붙여 보세요."
      },
    },
    {
      mission: '장바구니를 누르면 빈 화면이 나옵니다. `<Home />` 줄 아래에 `Cart`를 보여 주는 줄을 써 보세요.',
      code: `import { useState } from 'react'

${pages}
export default function App() {
  const [page, setPage] = useState('home')

  return (
    <>
      <button onClick={() => setPage('home')}>홈</button>
      <button onClick={() => setPage('cart')}>장바구니</button>
      {page === 'home' && <Home />}
    </>
  )
}
`,
      solution: `import { useState } from 'react'

${pages}
export default function App() {
  const [page, setPage] = useState('home')

  return (
    <>
      <button onClick={() => setPage('home')}>홈</button>
      <button onClick={() => setPage('cart')}>장바구니</button>
      {page === 'home' && <Home />}
      {page === 'cart' && <Cart />}
    </>
  )
}
`,
      check: async ({ text, click }) => {
        if (text().includes('장바구니입니다')) return '처음에는 홈만 보여야 합니다.'
        await click('장바구니')
        return text().includes('장바구니입니다') || "{page === 'cart' && <Cart />}를 써 보세요."
      },
    },
  ],
}
