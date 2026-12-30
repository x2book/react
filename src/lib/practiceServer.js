// 수업용 가짜 서버입니다. '/api/...' 주소만 대신 답하고, 다른 주소는 실제로 요청합니다.
const data = {
  '/api/foods': [
    { id: 1, name: '김밥', price: 4000 },
    { id: 2, name: '라면', price: 5000 },
    { id: 3, name: '떡볶이', price: 6000 },
  ],
  '/api/users': [
    { id: 1, name: '민지', job: '디자이너' },
    { id: 2, name: '준호', job: '개발자' },
    { id: 3, name: '서연', job: '기획자' },
  ],
  '/api/products': [
    { id: 1, name: '무선 키보드', price: 45000, category: '전자' },
    { id: 2, name: '유선 키보드', price: 20000, category: '전자' },
    { id: 3, name: '무선 마우스', price: 30000, category: '전자' },
    { id: 4, name: '공책', price: 3000, category: '문구' },
    { id: 5, name: '볼펜', price: 1500, category: '문구' },
    { id: 6, name: '머그컵', price: 12000, category: '생활' },
    { id: 7, name: '텀블러', price: 25000, category: '생활' },
  ],
  '/api/todos': [
    { id: 1, text: '리액트 공부' },
  ],
}

const reply = (value, status = 200) => new Response(JSON.stringify(value), { status, headers: { 'Content-Type': 'application/json' } })

function answer(db, url, options) {
  const { pathname, searchParams } = new URL(url, 'http://practice')
  const list = db[pathname]
  if (options?.method === 'POST') {
    if (!list) return reply({}, 404)
    let body
    try {
      body = JSON.parse(options.body)
    } catch {
      return reply({ message: 'JSON이 아닙니다' }, 400)
    }
    const saved = { ...body, id: list.length + 1 }
    list.push(saved)
    return reply(saved, 201)
  }
  if (list) {
    const word = searchParams.get('q') ?? ''
    return reply(list.filter((item) => (item.name ?? item.text).includes(word)))
  }
  // '/api/users/2'처럼 끝에 번호가 있으면 하나만 돌려줍니다.
  const [, parent, id] = /^(.+)\/(\d+)$/.exec(pathname) ?? []
  const found = db[parent]?.find((item) => item.id === Number(id))
  return found ? reply(found) : reply({}, 404)
}

// 앱을 새로 실행할 때마다 처음 데이터로 시작합니다.
export function practiceFetch(delay = 900, onRequest) {
  const db = structuredClone(data)
  return async (url, options) => {
    if (!String(url).startsWith('/api/')) return window.fetch(url, options)
    onRequest?.(url)
    // 1번 사용자는 일부러 늦게 답합니다. 늦게 온 답을 다루는 수업에서 씁니다.
    await new Promise((resolve) => setTimeout(resolve, url === '/api/users/1' ? delay * 3 : delay))
    if (url === '/api/broken') throw new TypeError('서버에 연결하지 못했습니다.')
    return answer(db, url, options)
  }
}
