export default {
  day: 1,
  title: '설치와 첫 실행',
  goal: '내 PC에 리액트를 설치하고 첫 화면을 띄웁니다.',
  recall: null,
  concepts: [
    {
      title: '리액트는 화면을 부품으로 나눠 만드는 도구입니다',
      blocks: [
        { t: 'p', text: '버튼, 메뉴, 상품 카드처럼 화면을 작은 부품으로 나눠 만들고 조립합니다. 이 부품을 `컴포넌트`라고 부릅니다.' },
        { t: 'p', text: '데이터가 바뀌면 리액트가 화면을 다시 맞춰 줍니다. "글자를 찾아서 바꿔라"를 일일이 쓰지 않아도 됩니다.' },
      ],
    },
    {
      title: '설치할 것은 세 가지입니다',
      blocks: [
        { t: 'list', items: ['`Node.js`: 내 PC에서 자바스크립트를 실행합니다. 설치하면 `npm`도 같이 들어옵니다.', '`VS Code`: 코드를 쓰는 편집기입니다.', '`Git`: 작업 내용을 저장하고 GitHub에 올립니다.'] },
        { t: 'p', text: '`npm`은 필요한 도구를 내려받고 실행하는 명령입니다. 앞으로 명령은 대부분 `npm`으로 시작합니다.' },
      ],
    },
    {
      title: '프로젝트는 명령 네 줄로 시작합니다',
      blocks: [
        { t: 'code', file: '터미널', code: 'npm create vite@latest my-first-app -- --template react\ncd my-first-app\nnpm install\nnpm run dev' },
        { t: 'p', text: '만들고(create), 받고(install), 켠다(dev) 순서입니다. `cd`는 방금 만든 폴더로 들어가는 명령입니다.' },
      ],
    },
  ],
  cards: [
    { id: 'd1_create', ask: 'Vite로 리액트 프로젝트를 새로 만드는 명령은?', formula: 'npm ⟦create vite@latest⟧ 앱이름 -- --template ⟦react⟧', tip: '새 앱을 create. 어떤 틀(template)? react.' },
    { id: 'd1_install', ask: '프로젝트에 필요한 파일을 내려받는 명령은?', formula: 'npm ⟦install⟧', tip: '처음 한 번. node_modules 폴더가 생깁니다.' },
    { id: 'd1_dev', ask: '개발용 화면을 켜는 명령은?', formula: 'npm run ⟦dev⟧', tip: '개발(development)의 앞 세 글자.' },
    { id: 'd1_build', ask: '배포할 파일을 만드는 명령은?', formula: 'npm run ⟦build⟧', tip: '남에게 보여 줄 완성품을 build. dist 폴더가 생깁니다.' },
  ],
  blanks: {
    word: { ask: '개발용 화면을 켭니다.', code: 'npm run ⟦dev⟧' },
    line: { ask: '필요한 파일을 내려받는 명령 한 줄을 쓰세요.', answer: 'npm install', hint: 'n__ i______' },
    full: { ask: 'my-app 이름으로 만들고, 폴더로 들어가서, 설치하고, 켜는 명령 네 줄을 쓰세요.', answer: 'npm create vite@latest my-app -- --template react\ncd my-app\nnpm install\nnpm run dev', hint: 'npm create ...\ncd ...\nnpm ...\nnpm run ...' },
  },
  live: {
    mission: '`<h1>` 안의 글자를 "안녕하세요, 저는 ○○입니다"로 바꿔 보세요.',
    code: `export default function App() {
  return <h1>안녕하세요, 리액트</h1>
}
`,
    solution: `export default function App() {
  return <h1>안녕하세요, 저는 김개발입니다</h1>
}
`,
    check: ({ root }) => {
      const text = root.querySelector('h1')?.textContent ?? ''
      return /저는\s*\S+입니다/.test(text) || '제목에 "저는 ○○입니다"가 아직 없습니다.'
    },
  },
  practice: {
    intro: 'Windows 기준입니다. 터미널은 VS Code에서 `Ctrl + 백틱(숫자 1 왼쪽 키)`으로 열고, 오른쪽 위 `+` 옆 화살표에서 `Command Prompt`를 고르세요. PowerShell은 보안 설정 때문에 npm이 막히는 경우가 있습니다.',
    steps: [
      { text: 'nodejs.org에서 LTS라고 적힌 버전을 설치합니다.', link: 'https://nodejs.org' },
      { text: 'VS Code를 설치합니다.', link: 'https://code.visualstudio.com' },
      { text: 'Git을 설치합니다. 설치 화면은 모두 기본값으로 두고, 끝나면 이름과 메일을 내 것으로 바꿔 한 번 등록합니다.', link: 'https://git-scm.com', cmd: 'git config --global user.name "내 이름"\ngit config --global user.email "내메일@example.com"' },
      { text: '버전을 확인합니다. Node.js는 20.19 이상 또는 22.12 이상이어야 합니다.', cmd: 'node -v\nnpm -v\ngit --version' },
      { text: '공부할 폴더를 VS Code로 열고 첫 프로젝트를 만듭니다. 끝의 --no-interactive는 추가 질문 없이 만들라는 뜻입니다.', cmd: 'npm create vite@latest my-first-app -- --template react --no-interactive\ncd my-first-app\nnpm install\nnpm run dev' },
      { text: '터미널에 나온 주소(보통 http://localhost:5173)를 Ctrl을 누른 채 클릭합니다. 화면이 보이면 성공입니다. 끌 때는 Ctrl + C입니다.' },
      { text: '이 학습 저장소(react-30days) 폴더를 새 창으로 열고 실습 화면을 켭니다.', cmd: 'npm install\nnpm run practice' },
      { text: 'practice/day01/App.jsx를 열어 주석에 적힌 할 일 두 가지를 하고 저장합니다.' },
    ],
  },
}
