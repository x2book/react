const counter = (body) => `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  function addThree() {
${body}
  }

  return (
    <>
      <h1>{count}</h1>
      <button onClick={addThree}>3 더하기</button>
    </>
  )
}
`
const three = (line) => [line, line, line].map((text) => `    ${text}`).join('\n')

const cart = (first, second) => `import { useState } from 'react'

export default function App() {
  const [items, setItems] = useState(['우유'])

  function addSet() {
    ${first}
    ${second}
  }

  return (
    <>
      <button onClick={addSet}>빵과 잼 담기</button>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </>
  )
}
`

const seats = (body) => `import { useState } from 'react'

export default function App() {
  const [left, setLeft] = useState(3)

  function reserve() {
    ${body}
  }

  function reserveTwo() {
    reserve()
    reserve()
  }

  return (
    <>
      <p>남은 자리 {left}개</p>
      <button onClick={reserveTwo}>두 자리 예약</button>
    </>
  )
}
`

export default {
  day: 31,
  title: '이전 값으로 바꾸기',
  goal: '여러 번 바꿔도 값이 빠지지 않게 합니다.',
  docs: { title: 'state 업데이트 큐', url: 'https://ko.react.dev/learn/queueing-a-series-of-state-updates' },
  concepts: [
    {
      title: '세 번 더했는데 1만 늘어납니다',
      text: ['`count`는 화면을 다시 그릴 때까지 그대로입니다. 그래서 `setCount(count + 1)`을 세 번 써도, 세 번 모두 같은 숫자에 1을 더합니다.'],
      demo: counter(three('setCount(count + 1)')).trimEnd(),
    },
    {
      title: '괄호 안에 함수를 넣으면 "방금 바뀐 값"을 받습니다',
      text: ['`prev`는 바로 앞에서 바뀐 값입니다. 이름은 자유지만 보통 prev(이전)라고 씁니다.', '지금 값을 바탕으로 다음 값을 만들 때는 이 모양을 쓰면 안전합니다.'],
      demo: counter(three('setCount((prev) => prev + 1)')).trimEnd(),
    },
  ],
  cards: [
    { id: 'set_prev', ask: '방금 바뀐 값에 1을 더하려면?', formula: 'setCount(⟦(prev) => prev + 1⟧)', tip: 'set 안에 함수를 넣으면 이전 값을 준다.' },
    { id: 'set_prev_list', ask: '이전 목록 뒤에 newItem을 더하려면?', formula: 'setItems((prev) => [⟦...prev⟧, newItem])', tip: '목록도 똑같이 prev에서 시작.' },
  ],
  quiz: {
    pick: { ask: 'count가 0일 때 이 두 줄을 실행하면 count는?', code: 'setCount(count + 1)\nsetCount(count + 1)', options: ['0', '1', '2'], answer: 1, why: '두 줄 모두 0에 1을 더합니다. 2가 되려면 prev를 써야 합니다.' },
    word: { ask: '이전 값에서 1을 빼세요.', code: 'setCount((⟦prev⟧) ⟦=>⟧ prev ⟦-⟧ 1)', extra: ['+'] },
    line: { ask: '이전 값을 prev로 받아 count를 2 늘리는 한 줄을 써 보세요.', answer: 'setCount((prev) => prev + 2)', hint: 'setCount((____) => ____ + 2)' },
  },
  live: [
    {
      mission: '"3 더하기"를 누르면 1만 늘어납니다. 세 줄 모두 `prev`를 쓰게 고쳐 보세요.',
      hint: 'setCount((prev) => prev + 1)',
      code: counter(three('setCount(count + 1)')),
      solution: counter(three('setCount((prev) => prev + 1)')),
      check: async ({ root, click }) => {
        await click('3 더하기')
        const now = root.querySelector('h1')?.textContent
        return now === '3' || `한 번 눌렀을 때 3이 되어야 하는데 ${now}입니다. 세 줄을 모두 고쳤는지 확인해 보세요.`
      },
    },
    {
      mission: '빵과 잼을 함께 담는데 잼만 남습니다. 두 줄 모두 이전 목록에서 시작하게 고쳐 보세요.',
      hint: "setItems((prev) => [...prev, '빵'])",
      code: cart("setItems([...items, '빵'])", "setItems([...items, '잼'])"),
      solution: cart("setItems((prev) => [...prev, '빵'])", "setItems((prev) => [...prev, '잼'])"),
      check: async ({ text, count, click }) => {
        await click('빵과 잼')
        return (count('li') === 3 && text().includes('빵') && text().includes('잼')) || '우유, 빵, 잼 세 줄이 나와야 합니다. (prev) => [...prev, ...] 모양으로 바꿔 보세요.'
      },
    },
    {
      mission: '`reserve`를 직접 완성해 보세요. 한 자리씩 줄이되 0보다 작아지면 안 됩니다. 자리가 3개일 때 두 번 누르면 0개여야 합니다.',
      hint: 'setLeft((prev) => (prev > 0 ? prev - 1 : 0))',
      code: seats('// 여기에 한 자리 줄이는 코드'),
      solution: seats('setLeft((prev) => (prev > 0 ? prev - 1 : 0))'),
      check: async ({ text, click }) => {
        await click('두 자리')
        if (!text().includes('남은 자리 1개')) return `한 번 누르면 1개가 남아야 합니다. 지금 화면: ${text()}`
        await click('두 자리')
        return text().includes('남은 자리 0개') || '0보다 작아지지 않게 삼항(? :)을 써 보세요.'
      },
    },
  ],
}
