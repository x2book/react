const app = ({ reducer, add, buttons }) => `import { useReducer, useState } from 'react'

function reducer(todos, action) {
${reducer.map((line) => `  ${line}`).join('\n')}
  return todos
}

export default function App() {
  const [todos, dispatch] = useReducer(reducer, [{ id: 1, text: '빨래', done: false }])
  const [text, setText] = useState('')

  function add(e) {
    e.preventDefault()
    ${add}
    setText('')
  }

  return (
    <>
      <form onSubmit={add}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button>추가</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text} {todo.done ? '(끝)' : ''}
${buttons.map((line) => `            ${line}`).join('\n')}
          </li>
        ))}
      </ul>
    </>
  )
}
`
const onAdd = "if (action.type === 'add') return [...todos, { id: action.id, text: action.text, done: false }]"
const onToggle = "if (action.type === 'toggle') return todos.map((todo) => (todo.id === action.id ? { ...todo, done: !todo.done } : todo))"
const onRemove = "if (action.type === 'remove') return todos.filter((todo) => todo.id !== action.id)"
const send = "dispatch({ type: 'add', id: Date.now(), text })"
const toggle = "<button onClick={() => dispatch({ type: 'toggle', id: todo.id })}>바꾸기</button>"
const remove = "<button onClick={() => dispatch({ type: 'remove', id: todo.id })}>지우기</button>"
const done = { reducer: [onAdd, onToggle, onRemove], add: send, buttons: [toggle, remove] }

export default {
  day: 54,
  title: '주문서에 값 담기',
  goal: '무엇을, 누구에게 할지 함께 보냅니다.',
  docs: { title: 'useReducer', url: 'https://ko.react.dev/reference/react/useReducer' },
  concepts: [
    {
      title: '주문서에는 type 말고 다른 것도 담을 수 있습니다',
      text: ['"지워"만으로는 무엇을 지울지 모릅니다. `{ type: \'remove\', id: 3 }`처럼 필요한 값을 함께 담고, `reducer`에서 `action.id`로 꺼냅니다.'],
      demo: app(done).trimEnd(),
    },
    {
      title: '추가, 고치기, 지우기는 이미 배운 것입니다',
      text: ['추가는 `...`, 고치기는 `map`, 지우기는 `filter`입니다. 자리만 `reducer`로 옮겼습니다.', '새 id를 만드는 `Date.now()`는 `reducer`가 아니라 주문하는 쪽에서 만듭니다. `reducer`는 같은 것을 주면 늘 같은 답을 내야 합니다.'],
    },
  ],
  cards: [
    { id: 'dispatch_value', ask: 'id가 3인 것을 지우라고 주문하려면?', formula: "dispatch({ type: 'remove', ⟦id: 3⟧ })", tip: 'type과 필요한 값을 함께.' },
    { id: 'reducer_remove', ask: 'reducer에서 주문받은 id를 빼고 돌려주려면?', formula: 'return todos.filter((todo) => todo.id !== ⟦action.id⟧)', tip: '주문서의 값은 action에서 꺼낸다.' },
  ],
  quiz: {
    pick: { ask: "dispatch({ type: 'rename', name: '민지' })에서 이름을 꺼내는 코드는?", options: ['type.name', 'action.name', 'dispatch.name'], answer: 1, why: '보낸 묶음이 통째로 action에 들어옵니다.' },
    word: { ask: '메모를 추가하는 reducer를 완성하세요.', code: "if (action.⟦type⟧ === 'add') {\n  return [⟦...memos⟧, { id: ⟦action.id⟧, text: ⟦action.text⟧ }]\n}", extra: ['memos', 'dispatch'] },
    line: { ask: "type은 'toggle', id는 item.id인 주문을 보내는 한 줄을 써 보세요.", answer: "dispatch({ type: 'toggle', id: item.id })", hint: "________({ type: 'toggle', __: item.__ })" },
  },
  live: [
    {
      mission: '"지우기"를 눌러도 지워지지 않습니다. 주문서에 `id`가 빠졌습니다. 버튼을 고쳐 보세요.',
      hint: "dispatch({ type: 'remove', id: todo.id })",
      code: app({ ...done, buttons: [toggle, "<button onClick={() => dispatch({ type: 'remove' })}>지우기</button>"] }),
      solution: app(done),
      check: async ({ text, count, type, click }) => {
        await type('청소')
        await click('추가')
        await click('지우기', 0)
        return (count('li') === 1 && text().includes('청소')) || '빨래를 지우면 청소만 남아야 합니다. 주문서에 id: todo.id를 넣어 보세요.'
      },
    },
    {
      mission: '"바꾸기" 주문은 가는데 `reducer`가 받지 않습니다. 누른 할 일의 `done`만 뒤집어 돌려주는 줄을 써 보세요.',
      hint: onToggle,
      code: app({ ...done, reducer: [onAdd, '// 여기에 toggle', onRemove] }),
      solution: app(done),
      check: async ({ root, type, click }) => {
        await type('청소')
        await click('추가')
        await click('바꾸기', 1)
        const [one, two] = [...root.querySelectorAll('li')].map((li) => li.textContent)
        return (!one.includes('(끝)') && Boolean(two?.includes('청소 (끝)'))) || '두 번째를 바꾸면 "청소 (끝)"이 나와야 합니다. map과 action.id를 써 보세요.'
      },
    },
    {
      mission: '`reducer` 안의 세 가지와 추가 주문을 모두 직접 써 보세요. 추가 주문에는 새 id와 글자를 담습니다.',
      hint: `${done.reducer.join('\n')}\n\n${send}`,
      code: app({ ...done, reducer: ['// 여기에 add, toggle, remove'], add: '// 여기에 추가 주문' }),
      solution: app(done),
      check: async ({ text, count, type, click }) => {
        await type('청소')
        await click('추가')
        if (count('li') !== 2 || !text().includes('청소')) return '추가하면 두 줄이 되어야 합니다. 주문서의 text를 action.text로 꺼내세요.'
        await click('바꾸기', 1)
        if (!text().includes('청소 (끝)')) return '"바꾸기"를 누르면 (끝)이 붙어야 합니다.'
        await click('지우기', 0)
        return (count('li') === 1 && text().includes('청소')) || '"지우기"를 누른 것만 사라져야 합니다.'
      },
    },
  ],
}
