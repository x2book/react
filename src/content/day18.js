export default {
  day: 18,
  title: '입력창',
  goal: '사용자가 쓴 글자를 받아 화면에 보여 줍니다.',
  concepts: [
    {
      title: '입력창과 값을 두 줄로 연결합니다',
      text: ['`value`는 "이 값을 보여 줘", `onChange`는 "글자가 바뀌면"입니다. 아래 입력창에 써 보세요.'],
      demo: `import { useState } from 'react'

export default function App() {
  const [text, setText] = useState('')

  return (
    <>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>쓴 글자: {text}</p>
    </>
  )
}`,
    },
    {
      title: 'e.target.value는 "지금 입력창에 쓰인 글자"입니다',
      text: ['뜻을 하나씩 외우지 말고 통째로 외우세요. 입력창에는 거의 항상 이 모양을 씁니다.'],
    },
  ],
  cards: [
    { id: 'input_value', ask: '입력창에 text 값을 보여 주려면?', formula: '<input ⟦value={text}⟧ />', tip: 'value = 보여 줄 값.' },
    { id: 'input_change', ask: '글자를 쓸 때마다 text에 담으려면?', formula: 'onChange={(e) => setText(⟦e.target.value⟧)}', tip: 'e.target.value 통째로 외우기.' },
  ],
  quiz: {
    pick: { ask: '입력창에 쓰인 글자를 뜻하는 것은?', options: ['e.target.value', 'e.value.text', 'input.text'], answer: 0, why: '항상 e.target.value입니다.' },
    word: { ask: '입력창을 name과 연결하세요.', code: '<input\n  ⟦value⟧={name}\n  ⟦onChange⟧={(e) => setName(⟦e.target.value⟧)}\n/>', extra: ['onClick'] },
    line: { ask: '글자가 바뀌면 setText로 담는 부분만 써 보세요. onChange부터 쓰세요.', answer: 'onChange={(e) => setText(e.target.value)}', hint: 'onChange={(e) => setText(_.______._____)}', open: true },
  },
  live: [
    {
      mission: '"이름"을 `{name}`으로 바꿔, 쓰는 대로 인사말이 바뀌게 해 보세요.',
      code: `import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')

  return (
    <>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <h2>이름님, 안녕하세요</h2>
    </>
  )
}
`,
      solution: `import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')

  return (
    <>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <h2>{name}님, 안녕하세요</h2>
    </>
  )
}
`,
      check: async ({ root, type }) => {
        await type('테스트')
        return root.querySelector('h2')?.textContent.includes('테스트') || '<h2> 안의 "이름"을 {name}으로 바꿔 보세요.'
      },
    },
    {
      mission: '글자를 써도 입력되지 않습니다. `<input>`에 `onChange={(e) => setText(e.target.value)}`를 붙여 보세요.',
      code: `import { useState } from 'react'

export default function App() {
  const [text, setText] = useState('')

  return (
    <>
      <input value={text} />
      <p>{text}</p>
    </>
  )
}
`,
      solution: `import { useState } from 'react'

export default function App() {
  const [text, setText] = useState('')

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>{text}</p>
    </>
  )
}
`,
      check: async ({ root, type }) => {
        await type('테스트')
        return root.querySelector('p')?.textContent.includes('테스트') || 'value={text} 뒤에 한 칸 띄우고 onChange를 붙여 보세요.'
      },
    },
  ],
}
