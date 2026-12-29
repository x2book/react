export default {
  day: 17,
  title: '켜고 끄기',
  goal: '버튼 하나로 보였다 숨겼다 합니다.',
  concepts: [
    {
      title: '켜짐과 꺼짐은 true와 false로 기억합니다',
      text: ['8일차에 배운 `true`, `false`를 `useState`에 넣습니다. 처음에 꺼져 있으면 `useState(false)`입니다.'],
    },
    {
      title: '!를 붙이면 반대로 바뀝니다',
      text: ['`setIsOn(!isOn)`은 "지금의 반대로 바꿔"입니다. 켜져 있으면 끄고, 꺼져 있으면 켭니다.'],
      demo: `import { useState } from 'react'

export default function App() {
  const [isOn, setIsOn] = useState(false)

  return (
    <>
      <h2>{isOn ? '불 켜짐' : '불 꺼짐'}</h2>
      <button onClick={() => setIsOn(!isOn)}>스위치</button>
    </>
  )
}`,
    },
  ],
  cards: [
    { id: 'state_bool', ask: '처음에 꺼져 있는 isOn을 만들려면?', formula: 'const [isOn, setIsOn] = useState(⟦false⟧)', tip: '꺼짐에서 시작은 false.' },
    { id: 'toggle', ask: '누를 때마다 켜고 끄려면?', formula: 'setIsOn(⟦!isOn⟧)', tip: '느낌표 = 지금의 반대.' },
  ],
  quiz: {
    pick: { ask: 'isOn이 true일 때 setIsOn(!isOn)을 하면?', options: ['true가 된다', 'false가 된다', '그대로다'], answer: 1, why: '!는 반대입니다. true의 반대는 false입니다.' },
    word: { ask: '누를 때마다 열고 닫으세요.', code: '<button onClick={() => ⟦setIsOpen⟧(⟦!⟧isOpen)}>메뉴</button>', extra: ['useState'] },
    line: { ask: 'isShow를 반대로 바꾸는 코드를 써 보세요. 바꾸는 함수는 setIsShow입니다.', answer: 'setIsShow(!isShow)', hint: 'setIsShow(_isShow)' },
  },
  live: [
    {
      mission: '처음부터 답이 보이게 `false`를 `true`로 바꿔 보세요. 버튼도 눌러 보세요.',
      code: `import { useState } from 'react'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)}>답 보기</button>
      {isOpen && <p>답은 리액트입니다</p>}
    </>
  )
}
`,
      solution: `import { useState } from 'react'

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)}>답 보기</button>
      {isOpen && <p>답은 리액트입니다</p>}
    </>
  )
}
`,
      check: ({ text }) => text().includes('답은') || 'useState 괄호 안을 true로 바꿔 보세요.',
    },
    {
      mission: '한 번 켜면 꺼지지 않습니다. `true` 대신 `!isLike`를 넣어 켜고 끌 수 있게 해 보세요.',
      code: `import { useState } from 'react'

export default function App() {
  const [isLike, setIsLike] = useState(false)

  return (
    <button onClick={() => setIsLike(true)}>
      {isLike ? '좋아요 취소' : '좋아요'}
    </button>
  )
}
`,
      solution: `import { useState } from 'react'

export default function App() {
  const [isLike, setIsLike] = useState(false)

  return (
    <button onClick={() => setIsLike(!isLike)}>
      {isLike ? '좋아요 취소' : '좋아요'}
    </button>
  )
}
`,
      check: async ({ text, click }) => {
        await click('좋아요')
        if (!text().includes('취소')) return '한 번 눌렀을 때 "좋아요 취소"가 나와야 합니다.'
        await click('좋아요')
        return !text().includes('취소') || 'setIsLike(true)를 setIsLike(!isLike)로 바꿔 보세요.'
      },
    },
  ],
}
