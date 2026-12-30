const app = ({ make, attach, after }) => `import { useRef, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const [items, setItems] = useState([])
  ${make}

  function add() {
    setItems([...items, { id: Date.now(), text }])
    setText('')
    ${after}
  }

  return (
    <>
      <input ${attach}value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={add}>추가</button>
      <ul>
        {items.map((item) => <li key={item.id}>{item.text}</li>)}
      </ul>
    </>
  )
}
`
const done = { make: 'const inputRef = useRef(null)', attach: 'ref={inputRef} ', after: 'inputRef.current.focus()' }

const login = (body) => `import { useRef, useState } from 'react'

export default function App() {
  const [form, setForm] = useState({ name: '', phone: '' })
  const nameRef = useRef(null)
  const phoneRef = useRef(null)

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function save() {
${body.map((line) => `    ${line}`).join('\n')}
    alert('저장했습니다')
  }

  return (
    <>
      <p>이름 <input ref={nameRef} name="name" value={form.name} onChange={change} /></p>
      <p>전화 <input ref={phoneRef} name="phone" value={form.phone} onChange={change} /></p>
      <button onClick={save}>저장</button>
    </>
  )
}
`
const guards = ["if (form.name === '') return nameRef.current.focus()", "if (form.phone === '') return phoneRef.current.focus()"]

export default {
  day: 48,
  title: '화면 요소 잡기 (useRef)',
  goal: '버튼을 누르면 커서가 입력창으로 가게 합니다.',
  docs: { title: 'Ref로 DOM 조작하기', url: 'https://ko.react.dev/learn/manipulating-the-dom-with-refs' },
  concepts: [
    {
      title: 'ref는 화면 요소에 거는 손잡이입니다',
      text: ['커서 옮기기, 스크롤, 영상 재생은 값을 바꿔서 할 수 없습니다. 요소를 직접 잡아야 합니다.', '손잡이를 만들고(`useRef(null)`), 요소에 걸고(`ref={inputRef}`), 잡아서 씁니다(`inputRef.current`). 추가한 뒤 커서가 다시 입력창으로 돌아갑니다.'],
      demo: app(done).trimEnd(),
    },
    {
      title: 'current 안에 진짜 요소가 들어 있습니다',
      text: ['화면이 뜨기 전에는 `null`이라 비어 있습니다. 그래서 버튼을 눌렀을 때나 `useEffect` 안에서만 씁니다.', '글자나 색을 바꾸는 일에는 ref를 쓰지 마세요. 그것은 state의 일입니다.'],
    },
  ],
  cards: [
    { id: 'use_ref', ask: '입력창에 걸 손잡이를 만들어 걸려면?', formula: 'const inputRef = ⟦useRef(null)⟧\n<input ⟦ref={inputRef}⟧ />', tip: '만들고, 걸기.' },
    { id: 'ref_focus', ask: '걸어 둔 입력창에 커서를 놓으려면?', formula: 'inputRef⟦.current.focus()⟧', tip: '진짜 요소는 current 안에.' },
  ],
  quiz: {
    pick: { ask: 'ref로 해야 하는 일은?', options: ['글자 바꾸기', '입력창에 커서 놓기', '목록 거르기'], answer: 1, why: '글자와 목록은 state로 바꿉니다. 커서는 요소를 직접 잡아야 합니다.' },
    word: { ask: '손잡이를 걸고 커서를 놓으세요.', code: 'const boxRef = ⟦useRef⟧(null)\n\n<input ⟦ref⟧={boxRef} />\n\nboxRef.⟦current⟧.⟦focus⟧()', extra: ['value', 'useState'] },
    line: { ask: 'searchRef가 걸린 입력창에 커서를 놓는 한 줄을 써 보세요.', answer: 'searchRef.current.focus()', hint: 'searchRef._______._____()' },
  },
  live: [
    {
      mission: '손잡이는 만들었는데 입력창에 걸지 않아 오류가 납니다. `<input`에 `ref`를 붙여 보세요.',
      hint: '<input ref={inputRef}',
      code: app({ ...done, attach: '' }),
      solution: app(done),
      check: async ({ root, focused, type, click }) => {
        await type('우유')
        await click('추가')
        return focused() === root.querySelector('input') || '"추가"를 누르면 커서가 입력창으로 가야 합니다. <input ref={inputRef} ...>가 되게 해 보세요.'
      },
    },
    {
      mission: '손잡이를 처음부터 만들어 보세요. 만들고, 걸고, `add` 마지막에서 커서를 놓습니다. 이름은 자유입니다.',
      hint: `${done.make}\n<input ref={inputRef}\n${done.after}`,
      code: app({ make: '// 1. 손잡이 만들기', attach: '', after: '// 3. 커서 놓기' }),
      solution: app(done),
      check: async ({ root, code, focused, type, click }) => {
        if (!/=\s*useRef\(/.test(code)) return '먼저 const inputRef = useRef(null)로 손잡이를 만들어 보세요.'
        await type('우유')
        await click('추가')
        return focused() === root.querySelector('input') || '<input>에 ref를 걸고, add 마지막에서 .current.focus()를 불러 보세요.'
      },
    },
    {
      mission: '빈칸이 있으면 저장하지 말고 그 칸에 커서를 놓아 보세요. 이름을 먼저 확인하고, 그다음 전화를 확인합니다.',
      hint: guards.join('\n'),
      code: login(['// 여기에 빈칸 확인']),
      solution: login(guards),
      check: async ({ root, alerts, focused, type, click }) => {
        const [name, phone] = root.querySelectorAll('input')
        await click('저장')
        if (alerts.length > 0) return '빈칸이 있으면 저장하면 안 됩니다. return으로 멈춰 보세요.'
        if (focused() !== name) return '이름이 비었으면 이름 칸에 커서가 가야 합니다.'
        await type('민지', 0)
        await click('저장')
        if (focused() !== phone || alerts.length > 0) return '이름만 썼으면 전화 칸에 커서가 가야 합니다.'
        await type('010', 1)
        await click('저장')
        return alerts.length === 1 || '둘 다 쓰면 저장되어야 합니다.'
      },
    },
  ],
}
