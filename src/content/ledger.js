// 58~60일차가 함께 만드는 가계부 앱입니다. 넘긴 부분만 바꿔서 미션을 만듭니다.
const lines = (list, space) => list.filter((line) => line !== null).map((line) => ' '.repeat(space) + line).join('\n')

export const parts = {
  onAdd: "if (action.type === 'add') return [...list, action.item]",
  onRemove: "if (action.type === 'remove') return list.filter((item) => item.id !== action.id)",
  onClear: "if (action.type === 'clear') return []",
  guard: "if (form.title.trim() === '' || amount <= 0) return",
  send: "dispatch({ type: 'add', item: { ...form, amount, id: Date.now() } })",
  row: "{item.title} {item.kind === '수입' ? '+' : '-'}{item.amount}원",
  total: "const total = list.reduce((sum, item) => (item.kind === '수입' ? sum + item.amount : sum - item.amount), 0)",
  shown: "const shown = tab === '전체' ? list : list.filter((item) => item.kind === tab)",
  remove: "<button onClick={() => dispatch({ type: 'remove', id: item.id })}>지우기</button>",
  clear: "<button disabled={list.length === 0} onClick={() => dispatch({ type: 'clear' })}>모두 지우기</button>",
  save: ['useEffect(() => {', "  localStorage.setItem('ledger', JSON.stringify(list))", '}, [list])'],
  load: ['function load() {', "  return JSON.parse(localStorage.getItem('ledger') ?? '[]')", '}'],
  init: 'const [list, dispatch] = useReducer(reducer, null, load)',
}

export function ledger({ hooks = 'useReducer, useState', reducer, load, init = 'const [list, dispatch] = useReducer(reducer, [])', guard = parts.guard, send = parts.send, row = parts.row, total, shown, save, remove, clear }) {
  return `import { ${hooks} } from 'react'

const blank = { title: '', amount: '', kind: '지출' }

function reducer(list, action) {
${lines(reducer, 2)}
  return list
}
${load ? `\n${lines(load, 0)}\n` : ''}
export default function App() {
  ${init}
  const [form, setForm] = useState(blank)
${lines([shown === undefined ? null : "const [tab, setTab] = useState('전체')", shown ?? null, total ?? null], 2)}
${save ? `\n${lines(save, 2)}\n` : ''}
  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function submit(e) {
    e.preventDefault()
    const amount = Number(form.amount)
    ${guard}
    ${send}
    setForm(blank)
  }

  return (
    <>
${total === undefined ? '' : '      <h2>잔액 {total}원</h2>\n'}      <form onSubmit={submit}>
        <input name="title" placeholder="내용" value={form.title} onChange={change} />
        <input name="amount" type="number" placeholder="금액" value={form.amount} onChange={change} />
        <select name="kind" value={form.kind} onChange={change}>
          <option value="지출">지출</option>
          <option value="수입">수입</option>
        </select>
        <button>기록</button>
      </form>
${shown === undefined ? '' : `      <p>
        {['전체', '수입', '지출'].map((name) => (
          <button key={name} disabled={tab === name} onClick={() => setTab(name)}>{name} 보기</button>
        ))}
      </p>
`}      <ul>
        {${shown === undefined ? 'list' : 'shown'}.map((item) => (
          <li key={item.id}>
            ${row}${remove === undefined ? '' : `\n            ${remove}`}
          </li>
        ))}
      </ul>${clear === undefined ? '' : `\n      ${clear}`}
    </>
  )
}
`.replace(/\n{3,}/g, '\n\n').replace('useState(blank)\n\n\n', 'useState(blank)\n\n')
}

// 채점에서 한 건을 적습니다.
export async function write({ type, pick, click }, title, amount, kind) {
  await type(title, 0)
  await type(amount, 1)
  await pick(kind)
  await click('기록')
}
