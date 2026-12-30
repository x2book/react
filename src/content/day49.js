const app = ({ make, start, stop }) => `import { useRef, useState } from 'react'

export default function App() {
  const [seconds, setSeconds] = useState(0)
  ${make}

  function start() {
${start.map((line) => `    ${line}`).join('\n')}
  }

  function stop() {
${stop.map((line) => `    ${line}`).join('\n')}
  }

  return (
    <>
      <h2>{seconds}초</h2>
      <button onClick={start}>시작</button>
      <button onClick={stop}>멈춤</button>
    </>
  )
}
`
const run = ['timer.current = setInterval(() => {', '  setSeconds((prev) => prev + 1)', '}, 1000)']
const guard = 'if (timer.current) return'
const end = ['clearInterval(timer.current)', 'timer.current = null']
const done = { make: 'const timer = useRef(null)', start: [guard, ...run], stop: end }
const now = (root) => parseInt(root.querySelector('h2').textContent, 10)

export default {
  day: 49,
  title: '화면과 상관없는 값 기억하기',
  goal: '바뀌어도 다시 그리지 않는 값을 useRef에 둡니다.',
  docs: { title: 'Ref로 값 참조하기', url: 'https://ko.react.dev/learn/referencing-values-with-refs' },
  concepts: [
    {
      title: '타이머 번호는 화면에 보일 필요가 없습니다',
      text: ['"멈춤"을 누르려면 "시작"할 때 받은 타이머 번호를 기억해야 합니다. 화면에 보여 줄 값이 아니니 `useRef`에 둡니다.', '그냥 `let timer`로 만들면 다시 그릴 때마다 처음 값으로 돌아가 번호를 잃어버립니다.'],
      demo: app(done).trimEnd(),
    },
    {
      title: 'useState와 useRef를 고르는 법',
      text: ['화면에 보이면 `useState`, 보이지 않고 기억만 하면 `useRef`입니다. `useRef`는 `current`를 바로 바꾸면 되고, 바꿔도 화면은 그대로입니다.', '이 컴포넌트가 사라질 수도 있다면 47일차의 뒷정리도 함께 넣어야 합니다.'],
    },
  ],
  cards: [
    { id: 'ref_value', ask: '다시 그려도 남는, 화면에 안 보이는 값을 만들고 바꾸려면?', formula: 'const timer = ⟦useRef(null)⟧\n⟦timer.current⟧ = 새 값', tip: '보이면 useState, 기억만 하면 useRef.' },
  ],
  quiz: {
    pick: { ask: 'useRef의 current를 바꾸면 화면은?', options: ['바로 다시 그린다', '다시 그리지 않는다', '사라진다'], answer: 1, why: '그래서 화면에 보여 줄 값에는 쓰지 않습니다.' },
    word: { ask: '타이머를 시작하고 멈추세요.', code: 'const timer = ⟦useRef⟧(null)\n\ntimer.⟦current⟧ = ⟦setInterval⟧(tick, 1000)\n\n⟦clearInterval⟧(timer.current)', extra: ['useState'] },
    line: { ask: 'countRef에 들어 있는 값을 0으로 바꾸는 한 줄을 써 보세요.', answer: 'countRef.current = 0', hint: 'countRef._______ = 0' },
  },
  live: [
    {
      mission: '"멈춤"을 눌러도 멈추지 않습니다. 다시 그릴 때마다 번호를 잃어버리기 때문입니다. `timer`를 `useRef`로 만들고, 쓰는 곳은 `timer.current`로 바꿔 보세요.',
      hint: `${done.make}\n${run[0]}\n${end[0]}`,
      code: app({ make: 'let timer = null', start: ['timer = setInterval(() => {', ...run.slice(1)], stop: ['clearInterval(timer)'] }),
      solution: app({ make: done.make, start: run, stop: [end[0]] }),
      check: async ({ root, timers, click, wait }) => {
        await click('시작')
        await wait(170)
        if (now(root) < 1) return '"시작"을 누르면 초가 올라가야 합니다.'
        await click('멈춤')
        return timers() === 0 || '"멈춤"을 누르면 타이머가 꺼져야 합니다. 시작과 멈춤 모두 timer.current를 써야 합니다.'
      },
    },
    {
      mission: '"시작"을 두 번 누르면 두 배로 빨라집니다. 이미 돌고 있으면 새로 켜지 않게 해 보세요. 멈춘 뒤에는 다시 시작할 수 있어야 합니다.',
      hint: `${guard}\n\n${end.join('\n')}`,
      code: app({ make: done.make, start: ['// 여기에 이미 돌고 있는지 확인', ...run], stop: [end[0]] }),
      solution: app(done),
      check: async ({ timers, click }) => {
        await click('시작')
        await click('시작')
        if (timers() !== 1) return `타이머가 ${timers()}개 돌고 있습니다. start 맨 위에 if (timer.current) return을 써 보세요.`
        await click('멈춤')
        if (timers() !== 0) return '멈추면 타이머가 꺼져야 합니다.'
        await click('시작')
        return timers() === 1 || '멈춘 뒤 다시 시작할 수 없습니다. stop에서 timer.current = null로 비워 보세요.'
      },
    },
    {
      mission: '스톱워치를 처음부터 만들어 보세요. "시작"은 1초마다 올리고, "멈춤"은 끄고, 두 번 눌러도 하나만 돌아야 합니다.',
      hint: [done.make, '', guard, ...run, '', ...end].join('\n'),
      code: app({ make: '// 여기에 타이머 번호를 기억할 곳', start: ['// 여기에 시작하는 코드'], stop: ['// 여기에 멈추는 코드'] }),
      solution: app(done),
      check: async ({ root, timers, click, wait }) => {
        await click('시작')
        await click('시작')
        if (timers() !== 1) return `"시작"을 두 번 누르면 타이머가 하나만 돌아야 하는데 ${timers()}개입니다.`
        await wait(170)
        if (now(root) < 2) return '1초마다 1씩 올라가야 합니다. setSeconds((prev) => prev + 1)을 써 보세요.'
        await click('멈춤')
        if (timers() !== 0) return '"멈춤"을 누르면 꺼져야 합니다.'
        await click('시작')
        return timers() === 1 || '멈춘 뒤 다시 시작할 수 있어야 합니다.'
      },
    },
  ],
}
