const clock = (effect) => `import { useEffect, useState } from 'react'

function Clock() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
${effect}
  }, [])

  return <h2>{seconds}초</h2>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? '끄기' : '켜기'}</button>
      {isOpen && <Clock />}
    </>
  )
}
`
const start = `    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)`
const stop = '    return () => clearInterval(timer)'

const countdown = (effect) => `import { useEffect, useState } from 'react'

export default function App() {
  const [left, setLeft] = useState(3)

  useEffect(() => {
${effect}
  }, [left])

  return (
    <>
      <h2>{left === 0 ? '출발!' : left}</h2>
      <button onClick={() => setLeft(3)}>다시</button>
    </>
  )
}
`
const down = `    const timer = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(timer)`

const popup = (effect) => `import { useEffect, useState } from 'react'

function Popup({ onClose }) {
${effect}
  return (
    <div className="card">
      <p>Esc 키를 눌러도 닫힙니다</p>
      <button onClick={onClose}>닫기</button>
    </div>
  )
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button onClick={() => setIsOpen(true)}>팝업 열기</button>
      {isOpen && <Popup onClose={() => setIsOpen(false)} />}
    </>
  )
}
`
const esc = `  useEffect(() => {
    function press(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', press)
    return () => document.removeEventListener('keydown', press)
  }, [onClose])
`

export default {
  day: 47,
  title: '뒷정리하기',
  goal: '켜 둔 것을 화면이 사라질 때 끕니다.',
  docs: { title: 'Effect로 동기화하기', url: 'https://ko.react.dev/learn/synchronizing-with-effects' },
  concepts: [
    {
      title: 'setInterval은 끌 때까지 계속 돕니다',
      text: ['`setInterval(할 일, 1000)`은 1초마다 실행합니다. 컴포넌트가 사라져도 멈추지 않습니다. 그래서 직접 꺼야 합니다.', '`setInterval`이 돌려주는 번호를 `timer`에 담아 두고, `clearInterval(timer)`로 끕니다.'],
      demo: clock(`${start}\n${stop}`).trimEnd(),
    },
    {
      title: 'useEffect가 return한 함수가 뒷정리입니다',
      text: ['화면이 사라질 때, 그리고 대괄호 안의 값이 바뀌어 다시 실행되기 직전에 불립니다.', '켜기와 끄기는 짝입니다. `setInterval`이면 `clearInterval`, `setTimeout`이면 `clearTimeout`, `addEventListener`면 `removeEventListener`입니다.'],
      demo: popup(esc).trimEnd(),
    },
  ],
  cards: [
    { id: 'cleanup', ask: 'useEffect에서 켠 타이머를 끄려면?', formula: 'useEffect(() => {\n  const timer = setInterval(할 일, 1000)\n  ⟦return () => clearInterval(timer)⟧\n}, [])', tip: 'return한 함수 = 뒷정리.' },
    { id: 'key_event', ask: '키보드를 누를 때마다 press를 실행하려면?', formula: "document⟦.addEventListener⟧('keydown', press)\nreturn () => document⟦.removeEventListener⟧('keydown', press)", tip: '붙였으면 떼기. 짝으로 외우기.' },
  ],
  quiz: {
    pick: { ask: 'useEffect가 return한 함수는 언제 실행되나요?', options: ['화면이 처음 뜰 때', '화면이 사라지거나 다시 실행되기 직전', '버튼을 누를 때'], answer: 1, why: '앞에서 켠 것을 치우고 나서 새로 시작합니다.' },
    word: { ask: '5초 뒤에 닫히고, 먼저 사라지면 타이머를 끄세요.', code: 'useEffect(() => {\n  const timer = ⟦setTimeout⟧(onClose, 5000)\n  ⟦return⟧ () => ⟦clearTimeout⟧(timer)\n}, [onClose])', extra: ['clearInterval'] },
    line: { ask: 'timer에 담긴 setInterval을 끄는 뒷정리 한 줄을 써 보세요. return부터 씁니다.', answer: 'return () => clearInterval(timer)', hint: 'return () => _____________(timer)', open: true },
  },
  live: [
    {
      mission: '"끄기"를 눌러도 타이머가 뒤에서 계속 돕니다. `useEffect` 안의 마지막 줄에 뒷정리를 써 보세요.',
      hint: stop.trim(),
      code: clock(start),
      solution: clock(`${start}\n${stop}`),
      check: async ({ text, timers, click, wait }) => {
        await wait(150)
        if (/^끄기0초/.test(text())) return '초가 올라가야 합니다.'
        await click('끄기')
        return timers() === 0 || '화면은 꺼졌지만 타이머가 아직 돌고 있습니다. return () => clearInterval(timer)를 써 보세요.'
      },
    },
    {
      mission: '3, 2, 1, 출발! 다음에도 숫자가 계속 줄어 -1이 됩니다. `useEffect` 맨 윗줄에서 `left`가 0이면 멈추게 해 보세요.',
      hint: 'if (left === 0) return',
      code: countdown(down),
      solution: countdown(`    if (left === 0) return\n${down}`),
      check: async ({ text, click, wait }) => {
        await wait(350)
        if (!text().includes('출발!')) return `0에서 멈춰야 합니다. 지금 화면: ${text()}`
        await click('다시')
        return text().includes('3') || '"다시"를 누르면 3부터 시작해야 합니다.'
      },
    },
    {
      mission: 'Esc 키로 팝업이 닫히게 해 보세요. `useEffect`에서 `keydown`을 붙이고, 뒷정리에서 뗍니다. `e.key`가 `Escape`일 때만 닫습니다.',
      hint: esc.replace(/^ {2}/gm, '').trimEnd(),
      code: popup('  // 여기에 useEffect\n'),
      solution: popup(esc),
      check: async ({ root, code, click, press }) => {
        await click('팝업 열기')
        await press('a')
        if (!root.querySelector('.card')) return '다른 키로는 닫히지 않아야 합니다.'
        await press('Escape')
        if (root.querySelector('.card')) return "Esc를 누르면 닫혀야 합니다. e.key === 'Escape'일 때 onClose()를 부르세요."
        return code.includes('removeEventListener') || '붙인 것을 떼는 뒷정리도 써 보세요. removeEventListener입니다.'
      },
    },
  ],
}
