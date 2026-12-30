const calc = (line) => `import { useMemo, useState } from 'react'

const numbers = [5, 12, 8, 21, 3]

function pickBig(limit) {
  console.log('계산')
  return numbers.filter((n) => n > limit)
}

export default function App() {
  const [limit, setLimit] = useState(4)
  const [text, setText] = useState('')
  ${line}

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => setLimit(limit + 5)}>기준 올리기</button>
      <p>{limit}보다 큰 수: {big.join(', ')}</p>
    </>
  )
}
`
const memoLine = 'const big = useMemo(() => pickBig(limit), [limit])'

const like = ({ button, add, tools = 'memo, useCallback, useState' }) => `import { ${tools} } from 'react'

${button[0]}
  console.log('버튼 그림')
  return <button onClick={onLike}>좋아요</button>
${button[1]}

export default function App() {
  const [text, setText] = useState('')
  const [count, setCount] = useState(0)

  ${add}

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <LikeButton onLike={add} />
      <p>{count}개</p>
    </>
  )
}
`
const plain = ['function LikeButton({ onLike }) {', '}']
const wrapped = ['const LikeButton = memo(function LikeButton({ onLike }) {', '})']
const add = 'const add = useCallback(() => setCount((prev) => prev + 1), [])'
const plainAdd = 'const add = () => setCount((prev) => prev + 1)'
const drawn = (logs) => logs.filter((log) => log.includes('버튼 그림')).length

export default {
  day: 57,
  title: '다시 하는 일 줄이기 (useMemo, memo)',
  goal: '바뀌지 않은 것은 다시 계산하지도, 그리지도 않게 합니다.',
  docs: { title: 'useMemo', url: 'https://ko.react.dev/reference/react/useMemo' },
  concepts: [
    {
      title: '글자 하나만 써도 전부 다시 실행됩니다',
      text: ['값이 바뀌면 컴포넌트 함수가 처음부터 다시 실행됩니다. 대부분은 아주 빨라서 괜찮습니다. 계산이 정말 느릴 때만 `useMemo`로 답을 기억해 둡니다.', '`useMemo(계산, [limit])`은 `limit`이 바뀔 때만 다시 계산합니다. 연습장에서 열면 콘솔에서 "계산"이 언제 찍히는지 볼 수 있습니다.'],
      demo: calc(memoLine).trimEnd(),
    },
    {
      title: 'memo는 "받은 것이 같으면 안 그려도 돼"입니다',
      text: ['컴포넌트를 `memo( )`로 감싸면 props가 그대로일 때 다시 그리지 않습니다.', '그런데 `App`이 다시 실행되면 `add` 함수도 새로 만들어져 "다른 것"이 됩니다. `useCallback`으로 감싸면 같은 함수를 계속 씁니다. `memo`와 `useCallback`은 짝으로 씁니다.'],
      demo: like({ button: wrapped, add }).trimEnd(),
    },
    {
      title: '처음부터 붙이지 마세요',
      text: ['느리다고 느껴질 때 붙여도 늦지 않습니다. 코드만 복잡해질 수 있습니다. React Compiler를 켠 프로젝트에서는 이 일을 자동으로 해 주기도 합니다.'],
    },
  ],
  cards: [
    { id: 'use_memo', ask: 'items나 word가 바뀔 때만 다시 계산하려면?', formula: 'const shown = ⟦useMemo⟧(() => 느린계산(items, word), ⟦[items, word]⟧)', tip: '값을 기억. 안에서 쓴 것을 대괄호에.' },
    { id: 'memo', ask: 'props가 같으면 다시 그리지 않게 하려면?', formula: 'const Row = ⟦memo⟧(function Row({ item }) { ... })', tip: '컴포넌트를 감싼다.' },
    { id: 'use_callback', ask: '다시 그려도 같은 함수를 쓰려면?', formula: 'const add = ⟦useCallback⟧(() => setCount(⟦(prev) => prev + 1⟧), [])', tip: 'memo한 컴포넌트에 넘길 함수에 쓴다.' },
  ],
  quiz: {
    pick: { ask: '셋 중 값(계산 결과)을 기억하는 것은?', options: ['memo', 'useMemo', 'useCallback'], answer: 1, why: 'memo는 컴포넌트, useCallback은 함수를 기억합니다.' },
    word: { ask: '정렬 결과를 기억하세요.', code: 'const sorted = ⟦useMemo⟧(\n  ⟦() =>⟧ [...items].sort(compare),\n  ⟦[items]⟧,\n)', extra: ['useState', '[]'] },
    line: { ask: 'count(list)의 결과를 기억해 total에 담는 한 줄을 써 보세요. list가 바뀔 때만 다시 계산합니다.', answer: 'const total = useMemo(() => count(list), [list])', hint: 'const total = _______(() => count(list), [____])' },
  },
  live: [
    {
      mission: '입력창에 글자를 쓸 때마다 다시 계산합니다. `limit`이 바뀔 때만 계산하게 `useMemo`로 감싸 보세요.',
      hint: memoLine,
      code: calc('const big = pickBig(limit)'),
      solution: calc(memoLine),
      check: async ({ logs, text, type, click }) => {
        await type('가')
        await type('가나')
        if (logs.length !== 1) return `글자만 썼는데 계산을 ${logs.length}번 했습니다. 처음 한 번만 해야 합니다.`
        await click('기준 올리기')
        return text().includes('9보다 큰 수: 12, 21') || '기준을 올리면 다시 계산해야 합니다. 대괄호에 limit을 넣어 보세요.'
      },
    },
    {
      mission: '함수는 `useCallback`으로 감쌌는데 버튼을 계속 다시 그립니다. `LikeButton`을 `memo`로 감싸 보세요. 닫는 괄호도 필요합니다.',
      hint: "const LikeButton = memo(function LikeButton({ onLike }) {\n  console.log('버튼 그림')\n  return <button onClick={onLike}>좋아요</button>\n})",
      code: like({ button: plain, add }),
      solution: like({ button: wrapped, add }),
      check: async ({ logs, text, type, click }) => {
        await type('가')
        await type('가나')
        if (drawn(logs) !== 1) return `글자만 썼는데 버튼을 ${drawn(logs)}번 그렸습니다. memo(function LikeButton ... )로 감싸 보세요.`
        await click('좋아요')
        return text().includes('1개') || '버튼은 그대로 눌려야 합니다.'
      },
    },
    {
      mission: '이번에는 `memo`만 있습니다. `add`를 `useCallback`으로 감싸 보세요. 여러 번 눌러도 개수가 제대로 늘어야 합니다.',
      hint: add,
      code: like({ button: wrapped, add: plainAdd }),
      solution: like({ button: wrapped, add }),
      check: async ({ logs, text, type, click }) => {
        await type('가')
        await type('가나')
        if (drawn(logs) !== 1) return `버튼을 ${drawn(logs)}번 그렸습니다. add를 useCallback(..., [])으로 감싸 보세요.`
        await click('좋아요')
        await click('좋아요')
        return text().includes('2개') || '두 번 누르면 2개여야 합니다. 안에서 (prev) => prev + 1을 써 보세요.'
      },
    },
  ],
}
