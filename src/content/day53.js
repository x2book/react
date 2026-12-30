const app = ({ reducer, hook = 'const [count, dispatch] = useReducer(reducer, 0)', buttons }) => `import { useReducer } from 'react'

function reducer(count, action) {
${reducer.map((line) => `  ${line}`).join('\n')}
  return count
}

export default function App() {
  ${hook}

  return (
    <>
      <h1>{count}</h1>
${buttons.map((line) => `      ${line}`).join('\n')}
    </>
  )
}
`
const up = "if (action.type === 'up') return count + 1"
const down = "if (action.type === 'down') return count - 1"
const reset = "if (action.type === 'reset') return 0"
const button = (type, label) => `<button onClick={() => dispatch({ type: '${type}' })}>${label}</button>`
const all = [button('up', '더하기'), button('down', '빼기'), button('reset', '처음으로')]
const number = (root) => root.querySelector('h1')?.textContent

export default {
  day: 53,
  title: '바꾸는 방법 모으기 (useReducer)',
  goal: '여기저기 흩어진 바꾸기 코드를 한곳에 모읍니다.',
  docs: { title: 'State 로직을 Reducer로 작성하기', url: 'https://ko.react.dev/learn/extracting-state-logic-into-a-reducer' },
  concepts: [
    {
      title: '버튼은 "무엇을 할지"만 말합니다',
      text: ['`dispatch({ type: \'up\' })`는 주문서를 보내는 것입니다. 주문을 받아 새 값을 만드는 일은 `reducer`가 합니다.', '`reducer`는 지금 값과 주문서를 받아 다음 값을 `return`합니다. 바꾸는 방법이 한곳에 모여 있어 찾기 쉽습니다.'],
      demo: app({ reducer: [up, down, reset], buttons: all }).trimEnd(),
    },
    {
      title: 'useState와 모양이 비슷합니다',
      text: ['`const [값, 주문하기] = useReducer(reducer, 처음 값)`입니다. 바꾸는 방법이 두세 가지면 `useState`로 충분하고, 많아지면 `useReducer`가 편합니다.', '`reducer` 안에서는 계산만 합니다. `fetch`, `alert`, `Date.now()`는 밖에서 하고 결과만 넘깁니다. `switch`로 쓴 코드도 자주 보이는데 뜻은 같습니다.'],
    },
  ],
  cards: [
    { id: 'use_reducer', ask: 'reducer와 처음 값 0으로 상태를 만들려면?', formula: 'const [count, ⟦dispatch⟧] = ⟦useReducer(reducer, 0)⟧', tip: '값, 주문하기 = 방법, 처음 값.' },
    { id: 'dispatch', ask: "'up'이라는 주문을 보내려면?", formula: "⟦dispatch⟧({ ⟦type⟧: 'up' })", tip: '주문서에는 type이 있다.' },
    { id: 'reducer_fn', ask: '주문이 up이면 1을 더해 돌려주려면?', formula: "function reducer(⟦count, action⟧) {\n  if (⟦action.type⟧ === 'up') return count + 1\n  return count\n}", tip: '지금 값과 주문서를 받아 다음 값을 return.' },
  ],
  quiz: {
    pick: { ask: "count가 5일 때 dispatch({ type: 'reset' })을 하면? (reset은 0을 돌려줍니다)", options: ['5', '0', '-5'], answer: 1, why: 'reducer가 return한 값이 다음 값이 됩니다.' },
    word: { ask: '켜고 끄는 reducer를 완성하세요.', code: "function reducer(isOn, ⟦action⟧) {\n  if (action.⟦type⟧ === 'toggle') ⟦return⟧ !isOn\n  return isOn\n}\n\nconst [isOn, ⟦dispatch⟧] = useReducer(reducer, false)", extra: ['useState'] },
    line: { ask: "type이 'clear'인 주문을 보내는 한 줄을 써 보세요.", answer: "dispatch({ type: 'clear' })", hint: "________({ ____: 'clear' })" },
  },
  live: [
    {
      mission: '"빼기"를 눌러도 그대로입니다. `reducer`에 `down` 주문을 받는 줄을 써 보세요.',
      hint: down,
      code: app({ reducer: [up], buttons: all.slice(0, 2) }),
      solution: app({ reducer: [up, down], buttons: all.slice(0, 2) }),
      check: async ({ root, click }) => {
        await click('더하기')
        await click('더하기')
        await click('빼기')
        return number(root) === '1' || `두 번 더하고 한 번 빼면 1이어야 하는데 ${number(root)}입니다.`
      },
    },
    {
      mission: '`reset`을 처리하는 코드는 있는데 주문하는 버튼이 없습니다. "처음으로" 버튼을 만들어 주문을 보내 보세요.',
      hint: all[2],
      code: app({ reducer: [up, reset], buttons: [all[0], '{/* 여기에 "처음으로" 버튼 */}'] }),
      solution: app({ reducer: [up, reset], buttons: [all[0], all[2]] }),
      check: async ({ root, click }) => {
        await click('더하기')
        await click('더하기')
        await click('처음으로')
        return number(root) === '0' || "누르면 0이 되어야 합니다. dispatch({ type: 'reset' })을 써 보세요."
      },
    },
    {
      mission: '`useReducer`로 카운터를 만들어 보세요. `reducer` 안과, `count`와 `dispatch`를 만드는 줄을 씁니다. 0보다 작아지면 안 됩니다.',
      hint: `if (action.type === 'up') return count + 1\nif (action.type === 'down') return count > 0 ? count - 1 : 0\nif (action.type === 'reset') return 0\n\nconst [count, dispatch] = useReducer(reducer, 0)`,
      code: app({ reducer: ['// 여기에 up, down, reset'], hook: '// 여기에 useReducer\n  const count = 0\n  const dispatch = () => {}', buttons: all }),
      solution: app({ reducer: [up, "if (action.type === 'down') return count > 0 ? count - 1 : 0", reset], buttons: all }),
      check: async ({ root, code, click }) => {
        if (!/=\s*useReducer\(/.test(code)) return '먼저 const [count, dispatch] = useReducer(reducer, 0)을 써 보세요.'
        await click('빼기')
        if (number(root) !== '0') return '0에서 빼면 그대로 0이어야 합니다.'
        await click('더하기')
        await click('더하기')
        await click('더하기')
        await click('빼기')
        if (number(root) !== '2') return `세 번 더하고 한 번 빼면 2여야 하는데 ${number(root)}입니다.`
        await click('처음으로')
        return number(root) === '0' || '"처음으로"를 누르면 0이어야 합니다.'
      },
    },
  ],
}
