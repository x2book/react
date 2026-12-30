const app = (body) => `import { useEffect, useState } from 'react'

export default function App() {
  const [word, setWord] = useState('')
  const [products, setProducts] = useState([])

  useEffect(() => {
${body.map((line) => `    ${line}`).join('\n')}
  }, [word])

  return (
    <>
      <input placeholder="상품 찾기" value={word} onChange={(e) => setWord(e.target.value)} />
      <ul>
        {products.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
      {products.length === 0 && <p>결과가 없습니다</p>}
    </>
  )
}
`
const url = "'/api/products?q=' + encodeURIComponent(word)"
const get = (address) => [`fetch(${address})`, '  .then((res) => res.json())', '  .then((data) => {', '    if (isOld) return', '    setProducts(data)', '  })']
const delayed = ['const timer = setTimeout(() => {', ...get(url).map((line) => `  ${line}`), '}, 500)']
const now = ['let isOld = false', ...get(url), 'return () => { isOld = true }']
const full = ['let isOld = false', ...delayed, 'return () => {', '  isOld = true', '  clearTimeout(timer)', '}']
const asked = (requests) => requests.map((address) => decodeURIComponent(address.split('q=')[1] ?? ''))

export default {
  day: 51,
  title: '연습: 자동 검색',
  goal: '타자를 멈추면 서버에 물어보는 검색창을 만듭니다.',
  concepts: [
    {
      title: '글자마다 물어보면 서버가 힘듭니다',
      text: ['"키보드"를 치는 동안 여러 번 물어볼 필요가 없습니다. 0.5초 동안 글자가 바뀌지 않을 때만 물어봅니다. 이것을 디바운스(debounce)라고 합니다.', '새 문법은 없습니다. `setTimeout`으로 미루고, 글자가 또 바뀌면 뒷정리에서 취소합니다.'],
      demo: app(full).trimEnd(),
    },
    {
      title: '주소의 ?q= 뒤에 찾을 글자를 붙입니다',
      text: ['`encodeURIComponent`는 `&`나 띄어쓰기처럼 주소에 그대로 쓰면 안 되는 글자를 바꿔 줍니다. 사용자가 쓴 글자를 주소에 붙일 때는 늘 감싸세요.'],
    },
  ],
  cards: [
    { id: 'debounce', ask: '타자를 멈춘 뒤에만 실행하려면?', formula: 'useEffect(() => {\n  const timer = ⟦setTimeout⟧(찾기, 500)\n  return () => ⟦clearTimeout(timer)⟧\n}, [word])', tip: '미뤄 두고, 또 바뀌면 취소.' },
    { id: 'encode_uri', ask: '사용자가 쓴 글자를 주소에 붙이려면?', formula: "'/api/products?q=' + ⟦encodeURIComponent(word)⟧", tip: '주소에 넣을 글자는 감싸기.' },
  ],
  quiz: {
    pick: { ask: '0.5초 디바운스에서 "가"를 쓰고 0.2초 뒤 "가방"이 됐습니다. 무엇을 찾나요?', options: ['가, 가방 두 번', '가방 한 번', '아무것도 안 찾는다'], answer: 1, why: '"가"를 찾으려던 타이머는 취소되고, "가방"만 남습니다.' },
    word: { ask: '디바운스를 완성하세요.', code: 'const timer = ⟦setTimeout⟧(() => search(word), ⟦500⟧)\nreturn () => ⟦clearTimeout⟧(timer)', extra: ['setInterval', 'word'] },
    line: { ask: 'timer라는 이름의 setTimeout을 취소하는 한 줄을 써 보세요.', answer: 'clearTimeout(timer)', hint: '____________(_____)' },
  },
  live: [
    {
      mission: '글자를 써도 늘 모든 상품이 나옵니다. 주소 끝에 찾을 글자를 붙여 보세요.',
      hint: url,
      code: app(['let isOld = false', ...get("'/api/products'"), 'return () => { isOld = true }']),
      solution: app(now),
      check: async ({ count, type, wait }) => {
        await wait(60)
        await type('키보드')
        await wait(120)
        return count('li') === 2 || `"키보드"를 쓰면 2개가 나와야 하는데 ${count('li')}개입니다.`
      },
    },
    {
      mission: '한 글자 칠 때마다 물어봅니다. `fetch`를 `setTimeout`으로 감싸 0.5초 미루고, 뒷정리에서 취소해 보세요.',
      hint: full.join('\n'),
      code: app(now),
      solution: app(full),
      check: async ({ count, requests, type, wait }) => {
        await wait(100)
        const before = requests.length
        await type('무')
        await type('무선')
        await type('무선 키')
        await wait(150)
        const words = asked(requests).slice(before)
        if (words.length > 1) return `세 번 빠르게 썼을 때 한 번만 물어봐야 하는데 ${words.length}번 물어봤습니다. clearTimeout(timer)도 썼는지 확인해 보세요.`
        return (words[0] === '무선 키' && count('li') === 1) || '마지막에 쓴 "무선 키"의 결과가 나와야 합니다.'
      },
    },
    {
      mission: '자동 검색을 처음부터 만들어 보세요. 0.5초 미루기, 가져오기, 늦게 온 답 버리기, 타이머 취소가 모두 들어가야 합니다.',
      hint: full.join('\n'),
      code: app(['// 여기에 자동 검색']),
      solution: app(full),
      check: async ({ count, requests, code, type, wait }) => {
        await wait(120)
        if (count('li') !== 7) return '아무것도 쓰지 않았을 때는 7개가 모두 나와야 합니다.'
        const before = requests.length
        await type('머')
        await type('머그')
        await wait(150)
        if (count('li') !== 1) return `"머그"를 쓰면 하나가 나와야 하는데 ${count('li')}개입니다.`
        if (requests.length - before !== 1) return '빠르게 쓰면 마지막 한 번만 물어봐야 합니다.'
        return /return \(\) =>[\s\S]*=\s*true/.test(code) || '늦게 온 답을 버리는 표시(isOld)도 뒷정리에 넣어 보세요.'
      },
    },
  ],
}
