const app = ({ form = '<form onSubmit={submit}>', body, error = '{error && <p>{error}</p>}' }) => `import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [members, setMembers] = useState([])

  function submit(e) {
${body.map((line) => `    ${line}`).join('\n')}
  }

  return (
    <>
      ${form}
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <button>가입</button>
      </form>
      ${error}
      <p>회원 {members.length}명: {members.join(', ')}</p>
    </>
  )
}
`
const stop = 'e.preventDefault()'
const guard = "if (name.trim() === '') return setError('이름을 써 주세요')"
const save = ['setMembers([...members, name])', "setName('')", "setError('')"]

export default {
  day: 35,
  title: '폼 보내기와 검사하기',
  goal: 'Enter로도 보내지게 하고, 빈칸이면 알려 줍니다.',
  docs: { title: '공통 컴포넌트', url: 'https://ko.react.dev/reference/react-dom/components/common' },
  concepts: [
    {
      title: 'form으로 감싸면 Enter로도 보낼 수 있습니다',
      text: ['버튼의 `onClick` 대신 `<form>`의 `onSubmit`을 씁니다. 버튼을 누르거나 입력창에서 Enter를 치면 실행됩니다. 아래에서 빈칸으로도 보내 보세요.'],
      demo: app({ body: [stop, guard, ...save] }).trimEnd(),
    },
    {
      title: 'e.preventDefault()가 맨 앞에 옵니다',
      text: ['브라우저는 폼을 보내면 페이지를 새로고침합니다. `e.preventDefault()`는 "그 행동은 하지 마"라는 뜻입니다. 빼먹으면 쓴 내용이 모두 사라집니다.', '`name.trim()`은 앞뒤 빈칸을 잘라 냅니다. 띄어쓰기만 친 것도 빈칸으로 볼 수 있습니다.'],
    },
  ],
  cards: [
    { id: 'form_submit', ask: '버튼이나 Enter로 보내면 submit을 실행하려면?', formula: '<form ⟦onSubmit={submit}⟧>', tip: '버튼이 아니라 form에 붙인다.' },
    { id: 'prevent_default', ask: '폼을 보낼 때 새로고침을 막으려면?', formula: 'function submit(e) {\n  ⟦e.preventDefault()⟧\n}', tip: '브라우저의 원래 행동 막기. 맨 윗줄.' },
    { id: 'trim_guard', ask: '빈칸이면 안내만 하고 멈추려면?', formula: "if (name⟦.trim() === ''⟧) ⟦return⟧ setError('이름을 써 주세요')", tip: '문제가 있으면 먼저 돌려보내기.' },
  ],
  quiz: {
    pick: { ask: "'  '.trim()의 결과는?", options: ["'  '", "''", '오류'], answer: 1, why: '앞뒤 빈칸을 자르면 아무것도 남지 않습니다.' },
    word: { ask: '폼을 완성하세요.', code: 'function submit(⟦e⟧) {\n  e.⟦preventDefault⟧()\n  save()\n}\n\n<form ⟦onSubmit⟧={submit}>', extra: ['onClick'] },
    line: { ask: '폼을 보낼 때 새로고침을 막는 한 줄을 써 보세요.', answer: 'e.preventDefault()', hint: 'e.______________()' },
  },
  live: [
    {
      mission: '"가입"을 누르면 페이지가 새로고침됩니다. `submit` 맨 윗줄에 막는 코드를 써 보세요.',
      hint: stop,
      code: app({ body: save }),
      solution: app({ body: [stop, ...save] }),
      check: async ({ text, type, click, reloads }) => {
        await type('민지')
        await click('가입')
        if (reloads() > 0) return '아직 새로고침됩니다. submit의 맨 윗줄에 e.preventDefault()를 써 보세요.'
        return text().includes('회원 1명: 민지') || '가입하면 회원이 1명이 되어야 합니다.'
      },
    },
    {
      mission: '빈칸으로도 가입됩니다. `e.preventDefault()` 다음 줄에, 빈칸이면 안내를 넣고 멈추는 코드를 써 보세요.',
      hint: guard,
      code: app({ body: [stop, ...save] }),
      solution: app({ body: [stop, guard, ...save] }),
      check: async ({ text, type, click }) => {
        await type('   ')
        await click('가입')
        if (!text().includes('회원 0명')) return '띄어쓰기만 쳤을 때도 가입되면 안 됩니다. name.trim()을 비교해 보세요.'
        if (!/써|입력|이름을/.test(text())) return "setError('이름을 써 주세요')로 안내를 넣어 보세요."
        await type('민지')
        await click('가입')
        return text().includes('회원 1명: 민지') || '이름을 쓰면 가입되어야 합니다.'
      },
    },
    {
      mission: '`submit`을 처음부터 써 보세요. 새로고침 막기, 빈칸 검사, 회원 추가, 입력창 비우기, 안내 지우기 순서입니다.',
      hint: [stop, guard, ...save].join('\n'),
      code: app({ body: ['// 여기에 폼을 보내는 코드'] }),
      solution: app({ body: [stop, guard, ...save] }),
      check: async ({ root, text, type, click, reloads }) => {
        await click('가입')
        if (reloads() > 0) return '먼저 새로고침을 막아야 합니다.'
        if (!text().includes('회원 0명') || root.querySelectorAll('p').length < 2) return '빈칸이면 setError로 안내를 넣고 멈춰야 합니다.'
        await type('준호')
        await click('가입')
        if (!text().includes('회원 1명: 준호')) return '이름을 쓰고 가입하면 회원에 추가되어야 합니다.'
        if (root.querySelector('input').value !== '') return "가입한 뒤 setName('')으로 입력창을 비워 보세요."
        return root.querySelectorAll('p').length === 1 || "가입한 뒤 setError('')로 안내를 지워 보세요."
      },
    },
  ],
}
