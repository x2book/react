const app = (body) => `import { useEffect, useState } from 'react'

export default function App() {
  const [id, setId] = useState(2)
  const [user, setUser] = useState(null)

  useEffect(() => {
${body.map((line) => `    ${line}`).join('\n')}
  }, [id])

  return (
    <>
      <button onClick={() => setId(1)}>민지 (느림)</button>
      <button onClick={() => setId(2)}>준호</button>
      <button onClick={() => setId(3)}>서연</button>
      <p>고른 번호: {id}</p>
      <h2>{user ? user.name : '불러오는 중'}</h2>
    </>
  )
}
`
const flag = 'let isOld = false'
const get = (inside) => ["fetch('/api/users/' + id)", '  .then((res) => res.json())', '  .then((data) => {', ...inside.map((line) => `    ${line}`), '  })']
const mark = 'return () => { isOld = true }'
const check = 'if (isOld) return'
const save = 'setUser(data)'
const full = [flag, ...get([check, save]), mark]
const race = async ({ root, click, wait }) => {
  await wait(50)
  await click('민지')
  await click('서연')
  await wait(170)
  return root.querySelector('h2').textContent
}

export default {
  day: 50,
  title: '늦게 온 답 버리기',
  goal: '빨리 바꿔 눌러도 마지막에 고른 것이 나오게 합니다.',
  docs: { title: 'useEffect', url: 'https://ko.react.dev/reference/react/useEffect' },
  concepts: [
    {
      title: '먼저 물어본 답이 나중에 올 수 있습니다',
      text: ['아래에서 "민지 (느림)"를 누르고 바로 "서연"을 눌러 보세요. 서연이 나왔다가, 늦게 도착한 민지로 바뀝니다. 고른 번호는 3인데 화면은 민지입니다.', '검색창처럼 빠르게 바뀌는 곳에서 실제로 자주 생기는 문제입니다.'],
      demo: app(get([save])).trimEnd(),
    },
    {
      title: '뒷정리로 "이제 필요 없음" 표시를 합니다',
      text: ['`id`가 바뀌면 뒷정리가 먼저 불립니다. 그때 `isOld`를 `true`로 바꿔 둡니다. 답이 늦게 와도 `isOld`가 `true`면 그냥 버립니다.'],
      demo: app(full).trimEnd(),
    },
  ],
  cards: [
    { id: 'ignore_old', ask: '늦게 온 답을 버리려면 뒷정리에서 무엇을 할까?', formula: 'let isOld = false\n.then((data) => {\n  ⟦if (isOld) return⟧\n  setUser(data)\n})\n⟦return () => { isOld = true }⟧', tip: '표시해 두고, 받을 때 확인.' },
  ],
  quiz: {
    pick: { ask: '1번을 물어보고 바로 2번을 물어봤습니다. 1번 답이 나중에 오면?', options: ['React가 알아서 버린다', '1번 답이 2번을 덮어쓴다', '오류가 난다'], answer: 1, why: '도착한 순서대로 넣기 때문에 직접 막아야 합니다.' },
    word: { ask: '늦게 온 검색 결과를 버리세요.', code: 'useEffect(() => {\n  ⟦let⟧ isOld = false\n  search(word).then((data) => {\n    if (⟦isOld⟧) return\n    setResult(data)\n  })\n  return () => { isOld = ⟦true⟧ }\n}, [⟦word⟧])', extra: ['const', 'false'] },
    line: { ask: 'isOld를 true로 바꾸는 뒷정리 한 줄을 써 보세요. return부터 씁니다.', answer: mark, hint: 'return () => { _____ = ____ }', open: true },
  },
  live: [
    {
      mission: '표시는 해 두었는데 확인하지 않습니다. `setUser(data)` 윗줄에서 `isOld`면 멈추게 해 보세요.',
      hint: check,
      code: app([flag, ...get([save]), mark]),
      solution: app(full),
      check: async (tools) => {
        const name = await race(tools)
        return name === '서연' || `민지를 누르고 바로 서연을 누르면 서연이 남아야 하는데 ${name}입니다.`
      },
    },
    {
      mission: '이번에는 확인만 하고 표시를 하지 않습니다. `useEffect` 마지막에 뒷정리를 써 보세요.',
      hint: mark,
      code: app([flag, ...get([check, save])]),
      solution: app(full),
      check: async (tools) => {
        const name = await race(tools)
        return name === '서연' || `서연이 남아야 하는데 ${name}입니다. id가 바뀔 때 isOld를 true로 바꿔 보세요.`
      },
    },
    {
      mission: '`useEffect` 안을 처음부터 써 보세요. 사용자를 가져오되, 늦게 온 답은 버립니다.',
      hint: full.join('\n'),
      code: app(['// 여기에 가져오고, 늦게 온 답을 버리는 코드']),
      solution: app(full),
      check: async (tools) => {
        await tools.wait(60)
        if (!tools.text().includes('불러오는 중') && !tools.root.querySelector('h2').textContent.includes('준호')) return '처음에는 준호가 나와야 합니다.'
        const name = await race(tools)
        return name === '서연' || `민지 다음에 바로 서연을 누르면 서연이 남아야 하는데 "${name}"입니다.`
      },
    },
  ],
}
