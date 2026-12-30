const app = ({ body }) => `import { useEffect, useState } from 'react'

export default function App() {
  const [foods, setFoods] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
${body.map((line) => `      ${line}`).join('\n')}
    }
    load()
  }, [])

  if (isLoading) return <p>불러오는 중...</p>
  if (error) return <p>{error}</p>

  return (
    <ul>
      {foods.map((food) => <li key={food.id}>{food.name}</li>)}
    </ul>
  )
}
`
const full = (url) => [
  'try {',
  `  const res = await fetch('${url}')`,
  "  if (!res.ok) throw new Error('주소가 틀렸습니다')",
  '  setFoods(await res.json())',
  '} catch (e) {',
  '  setError(e.message)',
  '} finally {',
  '  setIsLoading(false)',
  '}',
]
const without = (url, word) => full(url).filter((line) => !line.includes(word))

export default {
  day: 42,
  title: 'async와 await로 불러오기',
  goal: '기다리는 코드를 위에서 아래로 읽히게 씁니다.',
  docs: { title: 'MDN: await', url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Operators/await' },
  concepts: [
    {
      title: 'await는 "올 때까지 기다려"입니다',
      text: ['`.then`을 이어 쓰는 대신 한 줄씩 내려가며 씁니다. `await`를 쓰는 함수 앞에는 `async`를 붙입니다.', '`useEffect`에 바로 async를 붙일 수는 없습니다. 그래서 안에 `load`를 만들고 부릅니다.'],
      demo: app({ body: full('/api/foods') }).trimEnd(),
    },
    {
      title: 'try는 "해 보고", catch는 "안 되면", finally는 "어쨌든"입니다',
      text: ['로딩 끄기는 성공해도 실패해도 해야 합니다. 그래서 `finally`에 둡니다.'],
    },
    {
      title: '없는 주소는 catch로 가지 않습니다',
      text: ['서버가 "그런 주소는 없어요(404)"라고 답한 것도 답은 온 것입니다. `res.ok`가 `false`인지 직접 확인하고, `throw`로 `catch`에 보냅니다.'],
      demo: app({ body: full('/api/nothing') }).trimEnd(),
    },
  ],
  cards: [
    { id: 'await_fetch', ask: 'await로 데이터를 가져와 풀려면?', formula: "const res = ⟦await⟧ fetch('/api/foods')\nconst data = ⟦await⟧ res.json()", tip: '기다릴 것이 두 번. 둘 다 await.' },
    { id: 'try_catch', ask: '성공, 실패, 마무리를 나누려면?', formula: '⟦try⟧ {\n  불러오기\n} ⟦catch (e)⟧ {\n  안내하기\n} ⟦finally⟧ {\n  로딩 끄기\n}', tip: '해 보고, 안 되면, 어쨌든.' },
    { id: 'res_ok', ask: '서버가 오류로 답했는지 확인하려면?', formula: "if (⟦!res.ok⟧) ⟦throw⟧ new Error('불러오지 못했습니다')", tip: 'fetch는 404도 성공으로 본다.' },
  ],
  quiz: {
    pick: { ask: '성공해도 실패해도 실행되는 곳은?', options: ['try', 'catch', 'finally'], answer: 2, why: '그래서 로딩을 끄는 코드를 finally에 둡니다.' },
    word: { ask: '사용자를 불러오세요.', code: "⟦async⟧ function load() {\n  const res = ⟦await⟧ fetch('/api/users')\n  setUsers(await res.⟦json()⟧)\n}", extra: ['then'] },
    line: { ask: "'/api/users'를 await로 가져와 res에 담는 한 줄을 써 보세요.", answer: "const res = await fetch('/api/users')", hint: "const res = _____ _____('/api/users')" },
  },
  live: [
    {
      mission: '`await`가 빠져 오류가 납니다. `fetch` 앞에 넣어 보세요.',
      hint: "const res = await fetch('/api/foods')",
      code: app({ body: full('/api/foods').map((line) => line.replace('= await', '=')) }),
      solution: app({ body: full('/api/foods') }),
      check: async ({ count, text, wait }) => {
        await wait(120)
        return count('li') === 3 || `음식 세 가지가 나와야 합니다. 지금 화면: ${text()}`
      },
    },
    {
      mission: '주소가 틀렸는데 안내 없이 화면이 멈춥니다. `fetch` 다음 줄에서 `res.ok`를 확인해 "주소가 틀렸습니다"가 나오게 해 보세요.',
      hint: "if (!res.ok) throw new Error('주소가 틀렸습니다')",
      code: app({ body: without('/api/nothing', 'res.ok')}),
      solution: app({ body: full('/api/nothing') }),
      check: async ({ text, wait }) => {
        await wait(120)
        return text().includes('주소가 틀렸습니다') || "if (!res.ok) throw new Error('주소가 틀렸습니다')를 fetch 다음 줄에 써 보세요."
      },
    },
    {
      mission: '`load` 안을 처음부터 써 보세요. 가져오기, `res.ok` 확인, `setFoods`, 실패하면 `setError`, 마지막에는 늘 로딩 끄기입니다.',
      hint: full('/api/foods').join('\n'),
      code: app({ body: ['// 여기에 try, catch, finally'] }),
      solution: app({ body: full('/api/foods') }),
      check: async ({ count, code, text, wait }) => {
        if (!text().includes('불러오는 중')) return '처음에는 "불러오는 중"이 보여야 합니다.'
        await wait(120)
        if (count('li') !== 3) return `음식 세 가지가 나와야 합니다. 지금 화면: ${text()}`
        if (!code.includes('finally')) return '로딩 끄기를 finally로 옮겨 보세요.'
        return (code.includes('catch') && code.includes('.ok')) || 'catch와 res.ok 확인도 넣어 보세요.'
      },
    },
  ],
}
