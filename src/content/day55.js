const app = ({ make = 'const UserContext = createContext(null)', read, wrap = ['<UserContext value={name}>', '</UserContext>'] }) => `import { createContext, useContext, useState } from 'react'

${make}

function Hello() {
  ${read}
  return <h2>{name}님, 안녕하세요</h2>
}

function Page() {
  return (
    <div className="card">
      <Hello />
    </div>
  )
}

export default function App() {
  const [name, setName] = useState('민지')

  return (
    ${wrap[0]}
      <button onClick={() => setName('준호')}>준호로 바꾸기</button>
      <Page />
    ${wrap[1]}
  )
}
`
const read = 'const name = useContext(UserContext)'

export default {
  day: 55,
  title: '멀리 있는 컴포넌트에 값 주기 (Context)',
  goal: '중간을 거치지 않고 필요한 곳에서 바로 꺼내 씁니다.',
  docs: { title: 'Context를 사용해 데이터를 깊게 전달하기', url: 'https://ko.react.dev/learn/passing-data-deeply-with-context' },
  concepts: [
    {
      title: 'props로만 넘기면 중간도 받아야 합니다',
      text: ['`App`의 이름을 `Hello`가 쓰려면, 쓰지도 않는 `Page`까지 props로 받아 넘겨야 합니다. 층이 깊어지면 번거롭습니다.', 'Context는 방송과 같습니다. 위에서 틀어 두면, 아래에 있는 누구나 바로 들을 수 있습니다. 아래의 `Page`는 이름을 모릅니다.'],
      demo: app({ read }).trimEnd(),
    },
    {
      title: '만들고, 감싸고, 꺼냅니다',
      text: ['`createContext`로 만들고, 값을 줄 범위를 `<UserContext value={...}>`로 감싸고, 쓰는 곳에서 `useContext`로 꺼냅니다.', 'React 18까지는 `<UserContext.Provider value={...}>`라고 썼습니다. 오래된 코드에서 보이면 같은 뜻입니다.', '바로 아래로만 넘기는 값은 그냥 props가 낫습니다. 로그인한 사람, 화면 색처럼 여러 곳에서 쓰는 값에 쓰세요.'],
    },
  ],
  cards: [
    { id: 'create_context', ask: 'Context를 만들려면?', formula: 'const UserContext = ⟦createContext(null)⟧', tip: '컴포넌트 밖에서 한 번.' },
    { id: 'context_value', ask: '아래에 있는 모두에게 user를 주려면?', formula: '<⟦UserContext value={user}⟧>\n  <Page />\n</⟦UserContext⟧>', tip: '줄 범위를 감싼다.' },
    { id: 'use_context', ask: '아래에서 그 값을 꺼내려면?', formula: 'const user = ⟦useContext(UserContext)⟧', tip: '멀리 있어도 바로 꺼낸다.' },
  ],
  quiz: {
    pick: { ask: 'Context를 쓰기 좋은 값은?', options: ['바로 아래 버튼의 글자', '여러 화면에서 쓰는 로그인한 사람', '입력창 하나에 쓰는 글자'], answer: 1, why: '가까운 곳이나 한 곳에서만 쓰면 props나 useState가 더 쉽습니다.' },
    word: { ask: '만들고, 주고, 꺼내세요.', code: "const ThemeContext = ⟦createContext⟧('light')\n\n<ThemeContext ⟦value⟧={theme}>\n  <Page />\n</ThemeContext>\n\nconst theme = ⟦useContext⟧(ThemeContext)", extra: ['useState', 'name'] },
    line: { ask: 'ThemeContext에서 값을 꺼내 theme에 담는 한 줄을 써 보세요.', answer: 'const theme = useContext(ThemeContext)', hint: 'const theme = __________(____________)' },
  },
  live: [
    {
      mission: '`Hello`가 이름을 모릅니다. `const name = \'손님\'`을 지우고 `UserContext`에서 꺼내 보세요.',
      hint: read,
      code: app({ read: "const name = '손님'" }),
      solution: app({ read }),
      check: async ({ text, click }) => {
        if (!text().includes('민지님')) return '"민지님"이 나와야 합니다. useContext(UserContext)를 써 보세요.'
        await click('준호로')
        return text().includes('준호님') || '이름을 바꾸면 함께 바뀌어야 합니다.'
      },
    },
    {
      mission: '이번에는 꺼내기만 하고 주는 사람이 없습니다. `App`의 `<>`와 `</>`를 `UserContext`로 바꾸고 `name`을 값으로 주세요.',
      hint: '<UserContext value={name}>\n</UserContext>',
      code: app({ read, wrap: ['<>', '</>'] }),
      solution: app({ read }),
      check: async ({ text, click }) => {
        if (!text().includes('민지님')) return '<UserContext value={name}>로 감싸 보세요. 닫는 태그도 바꿔야 합니다.'
        await click('준호로')
        return text().includes('준호님') || 'value에 글자가 아니라 {name}을 넣어 보세요.'
      },
    },
    {
      mission: '세 단계를 모두 직접 해 보세요. 만들고, 감싸고, 꺼냅니다. `Page`는 고치지 않습니다.',
      hint: `const UserContext = createContext(null)\n\n${read}\n\n<UserContext value={name}>\n</UserContext>`,
      code: app({ make: '// 1. 여기에 Context 만들기', read: "// 3. 여기에서 꺼내기\n  const name = '손님'", wrap: ['<>', '</>'] }),
      solution: app({ read }),
      check: async ({ text, code, click }) => {
        if (!code.includes('createContext(')) return '먼저 createContext로 만들어 보세요.'
        if (/<Page\s+\w/.test(code)) return 'Page에 props를 넘기지 말고 Context를 써 보세요.'
        if (!text().includes('민지님')) return `"민지님"이 나와야 합니다. 지금 화면: ${text()}`
        await click('준호로')
        return text().includes('준호님') || '이름을 바꾸면 함께 바뀌어야 합니다.'
      },
    },
  ],
}
