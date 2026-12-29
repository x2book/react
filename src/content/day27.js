export default {
  day: 27,
  title: '내 훅 만들기',
  goal: '자주 쓰는 기능을 묶어 이름을 붙입니다.',
  concepts: [
    {
      title: '훅은 use로 시작하는 함수입니다',
      text: ['`useState`, `useEffect`가 모두 훅입니다. 자주 쓰는 코드를 묶어 `useCount`처럼 내 훅을 만들 수 있습니다.'],
      demo: `import { useState } from 'react'

function useCount() {
  const [count, setCount] = useState(0)

  function add() {
    setCount(count + 1)
  }

  return { count, add }
}

export default function App() {
  const { count, add } = useCount()

  return <button onClick={add}>좋아요 {count}</button>
}`,
    },
    {
      title: '컴포넌트는 화면을, 훅은 기능을 돌려줍니다',
      text: ['컴포넌트는 `<p>` 같은 화면을 return 합니다. 훅은 값과 함수를 `{ }`에 담아 return 하고, 쓰는 쪽에서 꺼내 씁니다.'],
    },
  ],
  cards: [
    { id: 'hook_return', ask: '훅에서 count와 add를 돌려주려면?', formula: 'function ⟦useCount⟧() {\n  ...\n  return ⟦{ count, add }⟧\n}', tip: '이름은 use로 시작, 결과는 { }에 담기.' },
    { id: 'hook_use', ask: '만든 useCount에서 count와 add를 꺼내려면?', formula: 'const ⟦{ count, add }⟧ = useCount()', tip: '담은 모양 그대로 꺼내기.' },
  ],
  quiz: {
    pick: { ask: '훅 이름으로 알맞은 것은?', options: ['getTimer', 'useTimer', 'Timer'], answer: 1, why: '훅 이름은 use로 시작합니다.' },
    word: { ask: '켜고 끄는 훅을 완성하세요.', code: 'function ⟦useToggle⟧() {\n  const [isOn, setIsOn] = useState(false)\n  const toggle = () => setIsOn(!isOn)\n  ⟦return⟧ { isOn, ⟦toggle⟧ }\n}', extra: ['Toggle'] },
    line: { ask: 'useToggle에서 isOn과 toggle을 꺼내는 한 줄을 써 보세요.', answer: 'const { isOn, toggle } = useToggle()', hint: 'const { ____, ______ } = useToggle()' },
  },
  live: [
    {
      mission: '`useCount`를 만들었지만 아직 쓰지 않았습니다. `const count = 0` 줄을 지우고 `const { count, add } = useCount()`를 써 보세요.',
      code: `import { useState } from 'react'

function useCount() {
  const [count, setCount] = useState(0)

  function add() {
    setCount(count + 1)
  }

  return { count, add }
}

export default function App() {
  const count = 0

  return <button onClick={add}>좋아요 {count}</button>
}
`,
      solution: `import { useState } from 'react'

function useCount() {
  const [count, setCount] = useState(0)

  function add() {
    setCount(count + 1)
  }

  return { count, add }
}

export default function App() {
  const { count, add } = useCount()

  return <button onClick={add}>좋아요 {count}</button>
}
`,
      check: async ({ text, click }) => {
        await click('좋아요')
        return text().includes('1') || 'App 안에서 const { count, add } = useCount()로 꺼내 보세요.'
      },
    },
    {
      mission: '훅이 아무것도 돌려주지 않습니다. `useToggle`의 마지막에 `return { isOn, toggle }`을 써 보세요.',
      code: `import { useState } from 'react'

function useToggle() {
  const [isOn, setIsOn] = useState(false)

  function toggle() {
    setIsOn(!isOn)
  }

}

export default function App() {
  const { isOn, toggle } = useToggle()

  return <button onClick={toggle}>{isOn ? '켜짐' : '꺼짐'}</button>
}
`,
      solution: `import { useState } from 'react'

function useToggle() {
  const [isOn, setIsOn] = useState(false)

  function toggle() {
    setIsOn(!isOn)
  }

  return { isOn, toggle }
}

export default function App() {
  const { isOn, toggle } = useToggle()

  return <button onClick={toggle}>{isOn ? '켜짐' : '꺼짐'}</button>
}
`,
      check: async ({ text, click }) => {
        await click('꺼짐')
        return text().includes('켜짐') || 'useToggle의 마지막 } 바로 위에 return { isOn, toggle }을 써 보세요.'
      },
    },
  ],
}
