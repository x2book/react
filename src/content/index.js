import day01 from './day01.js'
import day02 from './day02.js'
import day03 from './day03.js'
import day04 from './day04.js'
import day05 from './day05.js'
import day06 from './day06.js'
import day07 from './day07.js'
import day08 from './day08.js'
import day09 from './day09.js'
import day10 from './day10.js'
import day11 from './day11.js'
import day12 from './day12.js'
import day13 from './day13.js'
import day14 from './day14.js'

// 새 일차를 추가하려면 dayNN.js를 만들고 이 배열에 넣습니다.
export const days = [day01, day02, day03, day04, day05, day06, day07, day08, day09, day10, day11, day12, day13, day14]
export const totalDays = 30
export const getDay = (n) => days.find((d) => d.day === n)

// 만든 일차는 수업 파일의 제목을 쓰고, 아직 없는 일차만 여기에 제목을 적습니다.
const planned = {
  15: '버튼 누르기 (onClick)', 16: '숫자 바꾸기 (useState)', 17: '켜고 끄기', 18: '입력창', 19: '목록에 추가하기', 20: '목록에서 지우기', 21: '연습: 할 일 앱',
  22: '컴포넌트끼리 값 나누기', 23: '파일 나누기', 24: '처음 한 번 실행하기 (useEffect)', 25: '데이터 불러오기', 26: '로딩과 오류 보여 주기', 27: '내 훅 만들기', 28: '화면 바꾸기', 29: '연습: 쇼핑 앱 1', 30: '연습: 쇼핑 앱 2',
}
const titlesFrom = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => getDay(from + i)?.title ?? planned[from + i])

export const weeks = [
  { name: 'Week1', title: '화면 그리기', from: 1, titles: titlesFrom(1, 7) },
  { name: 'Week2', title: '조건과 목록', from: 8, titles: titlesFrom(8, 14) },
  { name: 'Week3', title: '누르면 바뀌는 화면', from: 15, titles: titlesFrom(15, 21) },
  { name: 'Week4', title: '앱 완성하기', from: 22, titles: titlesFrom(22, 30) },
]

export const cards = days.flatMap((d) => d.cards.map((card) => ({ ...card, day: d.day })))
export const cardById = Object.fromEntries(cards.map((card) => [card.id, card]))
