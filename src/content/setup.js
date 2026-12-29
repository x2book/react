// 수업과 별개로, 필요할 때 찾아보는 설치·배포 안내입니다.
export const setupSections = [
  {
    id: 'need',
    title: '설치할 것',
    text: ['수업은 이 사이트에서 다 할 수 있어 설치가 필요 없습니다. 내 PC에서 직접 앱을 만들고 싶을 때만 설치하세요. Windows 기준입니다.'],
    links: [
      { name: 'Node.js', url: 'https://nodejs.org', desc: 'LTS라고 적힌 버전. 리액트를 실행합니다. 20.19 이상 또는 22.12 이상이 필요합니다.' },
      { name: 'VS Code', url: 'https://code.visualstudio.com', desc: '코드를 쓰는 편집기입니다.' },
      { name: 'Git', url: 'https://git-scm.com', desc: '명령어로 GitHub에 올릴 때 필요합니다. 웹으로 올리면 없어도 됩니다.' },
    ],
    after: '설치가 됐는지 확인하는 명령입니다. 버전 숫자가 나오면 됩니다.',
    code: 'node -v\nnpm -v\ngit --version',
  },
  {
    id: 'new',
    title: '새 리액트 앱 만들기',
    text: ['만들 폴더의 탐색기 주소창에 `cmd`를 치고 Enter를 누르면 명령 프롬프트가 열립니다. 한 줄씩 실행합니다.'],
    code: 'npm create vite@latest my-app -- --template react --no-interactive\ncd my-app\nnpm install\nnpm run dev',
    after: '터미널에 나온 주소(보통 http://localhost:5173)를 열면 화면이 보입니다. 끌 때는 Ctrl + C입니다.',
  },
  {
    id: 'folder',
    title: '폴더에 있는 것',
    text: ['고칠 파일은 거의 `src/App.jsx`입니다.'],
    tree: [
      ['src/App.jsx', '화면을 만드는 곳. 수업에서 쓰는 코드가 여기에 들어갑니다'],
      ['src/main.jsx', '리액트를 켜는 스위치. 고칠 일이 거의 없습니다'],
      ['index.html', '브라우저가 처음 여는 파일'],
      ['package.json', '명령과 설치 목록'],
      ['node_modules', '내려받은 도구. 열지도, 올리지도 않습니다'],
      ['dist', '배포용으로 만들어진 결과'],
    ],
  },
  {
    id: 'practice',
    title: '내 PC에서 실습하기 (선택)',
    text: ['이 학습 저장소에는 파일로 하는 실습 7개가 들어 있습니다. 저장소 폴더에서 실행하고, `practice` 폴더의 코드를 고치면 됩니다. 정답 화면과 바꿔 가며 볼 수 있습니다.'],
    code: 'npm install\nnpm run practice',
    tree: [
      ['실습 1', '글자 바꾸기'], ['실습 2', '파일 나누기'], ['실습 3', '소개 카드. Day 4까지 배운 뒤'], ['실습 4', '점심 메뉴. Day 6까지 배운 뒤'],
      ['실습 5', '상품 카드. Day 9까지 배운 뒤'], ['실습 6', '할 일 목록. Day 12까지 배운 뒤'], ['실습 7', '명함 앱. Day 13까지 배운 뒤'],
    ],
  },
  {
    id: 'upload',
    title: 'GitHub에 올리기',
    text: [
      '웹으로 올릴 때는 저장소의 `Add file > Upload files`에 폴더 안의 내용을 끌어다 놓습니다. `node_modules`와 `dist`는 빼고 올립니다.',
      '명령어로 올릴 때는 `package.json`이 있는 폴더에서 실행합니다. 주소는 내 저장소로 바꿉니다.',
    ],
    code: 'git init\ngit add .\ngit commit -m "첫 저장"\ngit branch -M main\ngit remote add origin https://github.com/아이디/저장소.git\ngit push -u origin main',
    after: '두 번째부터는 git add . / git commit -m "메모" / git push 세 줄만 하면 됩니다.',
  },
  {
    id: 'deploy',
    title: '인터넷 주소로 열기',
    text: ['이 저장소는 GitHub Pages로 배포되게 준비되어 있습니다.'],
    steps: ['저장소의 Settings > Pages에서 Source를 GitHub Actions로 바꿉니다.', 'main에 올리면 자동으로 배포됩니다. Actions 탭에서 초록색 체크를 확인합니다.', 'https://아이디.github.io/저장소/ 로 접속합니다.'],
  },
  {
    id: 'trouble',
    title: '안 될 때',
    tree: [
      ['npm이 막힘', 'PowerShell 대신 명령 프롬프트(cmd)를 쓰세요'],
      ['Actions가 안 돎', '저장소 첫 화면에 .github 폴더가 있는지, 브랜치가 main인지 확인하세요'],
      ['Pages를 못 켬', '무료 요금제는 공개 저장소만 됩니다'],
      ['404가 나옴', '초록색 체크를 확인하고 몇 분 뒤 Ctrl + F5를 누르세요'],
      ['하얀 화면', 'Pages의 Source가 GitHub Actions인지 확인하세요'],
      ['tar 파일이 받아짐', '배포용 묶음이라 필요 없습니다. 주소로 접속하세요'],
    ],
  },
]
