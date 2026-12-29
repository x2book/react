// 수업용 가짜 서버입니다. '/api/...' 주소만 대신 답하고, 다른 주소는 실제로 요청합니다.
const data = {
  '/api/foods': [
    { id: 1, name: '김밥', price: 4000 },
    { id: 2, name: '라면', price: 5000 },
    { id: 3, name: '떡볶이', price: 6000 },
  ],
  '/api/users': [
    { id: 1, name: '민지' },
    { id: 2, name: '준호' },
    { id: 3, name: '서연' },
  ],
}

export function practiceFetch(delay = 900) {
  return async (url, options) => {
    if (!String(url).startsWith('/api/')) return window.fetch(url, options)
    await new Promise((resolve) => setTimeout(resolve, delay))
    if (url === '/api/broken') throw new TypeError('서버에 연결하지 못했습니다.')
    if (!data[url]) return new Response('{}', { status: 404 })
    return new Response(JSON.stringify(data[url]), { status: 200, headers: { 'Content-Type': 'application/json' } })
  }
}
