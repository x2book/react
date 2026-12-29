# React 30일

설치부터 배포까지, 하루 5단계로 익히는 리액트 학습 사이트입니다. 지금은 1주차(1~7일)가 들어 있습니다.

## 실행하기

Node.js 20.19 이상 또는 22.12 이상이 필요합니다. Windows에서는 PowerShell 대신 명령 프롬프트(cmd)를 쓰면 npm이 막히지 않습니다.

```
npm install
npm run dev
```

| 명령 | 하는 일 |
|---|---|
| `npm run dev` | 학습 사이트 켜기 (http://localhost:5173) |
| `npm run practice` | 실습 화면 켜기 (http://localhost:5174). 내 코드와 정답을 바꿔 가며 볼 수 있음 |
| `npm run build` | 배포용 파일 만들기 (`dist`) |
| `npm run lint` | 코드 검사 |

1일차에서 만드는 `my-first-app`도 5173 주소를 씁니다. 학습 사이트와 함께 켜면 나중에 켠 쪽은 5174처럼 다음 번호로 열리니 터미널에 나온 주소를 확인하세요.

## 폴더

```
react-30days/
├─ src/
│  ├─ content/     일차별 학습 내용 (day01.js ~)
│  ├─ components/  화면 부품
│  ├─ pages/       홈, 하루 학습, 복습, 문법 사전
│  ├─ lib/         진도 저장, 복습 주기, 코드 실행, 답 비교
│  └─ styles/      CSS
├─ practice/       실습 시작 코드. 여기를 고칩니다
└─ answers/        정답 코드
```

## GitHub에 올리기

GitHub에서 빈 저장소를 만든 뒤 실행합니다. 주소는 내 저장소 주소로 바꿉니다.

```
git init -b main
git add .
git commit -m "React 30일 1주차"
git remote add origin https://github.com/아이디/react-30days.git
git push -u origin main
```

## 인터넷 주소로 열기 (GitHub Pages)

1. 저장소의 Settings > Pages에서 Source를 `GitHub Actions`로 바꿉니다.
2. `main`에 push하면 `.github/workflows/deploy.yml`이 자동으로 배포합니다. Source를 바꾸기 전에 올렸다면 Actions 탭에서 다시 실행하세요.

## 일차 추가하기

1. `src/content/day08.js`를 `day07.js`와 같은 모양으로 만듭니다.
2. `src/content/index.js`의 `days` 배열에 넣고, `weeks`의 제목을 확인합니다.
3. `practice/day08/App.jsx`와 `answers/day08/App.jsx`를 만듭니다.

외울 부분은 `⟦ ⟧`로 감쌉니다. 복습 주기는 `src/lib/progress.jsx`의 `INTERVALS`에서 바꿉니다.
