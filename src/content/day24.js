export default {
  day: 24,
  title: '처음 한 번 실행하기 (useEffect)',
  goal: '화면이 처음 뜰 때 할 일을 정합니다.',
  concepts: [
    {
      title: 'useEffect는 "화면이 뜬 다음에"입니다',
      text: ['누르지 않아도 저절로 실행됩니다. 아래 화면도 뜨자마자 알림이 나왔습니다.'],
      demo: `import { useEffect } from 'react'

export default function App() {
  useEffect(() => {
    alert('어서 오세요')
  }, [])

  return <h2>우리 가게</h2>
}`,
    },
    {
      title: '끝의 []는 "처음 한 번만"입니다',
      text: ['빼먹으면 화면이 바뀔 때마다 다시 실행됩니다. 지금은 항상 `[]`를 붙인다고 외우세요.'],
    },
  ],
  cards: [
    { id: 'use_effect', ask: '화면이 뜬 다음 실행하려면?', formula: '⟦useEffect⟧(() => {\n  할 일\n}, [])', tip: 'effect = 화면이 뜬 다음에 할 일.' },
    { id: 'effect_once', ask: '처음 한 번만 실행하려면 끝에 무엇을 쓸까?', formula: 'useEffect(() => { ... }, ⟦[]⟧)', tip: '빈 대괄호 = 처음 한 번만.' },
  ],
  quiz: {
    pick: { ask: 'useEffect 끝의 []는 무슨 뜻인가요?', options: ['계속 반복한다', '처음 한 번만 한다', '실행하지 않는다'], answer: 1, why: '화면이 처음 뜬 뒤 한 번만 실행됩니다.' },
    word: { ask: '화면이 뜨면 한 번 인사하세요.', code: "⟦useEffect⟧(() => {\n  alert('안녕')\n}, ⟦[]⟧)", extra: ['useState', '{}'] },
    line: { ask: 'react에서 useEffect를 불러오는 한 줄을 써 보세요.', answer: "import { useEffect } from 'react'", hint: "import { _________ } from 'react'" },
  },
  live: [
    {
      mission: '화면이 뜰 때 나오는 말을 바꿔 보세요. "어서 오세요"를 다른 글자로 쓰면 됩니다.',
      code: `import { useEffect } from 'react'

export default function App() {
  useEffect(() => {
    alert('어서 오세요')
  }, [])

  return <h2>우리 가게</h2>
}
`,
      solution: `import { useEffect } from 'react'

export default function App() {
  useEffect(() => {
    alert('오늘은 떡볶이가 할인이에요')
  }, [])

  return <h2>우리 가게</h2>
}
`,
      check: ({ alerts }) => (Boolean(alerts[0]) && alerts[0] !== '어서 오세요') || 'alert 괄호 안의 글자를 바꿔 보세요.',
    },
    {
      mission: '버튼을 누를 때마다 인사가 또 나옵니다. `}` 뒤에 `, []`를 넣어 처음 한 번만 나오게 해 보세요.',
      code: `import { useEffect, useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    alert('인사는 한 번만 (지금 ' + count + ')')
  })

  return <button onClick={() => setCount(count + 1)}>{count}번 누름</button>
}
`,
      solution: `import { useEffect, useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    alert('인사는 한 번만 (지금 ' + count + ')')
  }, [])

  return <button onClick={() => setCount(count + 1)}>{count}번 누름</button>
}
`,
      check: async ({ alerts, click, wait }) => {
        await click('누름')
        await wait(20)
        return alerts.length === 1 || '마지막 })를 }, [])로 바꿔 보세요.'
      },
    },
  ],
}
