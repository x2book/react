export default {
  day: 2,
  title: '폴더 구조와 화면이 뜨는 순서',
  goal: '어떤 파일이 무슨 일을 하는지 알고, 파일을 나눠 불러옵니다.',
  concepts: [
    {
      title: '자주 여는 파일은 몇 개뿐입니다',
      blocks: [
        { t: 'tree', items: [
          ['my-first-app/', ''],
          ['  index.html', '브라우저가 처음 여는 파일. 빈 상자 <div id="root">가 있음'],
          ['  package.json', '명령과 설치 목록'],
          ['  vite.config.js', 'Vite 설정'],
          ['  node_modules/', '내려받은 도구. 열지도, git에 올리지도 않음'],
          ['  public/', '주소로 바로 여는 파일(파비콘 등)'],
          ['  src/', '내가 작업하는 곳'],
          ['    main.jsx', '리액트를 켜는 스위치. 거의 안 고침'],
          ['    App.jsx', '첫 화면. 여기서부터 시작'],
        ] },
      ],
    },
    {
      title: '화면은 index.html → main.jsx → App.jsx 순서로 뜹니다',
      blocks: [
        { t: 'code', file: 'src/main.jsx', code: "import { createRoot } from 'react-dom/client'\nimport App from './App.jsx'\n\ncreateRoot(document.getElementById('root')).render(<App />)" },
        { t: 'p', text: '`root`라는 빈 상자를 찾아서(`getElementById`) 그 안에 `App`을 그립니다(`render`). 실제 파일에는 실수를 찾아 주는 `StrictMode`가 바깥에 하나 더 있습니다.' },
      ],
    },
    {
      title: '내보내야 불러올 수 있습니다',
      blocks: [
        { t: 'code', file: 'Hello.jsx', code: 'export default function Hello() {\n  return <p>반갑습니다</p>\n}' },
        { t: 'code', file: 'App.jsx', code: "import Hello from './Hello.jsx'\n\nexport default function App() {\n  return <Hello />\n}" },
        { t: 'p', text: '`./`는 "지금 이 파일과 같은 폴더"라는 뜻입니다. 빼먹으면 파일을 찾지 못합니다.' },
      ],
    },
  ],
  cards: [
    { id: 'd2_export', ask: '컴포넌트를 다른 파일에서 쓸 수 있게 내보내는 문법은?', formula: '⟦export default⟧ function App() { ... }', tip: '파일의 대표 하나(default)를 내보낸다(export).' },
    { id: 'd2_import', ask: '같은 폴더의 Hello.jsx를 불러오는 한 줄은?', formula: "⟦import⟧ Hello ⟦from⟧ '⟦./⟧Hello.jsx'", tip: '누구를 import, 어디서 from. 같은 폴더는 ./' },
    { id: 'd2_root', ask: 'main.jsx에서 화면을 그리는 문법은?', formula: "⟦createRoot⟧(document.getElementById('root')).⟦render⟧(<App />)", tip: '뿌리(root)를 만들고, 그린다(render).' },
  ],
  blanks: {
    word: { ask: 'App을 다른 파일에서 쓸 수 있게 내보냅니다.', code: 'export ⟦default⟧ function App() {\n  return <h1>안녕</h1>\n}' },
    line: { ask: '같은 폴더의 Header.jsx에서 Header를 불러오는 한 줄을 쓰세요.', answer: "import Header from './Header.jsx'", hint: "import ______ from './______.jsx'" },
    full: { ask: 'Hello.jsx에서 Hello를 불러와서 화면에 보여 주는 App.jsx 전체를 쓰세요.', answer: "import Hello from './Hello.jsx'\n\nexport default function App() {\n  return <Hello />\n}", hint: "import ...\n\nexport default function ...() {\n  return ...\n}" },
  },
  live: {
    mission: '화면이 안 나옵니다. 한 단어 묶음이 빠졌기 때문입니다. `App`을 내보내서 화면을 살려 보세요.',
    code: `function App() {
  return <h1>화면이 떴습니다</h1>
}
`,
    solution: `export default function App() {
  return <h1>화면이 떴습니다</h1>
}
`,
    check: ({ root }) => Boolean(root.querySelector('h1')) || '아직 화면이 비어 있습니다.',
  },
  practice: {
    intro: '`npm run practice`로 실습 화면을 켜고 위쪽에서 2일을 고르세요.',
    steps: [
      { text: '1일차에 만든 my-first-app에서 index.html, main.jsx, App.jsx를 차례로 열어 봅니다.' },
      { text: '실습 화면을 켭니다.', cmd: 'npm run practice' },
      { text: 'practice/day02 폴더에 Welcome.jsx 파일을 새로 만듭니다.' },
      { text: 'App.jsx에서 Welcome을 불러와 화면에 넣습니다.' },
      { text: "일부러 './'를 지워 보고 오류 문구를 읽은 뒤 되돌립니다." },
    ],
  },
}
