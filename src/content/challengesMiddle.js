// 중급 실전 문제입니다. tests의 run은 통과하면 true, 아니면 도움말이나 false를 돌려줍니다.
const lines = (root) => [...root.querySelectorAll('li')].map((li) => li.textContent)

export const middleChallenges = [
  {
    id: 'stock', day: 32, title: '재고 관리',
    ask: ['상품마다 `<li>`에 이름과 재고를 "키보드 2개" 모양으로 보여 주고, "입고"와 "출고" 버튼을 넣으세요.', '"입고"는 그 상품만 1 늘리고, "출고"는 1 줄입니다. 0개보다 작아지면 안 됩니다.', '재고가 0개면 그 줄에 "품절"을 보여 주세요.'],
    code: `import { useState } from 'react'

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: '키보드', count: 2 },
    { id: 2, name: '마우스', count: 1 },
  ])

  return (
    <ul>
    </ul>
  )
}
`,
    solution: `import { useState } from 'react'

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: '키보드', count: 2 },
    { id: 2, name: '마우스', count: 1 },
  ])

  function change(id, amount) {
    setItems((prev) => prev.map((item) => (
      item.id === id ? { ...item, count: Math.max(0, item.count + amount) } : item
    )))
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} {item.count}개 {item.count === 0 && '품절'}
          <button onClick={() => change(item.id, 1)}>입고</button>
          <button onClick={() => change(item.id, -1)}>출고</button>
        </li>
      ))}
    </ul>
  )
}`,
    tests: [
      { name: '두 상품의 재고가 나온다', run: ({ text, count }) => (count('li') === 2 && text().includes('키보드 2개') && text().includes('마우스 1개')) || `지금 화면: ${text()}` },
      { name: '입고하면 그 상품만 늘어난다', run: async ({ text, click }) => { await click('입고', 1); return (text().includes('키보드 2개') && text().includes('마우스 2개')) || `지금 화면: ${text()}` } },
      { name: '0개보다 작아지지 않는다', run: async ({ root, click }) => { await click('출고', 1); await click('출고', 1); return lines(root)[1]?.includes('마우스 0개') || `마우스 줄: ${lines(root)[1]}` } },
      { name: '0개인 줄에만 품절이 나온다', run: async ({ root, text, click }) => { if (text().includes('품절')) return '처음에는 품절이 없어야 합니다.'; await click('출고', 1); const [one, two] = lines(root); return (!one.includes('품절') && two.includes('품절')) || '마우스 줄에만 품절이 나와야 합니다.' } },
    ],
  },
  {
    id: 'signup', day: 35, title: '회원 가입',
    ask: ['입력창 두 개(이름, 이메일), 동의 체크박스, "가입" 버튼이 있는 폼을 만드세요.', '이름이 비면 "이름을 써 주세요", 이메일에 `@`가 없으면 "이메일을 확인해 주세요", 동의하지 않으면 "동의가 필요합니다"를 보여 주세요. 위에서부터 하나만 나오면 됩니다.', '모두 맞으면 폼 대신 "민지님, 가입을 마쳤습니다"를 보여 주세요.'],
    code: `import { useState } from 'react'

export default function App() {
  return (
    <form>
      <button>가입</button>
    </form>
  )
}
`,
    solution: `import { useState } from 'react'

export default function App() {
  const [form, setForm] = useState({ name: '', email: '' })
  const [isAgreed, setIsAgreed] = useState(false)
  const [error, setError] = useState('')
  const [isDone, setIsDone] = useState(false)

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function submit(e) {
    e.preventDefault()
    if (form.name.trim() === '') return setError('이름을 써 주세요')
    if (!form.email.includes('@')) return setError('이메일을 확인해 주세요')
    if (!isAgreed) return setError('동의가 필요합니다')
    setIsDone(true)
  }

  if (isDone) return <p>{form.name}님, 가입을 마쳤습니다</p>

  return (
    <form onSubmit={submit}>
      <p>이름 <input name="name" value={form.name} onChange={change} /></p>
      <p>이메일 <input name="email" value={form.email} onChange={change} /></p>
      <label>
        <input type="checkbox" checked={isAgreed} onChange={(e) => setIsAgreed(e.target.checked)} />
        동의합니다
      </label>
      <button>가입</button>
      {error && <p>{error}</p>}
    </form>
  )
}`,
    tests: [
      { name: '새로고침되지 않는다', run: async ({ click, reloads }) => { await click('가입'); return reloads() === 0 || 'e.preventDefault()가 필요합니다.' } },
      { name: '이름이 비면 안내한다', run: async ({ text, click }) => { await click('가입'); return text().includes('이름을 써 주세요') || `지금 화면: ${text()}` } },
      { name: '이메일에 @가 없으면 안내한다', run: async ({ text, type, click }) => { await type('민지', 0); await type('minji', 1); await click('가입'); return text().includes('이메일을 확인해 주세요') || `지금 화면: ${text()}` } },
      { name: '동의하지 않으면 안내한다', run: async ({ text, type, click }) => { await type('민지', 0); await type('minji@a.com', 1); await click('가입'); return text().includes('동의가 필요합니다') || `지금 화면: ${text()}` } },
      { name: '모두 맞으면 폼이 사라지고 인사가 나온다', run: async ({ text, count, type, tick, click }) => { await type('민지', 0); await type('minji@a.com', 1); await tick(); await click('가입'); return (text().includes('민지님, 가입을 마쳤습니다') && count('form') === 0) || `지금 화면: ${text()}` } },
    ],
  },
  {
    id: 'address_book', day: 41, title: '주소록',
    ask: ['사람을 이름 가나다순으로 한 쪽에 3명씩 `<li>`로 보여 주세요. "이전", "다음" 버튼과 "1 / 3" 모양의 쪽 번호가 필요합니다.', '입력창에 글자를 쓰면 이름에 그 글자가 든 사람만 나옵니다. 검색하면 1쪽으로 돌아가야 합니다.', '첫 쪽에서는 "이전", 마지막 쪽에서는 "다음"을 누를 수 없게 하세요.'],
    code: `import { useState } from 'react'

const people = ['한지우', '김민지', '박준호', '이서연', '김도윤', '최하은', '정우진']

export default function App() {
  return (
    <>
      <input placeholder="이름 찾기" />
      <ul>
      </ul>
    </>
  )
}
`,
    solution: `import { useState } from 'react'

const people = ['한지우', '김민지', '박준호', '이서연', '김도윤', '최하은', '정우진']
const SIZE = 3

export default function App() {
  const [word, setWord] = useState('')
  const [page, setPage] = useState(1)

  const found = people
    .filter((name) => name.includes(word))
    .sort((a, b) => a.localeCompare(b))
  const lastPage = Math.max(1, Math.ceil(found.length / SIZE))
  const shown = found.slice((page - 1) * SIZE, page * SIZE)

  function search(e) {
    setWord(e.target.value)
    setPage(1)
  }

  return (
    <>
      <input placeholder="이름 찾기" value={word} onChange={search} />
      <ul>
        {shown.map((name) => <li key={name}>{name}</li>)}
      </ul>
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>이전</button>
      {page} / {lastPage}
      <button disabled={page === lastPage} onClick={() => setPage(page + 1)}>다음</button>
    </>
  )
}`,
    tests: [
      { name: '1쪽에 가나다순으로 세 명이 나온다', run: ({ root }) => lines(root).join() === '김도윤,김민지,박준호' || `지금 1쪽: ${lines(root).join(', ')}` },
      { name: '쪽 번호가 1 / 3이다', run: ({ text }) => text().includes('1 / 3') || '7명을 3명씩 나누면 3쪽입니다.' },
      { name: '다음을 누르면 2쪽이 나온다', run: async ({ root, click }) => { await click('다음'); return lines(root).join() === '이서연,정우진,최하은' || `지금 2쪽: ${lines(root).join(', ')}` } },
      { name: '첫 쪽과 마지막 쪽에서 버튼이 막힌다', run: async ({ root, click }) => { const button = (label) => [...root.querySelectorAll('button')].find((b) => b.textContent.includes(label)); if (!button('이전')?.disabled) return '1쪽에서는 "이전"이 막혀야 합니다.'; await click('다음'); await click('다음'); return button('다음').disabled || '3쪽에서는 "다음"이 막혀야 합니다.' } },
      { name: '2쪽에서 검색하면 1쪽으로 돌아간다', run: async ({ root, text, type, click }) => { await click('다음'); await type('김'); return (lines(root).join() === '김도윤,김민지' && text().includes('1 / 1')) || `지금 화면: ${text()}` } },
    ],
  },
  {
    id: 'server_todo', day: 43, title: '서버에 저장하는 할 일',
    ask: ["`'/api/todos'`에서 할 일을 가져와 `text`를 `<li>`로 보여 주세요. 기다리는 동안 \"불러오는 중\"이 나와야 합니다.", '글자를 쓰고 "추가"를 누르면 같은 주소에 POST로 `{ text }`를 보내고, 서버가 돌려준 것을 목록에 더하세요.', '보내는 동안에는 "추가"를 누를 수 없고, 끝나면 입력창이 비워져야 합니다.'],
    code: `import { useEffect, useState } from 'react'

export default function App() {
  return <p>여기에 할 일</p>
}
`,
    solution: `import { useEffect, useState } from 'react'

export default function App() {
  const [todos, setTodos] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [text, setText] = useState('')

  useEffect(() => {
    async function load() {
      const res = await fetch('/api/todos')
      setTodos(await res.json())
      setIsLoading(false)
    }
    load()
  }, [])

  async function add(e) {
    e.preventDefault()
    setIsSaving(true)
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })
    const saved = await res.json()
    setTodos((prev) => [...prev, saved])
    setText('')
    setIsSaving(false)
  }

  if (isLoading) return <p>불러오는 중</p>

  return (
    <>
      <form onSubmit={add}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button disabled={isSaving}>추가</button>
      </form>
      <ul>
        {todos.map((todo) => <li key={todo.id}>{todo.text}</li>)}
      </ul>
    </>
  )
}`,
    tests: [
      { name: '처음에는 "불러오는 중"', run: ({ text }) => text().includes('불러오는 중') || `지금 화면: ${text()}` },
      { name: '서버의 할 일이 나온다', run: async ({ text, count, wait }) => { await wait(100); return (count('li') === 1 && text().includes('리액트 공부') && !text().includes('불러오는 중')) || `지금 화면: ${text()}` } },
      { name: '추가하면 서버에 보내고 목록에 나온다', run: async ({ text, count, requests, type, click, wait }) => { await wait(100); await type('장보기'); await click('추가'); await wait(100); if (requests.length < 2) return '서버로 보내지 않았습니다. fetch에 method: \'POST\'를 써 보세요.'; return (count('li') === 2 && text().includes('장보기')) || `지금 화면: ${text()}` } },
      { name: '보내는 동안 막히고, 끝나면 비워진다', run: async ({ root, type, click, wait }) => { await wait(100); await type('장보기'); await click('추가'); if (!root.querySelector('button')?.disabled) return '보내는 동안 버튼이 막혀야 합니다.'; await wait(100); return (!root.querySelector('button').disabled && root.querySelector('input').value === '') || '끝나면 버튼이 열리고 입력창이 비워져야 합니다.' } },
    ],
  },
  {
    id: 'setting', day: 46, title: '기억하는 화면 설정',
    ask: ['`<select>`로 글자 크기를 고릅니다. 값은 `small`, `normal`, `big`이고 처음에는 `normal`입니다.', '체크박스로 어두운 화면을 켜고 끕니다.', '`<p>`에 "크기 normal, 밝게" 또는 "크기 big, 어둡게"처럼 지금 설정을 보여 주세요. 껐다 켜도 설정이 남아야 합니다.'],
    code: `import { useEffect, useState } from 'react'

export default function App() {
  return <p>크기 normal, 밝게</p>
}
`,
    solution: `import { useEffect, useState } from 'react'

const basic = { size: 'normal', isDark: false }

export default function App() {
  const [setting, setSetting] = useState(() => JSON.parse(localStorage.getItem('setting')) ?? basic)

  useEffect(() => {
    localStorage.setItem('setting', JSON.stringify(setting))
  }, [setting])

  return (
    <>
      <select value={setting.size} onChange={(e) => setSetting({ ...setting, size: e.target.value })}>
        <option value="small">작게</option>
        <option value="normal">보통</option>
        <option value="big">크게</option>
      </select>
      <label>
        <input type="checkbox" checked={setting.isDark} onChange={(e) => setSetting({ ...setting, isDark: e.target.checked })} />
        어두운 화면
      </label>
      <p>크기 {setting.size}, {setting.isDark ? '어둡게' : '밝게'}</p>
    </>
  )
}`,
    tests: [
      { name: '처음 설정이 맞다', run: ({ root }) => (root.querySelector('select')?.value === 'normal' && root.querySelector('p')?.textContent === '크기 normal, 밝게') || '선택 상자는 normal, <p>는 "크기 normal, 밝게"여야 합니다.' },
      { name: '크기를 바꿀 수 있다', run: async ({ text, pick }) => { await pick('big'); return text().includes('크기 big, 밝게') || `지금 화면: ${text()}` } },
      { name: '둘 다 바꿔도 서로 지워지지 않는다', run: async ({ text, pick, tick }) => { await pick('small'); await tick(); return text().includes('크기 small, 어둡게') || `지금 화면: ${text()}` } },
      { name: '껐다 켜도 남는다', run: async ({ text, pick, tick, restart }) => { await pick('big'); await tick(); await restart(); return text().includes('크기 big, 어둡게') || `다시 켠 화면: ${text()}` } },
    ],
  },
  {
    id: 'modal', day: 47, title: '확인 팝업',
    ask: ['할 일마다 "지우기" 버튼이 있습니다. 누르면 바로 지우지 말고 `className="card"`인 팝업에 "우유를 지울까요?"처럼 물어보세요.', '팝업의 "예"를 누르면 지우고 닫습니다. "아니오"를 누르거나 Esc 키를 누르면 그냥 닫힙니다.', '팝업이 닫혀 있을 때는 Esc 키를 듣고 있지 않아야 합니다.'],
    code: `import { useEffect, useState } from 'react'

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: '우유' },
    { id: 2, name: '사과' },
  ])

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} <button>지우기</button>
        </li>
      ))}
    </ul>
  )
}
`,
    solution: `import { useEffect, useState } from 'react'

function Confirm({ name, onYes, onNo }) {
  useEffect(() => {
    function press(e) {
      if (e.key === 'Escape') onNo()
    }
    document.addEventListener('keydown', press)
    return () => document.removeEventListener('keydown', press)
  }, [onNo])

  return (
    <div className="card">
      <p>{name}를 지울까요?</p>
      <button onClick={onYes}>예</button>
      <button onClick={onNo}>아니오</button>
    </div>
  )
}

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: '우유' },
    { id: 2, name: '사과' },
  ])
  const [target, setTarget] = useState(null)

  function remove() {
    setItems(items.filter((item) => item.id !== target.id))
    setTarget(null)
  }

  return (
    <>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} <button onClick={() => setTarget(item)}>지우기</button>
          </li>
        ))}
      </ul>
      {target && <Confirm name={target.name} onYes={remove} onNo={() => setTarget(null)} />}
    </>
  )
}`,
    tests: [
      { name: '누르면 바로 지우지 않고 물어본다', run: async ({ root, count, click }) => { await click('지우기', 1); return (count('li') === 2 && Boolean(root.querySelector('.card')?.textContent.includes('사과'))) || 'className="card"인 팝업에 사과가 나와야 합니다.' } },
      { name: '"예"를 누르면 그것만 지우고 닫는다', run: async ({ text, count, click }) => { await click('지우기', 1); await click('예'); return (count('li') === 1 && text().includes('우유') && count('.card') === 0) || `지금 화면: ${text()}` } },
      { name: '"아니오"를 누르면 그대로 닫는다', run: async ({ count, click }) => { await click('지우기', 0); await click('아니오'); return (count('li') === 2 && count('.card') === 0) || '지우지 않고 팝업만 닫혀야 합니다.' } },
      { name: 'Esc 키로 닫힌다', run: async ({ count, click, press }) => { await click('지우기', 0); if (count('.card') === 0) return '먼저 팝업이 열려야 합니다.'; await press('Escape'); return (count('li') === 2 && count('.card') === 0) || 'Esc를 누르면 닫혀야 합니다.' } },
      { name: 'Esc 듣기를 뒷정리한다', run: ({ code }) => (code.includes('addEventListener') && code.includes('removeEventListener')) || 'removeEventListener로 떼는 뒷정리를 써 보세요.' },
    ],
  },
  {
    id: 'language', day: 56, title: '두 나라 말',
    ask: ['"한국어"와 "English" 버튼으로 말을 바꿉니다. 처음에는 한국어입니다.', '`Title`은 `<h1>`에 "안녕하세요" 또는 "Hello"를, `Footer`는 `<p>`에 "감사합니다" 또는 "Thank you"를 보여 줍니다.', '`Title`과 `Footer`는 props 없이 Context에서 꺼내 쓰세요. `App`에서 `<Title />`, `<Footer />`로 써야 합니다.'],
    code: `import { createContext, useContext, useState } from 'react'

const words = {
  ko: { hello: '안녕하세요', thanks: '감사합니다' },
  en: { hello: 'Hello', thanks: 'Thank you' },
}

function Title() {
  return <h1></h1>
}

function Footer() {
  return <p></p>
}

export default function App() {
  return (
    <>
      <Title />
      <Footer />
    </>
  )
}
`,
    solution: `import { createContext, useContext, useState } from 'react'

const words = {
  ko: { hello: '안녕하세요', thanks: '감사합니다' },
  en: { hello: 'Hello', thanks: 'Thank you' },
}
const WordContext = createContext(words.ko)

function Title() {
  const word = useContext(WordContext)
  return <h1>{word.hello}</h1>
}

function Footer() {
  const word = useContext(WordContext)
  return <p>{word.thanks}</p>
}

export default function App() {
  const [lang, setLang] = useState('ko')

  return (
    <WordContext value={words[lang]}>
      <button onClick={() => setLang('ko')}>한국어</button>
      <button onClick={() => setLang('en')}>English</button>
      <Title />
      <Footer />
    </WordContext>
  )
}`,
    tests: [
      { name: '처음에는 한국어', run: ({ root }) => (root.querySelector('h1')?.textContent === '안녕하세요' && root.querySelector('p')?.textContent === '감사합니다') || '안녕하세요와 감사합니다가 나와야 합니다.' },
      { name: 'English를 누르면 둘 다 바뀐다', run: async ({ root, click }) => { await click('English'); return (root.querySelector('h1').textContent === 'Hello' && root.querySelector('p').textContent === 'Thank you') || 'Hello와 Thank you가 나와야 합니다.' } },
      { name: '다시 한국어로 돌아온다', run: async ({ root, click }) => { await click('English'); await click('한국어'); return root.querySelector('h1').textContent === '안녕하세요' } },
      { name: 'props 없이 Context로 꺼냈다', run: ({ code }) => (/<Title\s*\/>/.test(code) && /<Footer\s*\/>/.test(code) && (code.match(/useContext\(|use\(/g) ?? []).length > 0) || 'Title과 Footer에 props를 넘기지 말고 useContext를 써 보세요.' },
    ],
  },
  {
    id: 'kanban', day: 57, title: '업무 보드',
    ask: ['"할 일", "하는 중", "끝" 세 칸을 `<section>`으로 만드세요. 각 칸에는 `<h2>`로 "할 일 2"처럼 이름과 개수가 나옵니다.', '업무는 `<li>`로 보여 주고 "다음" 버튼을 넣으세요. 누르면 오른쪽 칸으로 옮겨 갑니다. "끝" 칸에는 "다음" 대신 "지우기"가 있습니다.', '입력창에 쓰고 "추가"를 누르면 "할 일" 칸에 들어갑니다. 빈칸은 추가되지 않습니다. `useReducer`를 쓰세요.'],
    code: `import { useReducer, useState } from 'react'

const steps = ['할 일', '하는 중', '끝']
const start = [
  { id: 1, text: '화면 설계', step: 0 },
  { id: 2, text: '퍼블리싱', step: 0 },
]

export default function App() {
  return <p>여기에 업무 보드</p>
}
`,
    solution: `import { useReducer, useState } from 'react'

const steps = ['할 일', '하는 중', '끝']
const start = [
  { id: 1, text: '화면 설계', step: 0 },
  { id: 2, text: '퍼블리싱', step: 0 },
]

function reducer(works, action) {
  if (action.type === 'add') return [...works, { id: action.id, text: action.text, step: 0 }]
  if (action.type === 'next') return works.map((work) => (work.id === action.id ? { ...work, step: work.step + 1 } : work))
  if (action.type === 'remove') return works.filter((work) => work.id !== action.id)
  return works
}

export default function App() {
  const [works, dispatch] = useReducer(reducer, start)
  const [text, setText] = useState('')

  function add(e) {
    e.preventDefault()
    if (text.trim() === '') return
    dispatch({ type: 'add', id: Date.now(), text })
    setText('')
  }

  return (
    <>
      <form onSubmit={add}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button>추가</button>
      </form>
      {steps.map((name, step) => {
        const mine = works.filter((work) => work.step === step)
        return (
          <section key={name}>
            <h2>{name} {mine.length}</h2>
            <ul>
              {mine.map((work) => (
                <li key={work.id}>
                  {work.text}
                  {step < 2
                    ? <button onClick={() => dispatch({ type: 'next', id: work.id })}>다음</button>
                    : <button onClick={() => dispatch({ type: 'remove', id: work.id })}>지우기</button>}
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </>
  )
}`,
    tests: [
      { name: '세 칸과 개수가 나온다', run: ({ root }) => [...root.querySelectorAll('section h2')].map((h) => h.textContent).join() === '할 일 2,하는 중 0,끝 0' || '<section> 세 개와 "할 일 2", "하는 중 0", "끝 0"이 필요합니다.' },
      { name: '다음을 누르면 옆 칸으로 간다', run: async ({ root, click }) => { await click('다음', 0); const boxes = root.querySelectorAll('section'); return (boxes[1]?.textContent.includes('화면 설계') && boxes[0].textContent.includes('할 일 1')) || '화면 설계가 "하는 중"으로 옮겨져야 합니다.' } },
      { name: '끝 칸에서 지울 수 있다', run: async ({ text, count, click }) => { await click('다음', 0); await click('다음', 1); if (!text().includes('끝 1')) return '두 번 옮기면 "끝 1"이어야 합니다.'; await click('지우기'); return (count('li') === 1 && text().includes('끝 0')) || '지우면 하나만 남아야 합니다.' } },
      { name: '새 업무가 할 일 칸에 들어간다', run: async ({ root, type, click }) => { await type('테스트'); await click('추가'); return (root.querySelector('section')?.textContent.includes('테스트') && root.querySelector('input').value === '') || '"할 일" 칸에 들어가고 입력창이 비워져야 합니다.' } },
      { name: '빈칸은 추가되지 않는다', run: async ({ count, type, click }) => { await type('  '); await click('추가'); return count('li') === 2 || '띄어쓰기만 쓴 것은 추가되지 않아야 합니다.' } },
      { name: 'useReducer를 썼다', run: ({ code }) => /=\s*useReducer\(/.test(code) || 'useReducer로 만들어 보세요.' },
    ],
  },
]
