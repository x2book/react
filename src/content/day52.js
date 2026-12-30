const page = (hook) => `import { useFetch } from './useFetch.js'

function Foods() {
  const { data, isLoading, error } = useFetch('/api/foods')

  if (isLoading) return <p>음식을 불러오는 중...</p>
  if (error) return <p>{error}</p>
  return <ul>{data.map((food) => <li key={food.id}>{food.name}</li>)}</ul>
}

function Users() {
  ${hook}

  if (isLoading) return <p>사람을 불러오는 중...</p>
  if (error) return <p>{error}</p>
  return <ul>{data.map((user) => <li key={user.id}>{user.name}</li>)}</ul>
}

export default function App() {
  return (
    <>
      <Foods />
      <Users />
    </>
  )
}
`
const use = "const { data, isLoading, error } = useFetch('/api/users')"
const effect = `  useEffect(() => {
    let isOld = false
    setIsLoading(true)
    setError('')

    async function load() {
      try {
        const res = await fetch(url)
        if (!res.ok) throw new Error('불러오지 못했습니다')
        const json = await res.json()
        if (!isOld) setData(json)
      } catch (e) {
        if (!isOld) setError(e.message)
      } finally {
        if (!isOld) setIsLoading(false)
      }
    }
    load()

    return () => { isOld = true }
  }, [url])
`
const hook = ({ body = effect, last = '  return { data, isLoading, error }' } = {}) => `import { useEffect, useState } from 'react'

export function useFetch(url) {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

${body}
${last}
}
`
const files = (app, fetcher = hook()) => ({ 'App.jsx': app, 'useFetch.js': fetcher })
const both = async ({ count, text, wait }) => {
  await wait(120)
  return count('li') === 6 && text().includes('김밥') && text().includes('서연')
}

export default {
  day: 52,
  title: '불러오기 훅 만들기 (useFetch)',
  goal: '로딩, 오류, 늦은 답 처리를 한 번만 쓰고 계속 다시 씁니다.',
  docs: { title: '커스텀 Hook으로 로직 재사용하기', url: 'https://ko.react.dev/learn/reusing-logic-with-custom-hooks' },
  concepts: [
    {
      title: '화면마다 같은 코드를 쓰고 있었습니다',
      text: ['불러오는 화면마다 `data`, `isLoading`, `error`와 `useEffect`가 필요했습니다. 27일차처럼 훅으로 묶으면 쓰는 쪽은 한 줄이면 됩니다.', '`useFetch.js`는 화면이 없으므로 `.js` 파일로 만듭니다.'],
      demo: files(page(use).trimEnd(), hook().trimEnd()),
    },
    {
      title: '{ }로 불러오는 것과 그냥 불러오는 것',
      text: ['`export default`는 파일에 하나뿐이라 이름 그대로 불러옵니다. `default` 없이 `export function useFetch`로 내보내면 `import { useFetch }`처럼 중괄호로 불러옵니다.', '실제 회사 프로젝트에서는 TanStack Query 같은 도구가 이 일을 대신하기도 합니다. 원리는 같습니다.'],
    },
  ],
  cards: [
    { id: 'use_fetch', ask: 'useFetch로 음식을 불러와 세 가지를 꺼내려면?', formula: "const { ⟦data, isLoading, error⟧ } = ⟦useFetch⟧('/api/foods')", tip: '주소를 주고, 세 가지를 받는다.' },
    { id: 'named_import', ask: 'export function useFetch로 내보낸 것을 불러오려면?', formula: "import ⟦{ useFetch }⟧ from './useFetch.js'", tip: 'default가 없으면 중괄호.' },
  ],
  quiz: {
    pick: { ask: 'Foods와 Users가 각각 useFetch를 쓰면 data는?', options: ['둘이 같은 값을 나눠 쓴다', '각자 따로 갖는다', '하나만 동작한다'], answer: 1, why: '훅은 코드를 함께 쓰는 것이지 값을 함께 쓰는 것이 아닙니다.' },
    word: { ask: '이름으로 내보내고 불러오세요.', code: "⟦export⟧ function useTimer() { ... }\n\nimport ⟦{ useTimer }⟧ ⟦from⟧ './useTimer.js'", extra: ['useTimer', 'default'] },
    line: { ask: "useFetch에 '/api/users'를 주고 data만 꺼내는 한 줄을 써 보세요.", answer: "const { data } = useFetch('/api/users')", hint: "const { ____ } = ________('/api/users')" },
  },
  live: [
    {
      mission: '`Users`가 아직 훅을 쓰지 않습니다. `App.jsx`에서 임시 줄을 지우고 `/api/users`를 불러와 보세요.',
      hint: use,
      code: files(page("const { data, isLoading, error } = { isLoading: true }")),
      solution: files(page(use)),
      check: async (tools) => await both(tools) || "음식 셋과 사람 셋이 나와야 합니다. useFetch('/api/users')를 써 보세요.",
    },
    {
      mission: '훅이 아무것도 돌려주지 않아 오류가 납니다. `useFetch.js` 탭을 열고 마지막에 세 가지를 돌려주세요.',
      hint: 'return { data, isLoading, error }',
      code: files(page(use), hook({ last: '  // 여기에 돌려주는 코드' })),
      solution: files(page(use)),
      check: async (tools) => await both(tools) || 'useFetch의 마지막에 return { data, isLoading, error }를 써 보세요.',
    },
    {
      mission: '`useFetch.js`의 `useEffect`를 직접 써 보세요. 가져오기, 실패 안내, 로딩 끄기, 늦은 답 버리기가 들어갑니다. `url`이 바뀌면 다시 불러옵니다.',
      hint: effect.replace(/^ {2}/gm, '').trimEnd(),
      code: files(page(use), hook({ body: '  // 여기에 useEffect\n' })),
      solution: files(page(use)),
      check: async (tools) => {
        if (!tools.text().includes('불러오는 중')) return '처음에는 불러오는 중이 보여야 합니다.'
        if (!await both(tools)) return '음식 셋과 사람 셋이 나와야 합니다. setData와 setIsLoading(false)를 확인해 보세요.'
        const source = tools.files['useFetch.js']
        if (!/setError\((?!''\))/.test(source)) return '실패했을 때 setError로 안내를 넣어 보세요.'
        return /\[\s*url\s*\]/.test(source) || 'useEffect 끝에 [url]을 써 보세요.'
      },
    },
  ],
}
