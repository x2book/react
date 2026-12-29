export default {
  day: 16,
  title: '숫자 바꾸기 (useState)',
  goal: '누를 때마다 화면의 숫자가 바뀌게 합니다.',
  concepts: [
    {
      title: '바뀌는 값은 useState로 만듭니다',
      text: ['`count`는 지금 값, `setCount`는 값을 바꾸는 버튼 같은 것, 괄호 안의 `0`은 처음 값입니다.'],
      demo: `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>더하기</button>
    </>
  )
}`,
    },
    {
      title: '값은 꼭 set으로 바꿉니다',
      text: ['`count = 5`라고 쓰면 안 됩니다. `setCount(5)`라고 해야 리액트가 알아채고 화면을 다시 그립니다.', '쓰기 전에 맨 위에서 `import { useState } from \'react\'`로 불러옵니다.'],
    },
  ],
  cards: [
    { id: 'use_state', ask: '처음 값이 0인 count를 만들려면?', formula: 'const [⟦count⟧, ⟦setCount⟧] = ⟦useState⟧(0)', tip: '[값, set값] = useState(처음 값)' },
    { id: 'set_state', ask: 'count를 1 늘리려면?', formula: '⟦setCount⟧(count + 1)', tip: '바꿀 때는 항상 set으로.' },
  ],
  quiz: {
    pick: { ask: 'count를 10으로 바꾸는 올바른 코드는?', options: ['count = 10', 'setCount(10)', 'useState(10)'], answer: 1, why: 'set으로 바꿔야 화면도 함께 바뀝니다.' },
    word: { ask: '바뀌는 값을 만드세요.', code: 'const [score, ⟦setScore⟧] = ⟦useState⟧(⟦0⟧)', extra: ['score'] },
    line: { ask: '처음 값이 1인 page를 만드는 한 줄을 써 보세요. 바꾸는 함수는 setPage입니다.', answer: 'const [page, setPage] = useState(1)', hint: 'const [page, _______] = ________(1)' },
  },
  live: [
    {
      mission: '한 번 누를 때 `1`이 아니라 `10`씩 늘어나게 바꿔 보세요.',
      code: `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>더하기</button>
    </>
  )
}
`,
      solution: `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 10)}>더하기</button>
    </>
  )
}
`,
      check: async ({ root, click }) => {
        const before = Number(root.querySelector('h1')?.textContent)
        await click('더하기')
        return Number(root.querySelector('h1')?.textContent) - before === 10 || 'count + 1을 count + 10으로 바꿔 보세요.'
      },
    },
    {
      mission: '"빼기" 버튼이 움직이지 않습니다. 누르면 `count`가 1 줄어들게 해 보세요.',
      code: `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(5)

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>더하기</button>
      <button>빼기</button>
    </>
  )
}
`,
      solution: `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(5)

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>더하기</button>
      <button onClick={() => setCount(count - 1)}>빼기</button>
    </>
  )
}
`,
      check: async ({ root, click }) => {
        const before = Number(root.querySelector('h1')?.textContent)
        await click('빼기')
        return before - Number(root.querySelector('h1')?.textContent) === 1 || '빼기 버튼에 onClick={() => setCount(count - 1)}을 붙여 보세요.'
      },
    },
  ],
}
