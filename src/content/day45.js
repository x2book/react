const app = (effect) => `import { useEffect, useState } from 'react'

export default function App() {
  const [id, setId] = useState(2)
  const [user, setUser] = useState(null)

  ${effect}

  return (
    <>
      <button onClick={() => setId(2)}>2번 사용자</button>
      <button onClick={() => setId(3)}>3번 사용자</button>
      {user && <p>{user.name}은 {user.job}입니다</p>}
    </>
  )
}
`
const load = (deps, url = "'/api/users/' + id") => `useEffect(() => {
    fetch(${url})
      .then((res) => res.json())
      .then((data) => setUser(data))
  }, ${deps})`

const notice = (deps) => `import { useEffect, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count > 0) alert(count + '개 담았습니다')
  }${deps})

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => setCount(count + 1)}>담기</button>
      <p>{count}개</p>
    </>
  )
}
`

export default {
  day: 45,
  title: '값이 바뀔 때마다 실행하기',
  goal: 'useEffect의 대괄호 안에 무엇을 넣는지 익힙니다.',
  docs: { title: 'useEffect', url: 'https://ko.react.dev/reference/react/useEffect' },
  concepts: [
    {
      title: '[id]는 "id가 바뀔 때마다"입니다',
      text: ['`[]`는 처음 한 번이었습니다. 대괄호에 값을 넣으면 처음 한 번, 그리고 그 값이 바뀔 때마다 다시 실행됩니다.', "`'/api/users/' + id`는 글자와 숫자를 이어 붙인 주소입니다. id가 2면 `/api/users/2`가 됩니다."],
      demo: app(load('[id]')).trimEnd(),
    },
    {
      title: '안에서 쓰는 값은 대괄호에 넣습니다',
      text: ['`useEffect` 안에서 `id`를 쓰면 `[id]`, `id`와 `page`를 쓰면 `[id, page]`입니다. 빼먹으면 값이 바뀌어도 옛날 것으로 멈춰 있습니다.', '`setUser` 같은 set 함수는 바뀌지 않으므로 넣지 않아도 됩니다.'],
    },
  ],
  cards: [
    { id: 'effect_deps', ask: 'id가 바뀔 때마다 다시 실행하려면?', formula: 'useEffect(() => {\n  id로 할 일\n}, ⟦[id]⟧)', tip: '안에서 쓴 값을 대괄호에.' },
  ],
  quiz: {
    pick: { ask: 'useEffect(() => { ... }, [page])가 다시 실행되는 때는?', options: ['화면을 그릴 때마다', 'page가 바뀔 때마다', '다시 실행되지 않는다'], answer: 1, why: '대괄호 안의 값이 바뀔 때만 다시 실행됩니다.' },
    word: { ask: '사용자가 바뀌면 다시 불러오세요.', code: "⟦useEffect⟧(() => {\n  fetch('/api/users/' ⟦+⟧ userId)\n    .then((res) => res.json())\n    .then((data) => setUser(data))\n}, ⟦[userId]⟧)", extra: ['[]', 'useState'] },
    line: { ask: "주소 '/api/posts/' 뒤에 postId를 이어 붙여 가져오는 fetch를 써 보세요.", answer: "fetch('/api/posts/' + postId)", hint: "fetch('/api/posts/' _ ______)" },
  },
  live: [
    {
      mission: '"3번 사용자"를 눌러도 그대로입니다. `id`가 바뀔 때마다 다시 불러오게 대괄호를 고쳐 보세요.',
      hint: '}, [id])',
      code: app(load('[]')),
      solution: app(load('[id]')),
      check: async ({ text, click, wait }) => {
        await wait(60)
        await click('3번')
        await wait(60)
        return text().includes('서연') || '3번을 누르면 서연이 나와야 합니다. 끝의 []에 id를 넣어 보세요.'
      },
    },
    {
      mission: '입력창에 글자만 써도 알림이 나옵니다. `count`가 바뀔 때만 나오게 해 보세요. 한 번 담은 뒤 글자를 써서 확인합니다.',
      hint: '}, [count])',
      code: notice(''),
      solution: notice(', [count]'),
      check: async ({ alerts, type, click, wait }) => {
        await click('담기')
        await type('안녕')
        await type('안녕하세요')
        await wait(20)
        if (alerts.length > 1) return '글자를 쓸 때도 알림이 나옵니다. useEffect 끝에 , [count]를 넣어 보세요.'
        await click('담기')
        await wait(20)
        return alerts.length === 2 || '담을 때마다 알림이 한 번씩 나와야 합니다.'
      },
    },
    {
      mission: '`useEffect`를 통째로 써 보세요. `id`번 사용자를 가져와 `setUser`로 넣고, `id`가 바뀌면 다시 가져옵니다.',
      hint: load('[id]').replace(/^ {2}/gm, ''),
      code: app('// 여기에 useEffect'),
      solution: app(load('[id]')),
      check: async ({ text, requests, click, wait }) => {
        await wait(80)
        if (!text().includes('준호')) return '처음에는 준호가 나와야 합니다. fetch 주소와 .then을 확인해 보세요.'
        await click('3번')
        await wait(80)
        if (!text().includes('서연')) return '3번을 누르면 서연이 나와야 합니다. 대괄호에 id를 넣어 보세요.'
        return requests.length === 2 || '필요 없이 여러 번 불러오고 있습니다. 끝에 [id]가 있는지 확인해 보세요.'
      },
    },
  ],
}
