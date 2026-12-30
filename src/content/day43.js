const app = ({ body, button = "<button disabled={isSaving}>{isSaving ? '저장 중' : '추가'}</button>" }) => `import { useEffect, useState } from 'react'

export default function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    fetch('/api/todos')
      .then((res) => res.json())
      .then((data) => setTodos(data))
  }, [])

  async function save(e) {
    e.preventDefault()
${body.map((line) => `    ${line}`).join('\n')}
  }

  return (
    <>
      <form onSubmit={save}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        ${button}
      </form>
      <ul>
        {todos.map((todo) => <li key={todo.id}>{todo.text}</li>)}
      </ul>
    </>
  )
}
`
const send = ["const res = await fetch('/api/todos', {", "  method: 'POST',", "  headers: { 'Content-Type': 'application/json' },", '  body: JSON.stringify({ text }),', '})']
const after = ['const saved = await res.json()', 'setTodos([...todos, saved])', "setText('')"]
const full = ['setIsSaving(true)', ...send, ...after, 'setIsSaving(false)']

export default {
  day: 43,
  title: '데이터 보내기 (POST)',
  goal: '쓴 내용을 서버에 저장하고, 저장된 것을 화면에 더합니다.',
  docs: { title: 'MDN: Fetch API 사용하기', url: 'https://developer.mozilla.org/ko/docs/Web/API/Fetch_API/Using_Fetch' },
  concepts: [
    {
      title: '가져오기는 GET, 보내기는 POST입니다',
      text: ['`fetch`의 두 번째 칸에 보내는 방법을 씁니다. `method`는 무엇을 할지, `headers`는 어떤 모양인지, `body`는 보낼 내용입니다.', '연습용 서버는 앱을 다시 켜면 처음 데이터로 돌아갑니다.'],
      demo: app({ body: full }).trimEnd(),
    },
    {
      title: '인터넷으로는 글자만 보낼 수 있습니다',
      text: ['`{ text }`는 글자가 아니라 묶음입니다. `JSON.stringify`가 글자로 바꿔 줍니다. 받을 때 `res.json()`으로 푸는 것과 반대입니다.', '저장하는 동안 버튼을 막으면 두 번 눌러 두 번 저장되는 일을 막을 수 있습니다.'],
    },
  ],
  cards: [
    { id: 'post', ask: 'fetch로 데이터를 보내려면?', formula: "fetch('/api/todos', {\n  ⟦method: 'POST'⟧,\n  headers: { 'Content-Type': 'application/json' },\n  ⟦body⟧: JSON.stringify({ text }),\n})", tip: '방법, 모양, 내용 세 가지.' },
    { id: 'stringify', ask: '묶음을 보낼 수 있는 글자로 바꾸려면?', formula: '⟦JSON.stringify⟧({ text })', tip: '보낼 때 stringify, 받을 때 json().' },
  ],
  quiz: {
    pick: { ask: 'JSON.stringify({ a: 1 })의 결과는?', options: ["묶음 { a: 1 }", "글자 '{\"a\":1}'", '숫자 1'], answer: 1, why: '묶음을 글자로 바꿉니다.' },
    word: { ask: '새 메모를 보내세요.', code: "await fetch('/api/memos', {\n  ⟦method⟧: '⟦POST⟧',\n  headers: { 'Content-Type': 'application/json' },\n  ⟦body⟧: JSON.stringify({ memo }),\n})", extra: ['GET'] },
    line: { ask: 'name 하나를 담은 묶음을 글자로 바꾸는 코드를 써 보세요. { name }처럼 줄여 씁니다.', answer: 'JSON.stringify({ name })', hint: 'JSON._________({ name })' },
  },
  live: [
    {
      mission: '서버가 "JSON이 아닙니다"라고 답해 빈 줄이 생깁니다. `body`의 묶음을 글자로 바꿔 보세요.',
      hint: 'body: JSON.stringify({ text }),',
      code: app({ body: full.map((line) => line.replace('JSON.stringify({ text })', '{ text }')) }),
      solution: app({ body: full }),
      check: async ({ count, text, type, click, wait }) => {
        await wait(60)
        await type('장보기')
        await click('추가')
        await wait(80)
        return (count('li') === 2 && text().includes('장보기')) || 'body: JSON.stringify({ text })가 되게 바꿔 보세요.'
      },
    },
    {
      mission: '저장은 되는데 화면에 나오지 않습니다. 서버의 답을 풀어 `saved`에 담고, 목록 뒤에 더한 뒤 입력창을 비워 보세요.',
      hint: after.join('\n'),
      code: app({ body: ['setIsSaving(true)', ...send, '// 여기에 답을 풀어 화면에 더하는 코드', 'setIsSaving(false)'] }),
      solution: app({ body: full }),
      check: async ({ root, count, text, type, click, wait }) => {
        await wait(60)
        await type('장보기')
        await click('추가')
        await wait(80)
        if (count('li') !== 2 || !text().includes('장보기')) return 'const saved = await res.json()으로 풀고 setTodos([...todos, saved])를 써 보세요.'
        return root.querySelector('input').value === '' || "저장한 뒤 setText('')로 입력창을 비워 보세요."
      },
    },
    {
      mission: '`fetch`로 보내는 부분을 직접 써 보세요. 저장하는 동안에는 버튼이 막혀야 하니 `setIsSaving`도 앞뒤에 넣습니다.',
      hint: ['setIsSaving(true)', ...send, 'setIsSaving(false)'].join('\n'),
      code: app({ body: ['// 여기에 보내는 코드. 결과는 res에 담기', ...after] }),
      solution: app({ body: full }),
      check: async ({ root, count, text, type, click, wait }) => {
        await wait(60)
        await type('장보기')
        await click('추가')
        if (!root.querySelector('button').disabled) return '저장하는 동안 버튼이 막혀야 합니다. 맨 앞에 setIsSaving(true)를 써 보세요.'
        await wait(80)
        if (count('li') !== 2 || !text().includes('장보기')) return '저장이 끝나면 "장보기"가 나와야 합니다. method, headers, body를 확인해 보세요.'
        return !root.querySelector('button').disabled || '끝나면 setIsSaving(false)로 버튼을 다시 열어 보세요.'
      },
    },
  ],
}
