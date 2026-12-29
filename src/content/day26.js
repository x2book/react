const app = (url, after, failed) => `import { useEffect, useState } from 'react'

export default function App() {
  const [foods, setFoods] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)

  useEffect(() => {
    fetch('${url}')
      .then((res) => res.json())
      .then((data) => {
        setFoods(data)${after}
      })${failed}
  }, [])

  if (isError) return <p>불러오지 못했습니다</p>
  if (isLoading) return <p>불러오는 중...</p>

  return (
    <ul>
      {foods.map((food) => <li key={food.id}>{food.name}</li>)}
    </ul>
  )
}
`
const done = '\n        setIsLoading(false)'
const failed = '\n      .catch(() => setIsError(true))'

export default {
  day: 26,
  title: '로딩과 오류 보여 주기',
  goal: '기다리는 동안과 실패했을 때도 안내를 보여 줍니다.',
  concepts: [
    {
      title: '기다리는 동안 "불러오는 중"을 보여 줍니다',
      text: ['처음에는 `isLoading`을 `true`로 두고, 데이터를 받으면 `false`로 바꿉니다. 금방 지나가서 못 봤다면, 연습장에서 열어 "처음부터 다시 실행"을 눌러 보세요.'],
      demo: app('/api/foods', done, failed).trimEnd(),
    },
    {
      title: '.catch는 "실패하면"입니다',
      text: ['인터넷이 끊기거나 서버에 연결하지 못하면 실행됩니다. 아래는 일부러 연결이 안 되는 주소를 넣은 화면입니다.'],
      demo: app('/api/broken', done, failed).trimEnd(),
    },
  ],
  cards: [
    { id: 'loading_return', ask: '불러오는 동안 안내를 먼저 보여 주려면?', formula: '⟦if (isLoading) return⟧ <p>불러오는 중...</p>', tip: '아직이면 이것만 보여 주고 끝.' },
    { id: 'catch', ask: '실패했을 때 할 일을 정하려면?', formula: '⟦.catch⟧(() => setIsError(true))', tip: 'then은 성공, catch는 실패.' },
  ],
  quiz: {
    pick: { ask: '서버에 연결하지 못했을 때 실행되는 것은?', options: ['.then', '.catch', '.map'], answer: 1, why: 'catch는 실패를 받아 줍니다.' },
    word: { ask: '성공과 실패를 모두 처리하세요.', code: ".⟦then⟧((data) => setFoods(data))\n.⟦catch⟧(() => ⟦setIsError⟧(true))", extra: ['filter'] },
    line: { ask: 'isLoading이면 <p>잠시만요</p>를 돌려주는 한 줄을 써 보세요.', answer: 'if (isLoading) return <p>잠시만요</p>', hint: '__ (isLoading) ______ <p>잠시만요</p>', open: true },
  },
  live: [
    {
      mission: '"불러오는 중"에서 멈췄습니다. `setFoods(data)` 아랫줄에 `setIsLoading(false)`를 써 보세요.',
      code: app('/api/foods', '', failed),
      solution: app('/api/foods', done, failed),
      check: async ({ text, count, wait }) => {
        if (!text().includes('불러오는 중')) return '처음에는 "불러오는 중"이 보여야 합니다.'
        await wait(120)
        return count('li') === 3 || 'setFoods(data) 다음 줄에 setIsLoading(false)를 써 보세요.'
      },
    },
    {
      mission: '연결이 안 되는 주소라 계속 기다립니다. `})` 아랫줄에 `.catch(() => setIsError(true))`를 써서 안내를 보여 주세요.',
      code: app('/api/broken', done, ''),
      solution: app('/api/broken', done, failed),
      check: async ({ text, wait }) => {
        await wait(120)
        return text().includes('불러오지 못했습니다') || '.then(...)이 끝나는 }) 다음 줄에 .catch(() => setIsError(true))를 써 보세요.'
      },
    },
  ],
}
