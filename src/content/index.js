import day01 from './day01.js'
import day02 from './day02.js'
import day03 from './day03.js'
import day04 from './day04.js'
import day05 from './day05.js'
import day06 from './day06.js'
import day07 from './day07.js'

// 새 일차를 추가하려면 dayNN.js를 만들고 이 배열에 넣습니다.
export const days = [day01, day02, day03, day04, day05, day06, day07]
export const totalDays = 30

export const weeks = [
  { name: 'Week1', title: '설치와 기본', from: 1, titles: days.map((d) => d.title) },
  { name: 'Week2', title: '상태와 이벤트', from: 8, titles: ['useState', '이벤트', '폼 입력', '배열·객체 상태', '상태 올리기', '컴포넌트 나누기', '할 일 앱'] },
  { name: 'Week3', title: '데이터와 훅', from: 15, titles: ['useEffect', 'API 호출', '로딩·오류 처리', 'useRef', '커스텀 훅', 'Context', '검색 앱'] },
  { name: 'Week4', title: '실무 구조와 배포', from: 22, titles: ['페이지 이동(Router)', 'useReducer', '실무 폴더 구조', '성능', 'TypeScript 맛보기', 'Git 작업 흐름', '게시판 설계', '게시판 완성', '배포와 마무리'] },
]

export const cards = days.flatMap((d) => d.cards.map((card) => ({ ...card, day: d.day })))
export const cardById = Object.fromEntries(cards.map((card) => [card.id, card]))
export const getDay = (n) => days.find((d) => d.day === n)

const files = import.meta.glob('../../answers/day*/*.{jsx,css}', { query: '?raw', import: 'default', eager: true })
export function answerFiles(day) {
  const folder = `/day${String(day).padStart(2, '0')}/`
  return Object.entries(files)
    .filter(([path]) => path.includes(folder))
    .map(([path, code]) => ({ name: path.split('/').pop(), code }))
    .sort((a, b) => (a.name === 'App.jsx' ? -1 : b.name === 'App.jsx' ? 1 : a.name.localeCompare(b.name)))
}
