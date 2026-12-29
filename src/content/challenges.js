const first = (root, selector) => root.querySelector(selector)?.textContent.trim() ?? ''

// tests의 run은 통과하면 true, 아니면 도움말이나 false를 돌려줍니다.
export const challenges = [
  {
    id: 'receipt', day: 3, title: '영수증',
    ask: ['`price`와 `count`를 곱한 합계를 보여 주세요.', '`<p>`에 "합계 10500원"처럼 나와야 합니다. 숫자를 바꾸면 결과도 바뀌어야 합니다.'],
    code: `export default function App() {
  const price = 3500
  const count = 3

  return <p>여기에 합계</p>
}
`,
    solution: `export default function App() {
  const price = 3500
  const count = 3

  return <p>합계 {price * count}원</p>
}`,
    tests: [
      { name: '합계가 나온다', run: ({ root }) => /합계\s*10500원/.test(first(root, 'p')) || `지금 화면: ${first(root, 'p')}` },
      { name: '숫자를 직접 쓰지 않고 계산했다', run: ({ code }) => !code.includes('10500') || '10500을 직접 쓰지 말고 { } 안에서 곱해 보세요.' },
    ],
  },
  {
    id: 'profile', day: 6, title: '프로필',
    ask: ['`User` 컴포넌트를 만들어 `name`과 `age`를 받으세요.', '한 사람마다 `<p>민지 (28살)</p>` 모양으로 보여 줍니다.', '민지 28살, 준호 31살 두 사람을 보여 주세요.'],
    code: `// 여기에 User 컴포넌트

export default function App() {
  return (
    <>
    </>
  )
}
`,
    solution: `function User({ name, age }) {
  return <p>{name} ({age}살)</p>
}

export default function App() {
  return (
    <>
      <User name="민지" age={28} />
      <User name="준호" age={31} />
    </>
  )
}`,
    tests: [
      { name: '두 사람이 나온다', run: ({ count }) => count('p') === 2 || `<p>가 ${count('p')}개입니다.` },
      { name: '이름과 나이가 맞다', run: ({ text }) => (text().includes('민지 (28살)') && text().includes('준호 (31살)')) || `지금 화면: ${text()}` },
      { name: 'User를 두 번 썼다', run: ({ code }) => (code.match(/<User\s/g)?.length ?? 0) >= 2 || '<User ... />를 두 번 써 보세요.' },
    ],
  },
  {
    id: 'cheap_list', day: 12, title: '만 원 이하',
    ask: ['가격이 10000원 이하인 음식만 `<li>`로 보여 주세요.', '이름만 나오면 됩니다. `key`도 붙이세요.'],
    code: `const foods = [
  { id: 1, name: '김밥', price: 4000 },
  { id: 2, name: '초밥', price: 18000 },
  { id: 3, name: '돈가스', price: 10000 },
]

export default function App() {
  return (
    <ul>
    </ul>
  )
}
`,
    solution: `const foods = [
  { id: 1, name: '김밥', price: 4000 },
  { id: 2, name: '초밥', price: 18000 },
  { id: 3, name: '돈가스', price: 10000 },
]

export default function App() {
  const cheap = foods.filter((food) => food.price <= 10000)

  return (
    <ul>
      {cheap.map((food) => <li key={food.id}>{food.name}</li>)}
    </ul>
  )
}`,
    tests: [
      { name: '김밥과 돈가스가 나온다', run: ({ text }) => (text().includes('김밥') && text().includes('돈가스')) || '10000원도 포함합니다. "작거나 같다"는 <= 입니다.' },
      { name: '초밥은 나오지 않는다', run: ({ text, count }) => (count('li') > 0 && !text().includes('초밥')) || 'filter로 골라 보세요.' },
      { name: 'key를 붙였다', run: ({ code }) => /key=\{/.test(code) || '<li>에 key를 붙여 보세요.' },
    ],
  },
  {
    id: 'counter', day: 16, title: '카운터',
    ask: ['숫자는 `<h1>`에, 처음 값은 0입니다.', '"더하기", "빼기", "처음으로" 버튼을 만드세요. "처음으로"를 누르면 0이 됩니다.'],
    code: `import { useState } from 'react'

export default function App() {
  return (
    <>
      <h1>0</h1>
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
      <button onClick={() => setCount(count + 1)}>더하기</button>
      <button onClick={() => setCount(count - 1)}>빼기</button>
      <button onClick={() => setCount(0)}>처음으로</button>
    </>
  )
}`,
    tests: [
      { name: '더하기를 두 번 누르면 2', run: async ({ root, click }) => { await click('더하기'); await click('더하기'); return first(root, 'h1') === '2' || `2가 나와야 하는데 ${first(root, 'h1')}입니다.` } },
      { name: '빼기를 누르면 -1', run: async ({ root, click }) => { await click('빼기'); return first(root, 'h1') === '-1' || `-1이 나와야 하는데 ${first(root, 'h1')}입니다.` } },
      { name: '처음으로를 누르면 0', run: async ({ root, click }) => { await click('더하기'); await click('처음으로'); return first(root, 'h1') === '0' || `0이 나와야 하는데 ${first(root, 'h1')}입니다.` } },
    ],
  },
  {
    id: 'letter_count', day: 18, title: '글자 수 세기',
    ask: ['입력창에 쓴 글자 수를 `<p>`에 "3글자"처럼 보여 주세요. 글자 수는 `text.length`입니다.', '10글자가 넘으면 "너무 길어요"도 보여 주세요.'],
    code: `import { useState } from 'react'

export default function App() {
  return (
    <>
      <input />
      <p>0글자</p>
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
      <p>{text.length}글자</p>
      {text.length > 10 && <b>너무 길어요</b>}
    </>
  )
}`,
    tests: [
      { name: '처음에는 0글자', run: ({ text }) => text().includes('0글자') },
      { name: '"리액트"를 쓰면 3글자', run: async ({ text, type }) => { await type('리액트'); return text().includes('3글자') || `지금 화면: ${text()}` } },
      { name: '짧으면 경고가 없다', run: async ({ text, type }) => { await type('열글자를딱맞춰써봤다'); return !text().includes('길어요') || '정확히 10글자일 때는 경고가 없어야 합니다.' } },
      { name: '11글자면 경고가 나온다', run: async ({ text, type }) => { await type('가나다라마바사아자차카'); return text().includes('길어요') || 'text.length > 10일 때 보여 주세요.' } },
    ],
  },
  {
    id: 'shopping_memo', day: 20, title: '장보기 메모',
    ask: ['입력창에 쓰고 "추가"를 누르면 `<li>`가 늘어납니다. 추가한 뒤 입력창은 비워집니다.', '빈칸일 때는 추가되지 않습니다. 줄마다 "지우기" 버튼이 있습니다.', '처음에는 목록이 비어 있습니다.'],
    code: `import { useState } from 'react'

export default function App() {
  return (
    <>
      <input />
      <button>추가</button>
      <ul>
      </ul>
    </>
  )
}
`,
    solution: `import { useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const [items, setItems] = useState([])

  function add() {
    if (text === '') return
    setItems([...items, { id: Date.now(), name: text }])
    setText('')
  }

  function remove(id) {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={add}>추가</button>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} <button onClick={() => remove(item.id)}>지우기</button>
          </li>
        ))}
      </ul>
    </>
  )
}`,
    tests: [
      { name: '쓰고 추가하면 한 줄 늘어난다', run: async ({ text, count, type, click }) => { await type('우유'); await click('추가'); return (count('li') === 1 && text().includes('우유')) || `지금 ${count('li')}줄입니다.` } },
      { name: '추가한 뒤 입력창이 비워진다', run: async ({ root, count, type, click }) => { await type('우유'); await click('추가'); return (count('li') === 1 && root.querySelector('input').value === '') || "add 마지막에 setText('')를 써 보세요." } },
      { name: '빈칸은 추가되지 않는다', run: async ({ count, type, click }) => { await click('추가'); if (count('li') !== 0) return "add 맨 위에 if (text === '') return을 써 보세요."; await type('우유'); await click('추가'); return count('li') === 1 || '글자를 쓰면 추가되어야 합니다.' } },
      { name: '누른 것만 지워진다', run: async ({ text, count, type, click }) => { await type('우유'); await click('추가'); await type('달걀'); await click('추가'); await click('지우기', 0); return (count('li') === 1 && text().includes('달걀')) || '첫 줄을 지우면 달걀이 남아야 합니다.' } },
    ],
  },
  {
    id: 'user_list', day: 26, title: '사용자 불러오기',
    ask: ["`'/api/users'`에서 목록을 가져와 이름을 `<li>`로 보여 주세요.", '가져오는 동안에는 "불러오는 중"을 보여 주세요.'],
    code: `import { useEffect, useState } from 'react'

export default function App() {
  return <p>여기에 목록</p>
}
`,
    solution: `import { useEffect, useState } from 'react'

export default function App() {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetch('/api/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data)
        setIsLoading(false)
      })
  }, [])

  if (isLoading) return <p>불러오는 중</p>

  return (
    <ul>
      {users.map((user) => <li key={user.id}>{user.name}</li>)}
    </ul>
  )
}`,
    tests: [
      { name: '처음에는 "불러오는 중"', run: ({ text }) => text().includes('불러오는 중') || `지금 화면: ${text()}` },
      { name: '잠시 뒤 세 명이 나온다', run: async ({ text, count, wait }) => { await wait(150); return (count('li') === 3 && text().includes('서연')) || `지금 ${count('li')}줄입니다.` } },
      { name: '다 나오면 안내가 사라진다', run: async ({ text, count, wait }) => { await wait(150); return (count('li') === 3 && !text().includes('불러오는 중')) || '받은 뒤 isLoading을 false로 바꿔 보세요.' } },
    ],
  },
  {
    id: 'memo_app', day: 28, title: '메모 앱',
    ask: ['버튼 "쓰기"와 "목록"으로 화면을 바꿉니다. 처음에는 쓰기 화면입니다.', '쓰기 화면에는 입력창과 "저장" 버튼이 있습니다. 목록 화면에는 저장한 메모가 `<li>`로 나옵니다.', '메모가 없으면 목록 화면에 "메모가 없습니다"를 보여 주세요. 파일을 나눠도 됩니다.'],
    code: `import { useState } from 'react'

export default function App() {
  return (
    <>
      <button>쓰기</button>
      <button>목록</button>
    </>
  )
}
`,
    solution: `import { useState } from 'react'

export default function App() {
  const [page, setPage] = useState('write')
  const [text, setText] = useState('')
  const [memos, setMemos] = useState([])

  function save() {
    setMemos([...memos, { id: Date.now(), text: text }])
    setText('')
  }

  return (
    <>
      <button onClick={() => setPage('write')}>쓰기</button>
      <button onClick={() => setPage('list')}>목록</button>

      {page === 'write' && (
        <p>
          <input value={text} onChange={(e) => setText(e.target.value)} />
          <button onClick={save}>저장</button>
        </p>
      )}

      {page === 'list' && (
        <ul>
          {memos.map((memo) => <li key={memo.id}>{memo.text}</li>)}
        </ul>
      )}
      {page === 'list' && memos.length === 0 && <p>메모가 없습니다</p>}
    </>
  )
}`,
    tests: [
      { name: '처음에는 쓰기 화면', run: ({ count, text }) => (count('input') === 1 && !text().includes('메모가 없습니다')) || '처음 화면에 입력창이 있어야 합니다.' },
      { name: '목록을 누르면 입력창이 사라진다', run: async ({ count, click }) => { await click('목록'); return count('input') === 0 || '목록 화면에는 입력창이 없어야 합니다.' } },
      { name: '비어 있으면 안내가 나온다', run: async ({ text, click }) => { await click('목록'); return text().includes('메모가 없습니다') } },
      { name: '저장한 메모가 목록에 나온다', run: async ({ text, count, type, click }) => { await type('우유 사기'); await click('저장'); await click('목록'); return (count('li') === 1 && text().includes('우유 사기') && !text().includes('없습니다')) || `지금 화면: ${text()}` } },
    ],
  },
]
