const memo = (init, effect) => `import { useEffect, useState } from 'react'

function Memo() {
  const [text, setText] = useState(${init})
${effect}
  return <input value={text} onChange={(e) => setText(e.target.value)} />
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)}>메모 {isOpen ? '닫기' : '열기'}</button>
      {isOpen && <Memo />}
    </>
  )
}
`
const read = (key) => `() => localStorage.getItem('${key}') ?? ''`
const write = (key) => `
  useEffect(() => {
    localStorage.setItem('${key}', text)
  }, [text])
`

const list = (init, effect) => `import { useEffect, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const [items, setItems] = useState(${init})
${effect}
  function add(e) {
    e.preventDefault()
    if (text.trim() === '') return
    setItems([...items, { id: Date.now(), text }])
    setText('')
  }

  return (
    <>
      <form onSubmit={add}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button>추가</button>
      </form>
      <ul>
        {items.map((item) => <li key={item.id}>{item.text}</li>)}
      </ul>
      <button onClick={() => setItems([])}>모두 지우기</button>
    </>
  )
}
`
const readList = "() => JSON.parse(localStorage.getItem('items') ?? '[]')"
const writeList = `
  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items))
  }, [items])
`

export default {
  day: 46,
  title: '브라우저에 저장하기',
  goal: '껐다 켜도 쓴 내용이 남게 합니다.',
  docs: { title: 'useState (초기 state 다시 생성하지 않기)', url: 'https://ko.react.dev/reference/react/useState' },
  concepts: [
    {
      title: 'localStorage는 브라우저의 서랍입니다',
      text: ['`setItem(이름, 글자)`으로 넣고 `getItem(이름)`으로 꺼냅니다. 글자가 바뀔 때마다 넣고, 화면이 처음 뜰 때 꺼냅니다.', '`??`는 "비어 있으면 이것을 써"입니다. 처음에는 서랍이 비어 있으니 빈 글자를 씁니다. 아래에서 글자를 쓰고 닫았다가 열어 보세요. 새로고침해도 남습니다.'],
      demo: memo(read('demo_memo'), write('demo_memo')).trimEnd(),
    },
    {
      title: 'useState에 함수를 넣으면 처음 한 번만 실행합니다',
      text: ['`useState(() => 꺼내기)`처럼 쓰면 처음 뜰 때만 서랍을 엽니다. `() =>`가 없으면 그릴 때마다 서랍을 엽니다.'],
    },
    {
      title: '목록은 글자로 바꿔 넣습니다',
      text: ['서랍에는 글자만 들어갑니다. 넣을 때 `JSON.stringify`, 꺼낼 때 `JSON.parse`를 씁니다. 비밀번호 같은 것은 넣지 마세요. 이 브라우저를 쓰는 사람은 누구나 볼 수 있습니다.'],
    },
  ],
  cards: [
    { id: 'storage_set', ask: 'text가 바뀔 때마다 브라우저에 저장하려면?', formula: "useEffect(() => {\n  ⟦localStorage.setItem⟧('memo', text)\n}, ⟦[text]⟧)", tip: '바뀔 때마다 서랍에 넣기.' },
    { id: 'storage_init', ask: '처음 값을 브라우저에서 꺼내 오려면?', formula: "useState(⟦() =>⟧ localStorage⟦.getItem⟧('memo') ?? '')", tip: '함수로 넣으면 처음 한 번만.' },
    { id: 'json_parse', ask: '저장해 둔 글자를 목록으로 되돌리려면?', formula: "⟦JSON.parse⟧(localStorage.getItem('items') ⟦?? '[]'⟧)", tip: '넣을 땐 stringify, 꺼낼 땐 parse.' },
  ],
  quiz: {
    pick: { ask: "null ?? '기본'의 결과는?", options: ['null', "'기본'", 'true'], answer: 1, why: '앞이 비어 있으면(null, undefined) 뒤의 것을 씁니다.' },
    word: { ask: '목록을 저장하세요.', code: "useEffect(() => {\n  localStorage.⟦setItem⟧('todos', JSON.⟦stringify⟧(todos))\n}, [⟦todos⟧])", extra: ['getItem', 'parse'] },
    line: { ask: "'name'이라는 이름으로 저장한 것을 꺼내는 코드를 써 보세요.", answer: "localStorage.getItem('name')", hint: "localStorage._______('____')" },
  },
  live: [
    {
      mission: '닫았다가 열면 쓴 글자가 사라집니다. 꺼내는 코드는 있습니다. `text`가 바뀔 때마다 `m1`이라는 이름으로 저장해 보세요.',
      hint: write('m1').trim().replace(/^ {2}/gm, ''),
      code: memo(read('m1'), '\n  // 여기에 저장하는 useEffect\n'),
      solution: memo(read('m1'), write('m1')),
      check: async ({ root, type, restart }) => {
        await type('우유 사기')
        await restart()
        return root.querySelector('input')?.value === '우유 사기' || "껐다 켜도 글자가 남아야 합니다. localStorage.setItem('m1', text)를 [text]와 함께 써 보세요."
      },
    },
    {
      mission: '이번에는 저장만 하고 꺼내지 않습니다. `useState(\'\')`를 고쳐 `m2`에 저장된 글자로 시작하게 해 보세요. 비어 있으면 빈 글자입니다.',
      hint: `useState(${read('m2')})`,
      code: memo("''", write('m2')),
      solution: memo(read('m2'), write('m2')),
      check: async ({ root, type, restart }) => {
        if (root.querySelector('input')?.value !== '') return "처음에는 빈 입력창이어야 합니다. 뒤에 ?? ''를 붙여 보세요."
        await type('우유 사기')
        await restart()
        return root.querySelector('input')?.value === '우유 사기' || "useState(() => localStorage.getItem('m2') ?? '')가 되게 해 보세요."
      },
    },
    {
      mission: '목록을 저장하고 꺼내 보세요. 이름은 `items`입니다. 넣을 때는 글자로 바꾸고, 꺼낼 때는 목록으로 되돌립니다.',
      hint: `useState(${readList})\n\n${writeList.trim().replace(/^ {2}/gm, '')}`,
      code: list('[]', '\n  // 여기에 저장하는 useEffect\n'),
      solution: list(readList, writeList),
      check: async ({ text, count, type, click, restart }) => {
        await type('우유')
        await click('추가')
        await type('빵')
        await click('추가')
        if (count('li') !== 2) return '추가하면 두 줄이 되어야 합니다.'
        await restart()
        if (count('li') !== 2 || !text().includes('우유')) return '껐다 켜도 두 줄이 남아야 합니다. 저장과 꺼내기를 모두 썼는지 확인해 보세요.'
        await click('모두 지우기')
        await restart()
        return count('li') === 0 || '모두 지운 것도 저장되어야 합니다.'
      },
    },
  ],
}
