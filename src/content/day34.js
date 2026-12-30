const agree = (box, button) => `import { useState } from 'react'

export default function App() {
  const [isAgreed, setIsAgreed] = useState(false)

  return (
    <>
      <label>
        ${box}
        약관에 동의합니다
      </label>
      <p>${button}</p>
    </>
  )
}
`
const box = '<input type="checkbox" checked={isAgreed} onChange={(e) => setIsAgreed(e.target.checked)} />'
const off = '<button disabled={!isAgreed}>가입하기</button>'

const size = (select) => `import { useState } from 'react'

export default function App() {
  const [size, setSize] = useState('M')

  return (
    <>
      ${select}
        <option value="S">작은 것</option>
        <option value="M">보통</option>
        <option value="L">큰 것</option>
      </select>
      <p>고른 크기: {size}</p>
    </>
  )
}
`
const select = '<select value={size} onChange={(e) => setSize(e.target.value)}>'

export default {
  day: 34,
  title: '체크박스와 선택 상자',
  goal: '글자를 쓰지 않는 입력도 화면과 잇습니다.',
  docs: { title: 'select 컴포넌트', url: 'https://ko.react.dev/reference/react-dom/components/select' },
  concepts: [
    {
      title: '체크박스는 value가 아니라 checked입니다',
      text: ['체크박스는 켜짐과 꺼짐뿐입니다. 그래서 `checked`로 보여 주고 `e.target.checked`로 읽습니다.', '`disabled`는 "누를 수 없음"입니다. 동의하기 전에는 버튼을 막습니다.'],
      demo: agree(box, off).trimEnd(),
    },
    {
      title: '선택 상자는 입력창과 똑같습니다',
      text: ['`<select>`에 `value`와 `onChange`를 붙입니다. 고른 `<option>`의 `value`가 들어옵니다.'],
      demo: size(select).trimEnd(),
    },
  ],
  cards: [
    { id: 'checkbox', ask: '체크박스를 isOn과 이으려면?', formula: '<input type="checkbox" ⟦checked={isOn}⟧ onChange={(e) => setIsOn(⟦e.target.checked⟧)} />', tip: '체크박스는 checked로 보여 주고 checked로 읽기.' },
    { id: 'select', ask: '선택 상자를 size와 이으려면?', formula: '<⟦select⟧ value={size} onChange={(e) => setSize(⟦e.target.value⟧)}>', tip: '입력창과 같다. option이 안에 들어간다.' },
    { id: 'disabled', ask: '동의하지 않았을 때 버튼을 막으려면?', formula: '<button ⟦disabled={!isAgreed}⟧>가입</button>', tip: 'true면 못 누른다.' },
  ],
  quiz: {
    pick: { ask: '체크박스가 켜졌는지 읽는 코드는?', options: ['e.target.value', 'e.target.checked', 'e.target.name'], answer: 1, why: '체크박스의 켜짐과 꺼짐은 checked에 들어 있습니다.' },
    word: { ask: '체크박스를 이으세요.', code: '<input type="⟦checkbox⟧" ⟦checked⟧={isOpen} ⟦onChange⟧={(e) => setIsOpen(e.target.checked)} />', extra: ['value'] },
    line: { ask: 'isLoading이면 누를 수 없는 "저장" 버튼을 써 보세요.', answer: '<button disabled={isLoading}>저장</button>', hint: '<button ________={isLoading}>저장</button>' },
  },
  live: [
    {
      mission: '체크를 해도 버튼이 열리지 않습니다. 체크박스는 `value`가 아닙니다. `e.target.value`를 알맞게 바꿔 보세요.',
      hint: 'onChange={(e) => setIsAgreed(e.target.checked)}',
      code: agree("<input type=\"checkbox\" checked={isAgreed} onChange={(e) => setIsAgreed(e.target.value === 'true')} />", off),
      solution: agree(box, off),
      check: async ({ root, tick }) => {
        await tick()
        return root.querySelector('button')?.disabled === false || '체크하면 버튼이 열려야 합니다. setIsAgreed(e.target.checked)로 바꿔 보세요.'
      },
    },
    {
      mission: '크기를 바꿔도 그대로입니다. `<select>`에 `value`와 `onChange`를 붙여 보세요.',
      hint: select,
      code: size('<select>'),
      solution: size(select),
      check: async ({ root, text, pick }) => {
        if (root.querySelector('select')?.value !== 'M') return '처음에는 "보통"이 골라져 있어야 합니다. value={size}를 붙여 보세요.'
        await pick('L')
        return text().includes('고른 크기: L') || 'onChange={(e) => setSize(e.target.value)}를 붙여 보세요.'
      },
    },
    {
      mission: '체크박스와 버튼을 직접 완성해 보세요. 동의하기 전에는 "가입하기"를 누를 수 없고, 체크하면 누를 수 있어야 합니다.',
      hint: `${box}\n${off}`,
      code: agree('<input type="checkbox" />', '<button>가입하기</button>'),
      solution: agree(box, off),
      check: async ({ root, tick }) => {
        if (!root.querySelector('button')?.disabled) return '처음에는 버튼이 막혀 있어야 합니다. disabled를 써 보세요.'
        await tick()
        if (root.querySelector('button').disabled) return '체크하면 버튼이 열려야 합니다.'
        await tick()
        return root.querySelector('button').disabled || '체크를 풀면 다시 막혀야 합니다.'
      },
    },
  ],
}
