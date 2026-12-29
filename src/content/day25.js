const app = (url, then) => `import { useEffect, useState } from 'react'

export default function App() {
  const [items, setItems] = useState([])

  useEffect(() => {
    fetch('${url}')
      .then((res) => res.json())
      .then((data) => ${then})
  }, [])

  return (
    <ul>
      {items.map((item) => <li key={item.id}>{item.name}</li>)}
    </ul>
  )
}
`

export default {
  day: 25,
  title: '데이터 불러오기',
  goal: '서버에 있는 목록을 가져와 보여 줍니다.',
  concepts: [
    {
      title: 'fetch는 "가져와"입니다',
      text: ['서버에 있는 데이터를 가져옵니다. 시간이 걸리므로 잠시 뒤에 목록이 나타납니다.'],
      demo: app('/api/foods', 'setItems(data)').trimEnd(),
    },
    {
      title: '.then은 "그다음에"입니다',
      text: ['가져와(`fetch`) → 그다음에 읽을 수 있게 풀고(`res.json()`) → 그다음에 화면에 넣어(`setItems`). 세 줄을 한 묶음으로 외우세요.', '`/api/foods`는 이 사이트에 만들어 둔 연습용 주소입니다. 실제로는 진짜 서버 주소를 씁니다.'],
    },
  ],
  cards: [
    { id: 'fetch', ask: '/api/foods에서 데이터를 가져오려면?', formula: "⟦fetch⟧('/api/foods')", tip: 'fetch = 가져와.' },
    { id: 'then_json', ask: '가져온 것을 풀어서 items에 넣으려면?', formula: '.then((res) => ⟦res.json()⟧)\n.then((data) => ⟦setItems(data)⟧)', tip: '풀고(json), 넣기(set).' },
  ],
  quiz: {
    pick: { ask: '올바른 순서는?', options: ['화면에 넣기 → 가져오기 → 풀기', '가져오기 → 풀기 → 화면에 넣기', '풀기 → 가져오기 → 화면에 넣기'], answer: 1, why: 'fetch, res.json(), set 순서입니다.' },
    word: { ask: '사용자 목록을 가져오세요.', code: "⟦fetch⟧('/api/users')\n  .⟦then⟧((res) => res.⟦json()⟧)\n  .then((data) => setUsers(data))", extra: ['map'] },
    line: { ask: "'/api/foods'를 가져오는 부분만 써 보세요.", answer: "fetch('/api/foods')", hint: "_____('/api/foods')" },
  },
  live: [
    {
      mission: '음식 대신 사람 목록을 가져와 보세요. 주소의 `foods`를 `users`로 바꾸면 됩니다.',
      code: app('/api/foods', 'setItems(data)'),
      solution: app('/api/users', 'setItems(data)'),
      check: async ({ text, wait }) => {
        await wait(120)
        return text().includes('민지') || "주소를 '/api/users'로 바꿔 보세요."
      },
    },
    {
      mission: '가져오기만 하고 화면에 넣지 않았습니다. `console.log(data)`를 `setItems(data)`로 바꿔 보세요.',
      code: app('/api/foods', 'console.log(data)'),
      solution: app('/api/foods', 'setItems(data)'),
      check: async ({ count, wait }) => {
        await wait(120)
        return count('li') === 3 || '마지막 .then에서 setItems(data)를 불러 보세요.'
      },
    },
  ],
}
