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
import day15 from './day15.js'
import day16 from './day16.js'
import day17 from './day17.js'
import day18 from './day18.js'
import day19 from './day19.js'
import day20 from './day20.js'
import day21 from './day21.js'
import day22 from './day22.js'
import day23 from './day23.js'
import day24 from './day24.js'
import day25 from './day25.js'
import day26 from './day26.js'
import day27 from './day27.js'
import day28 from './day28.js'
import day29 from './day29.js'
import day30 from './day30.js'

// 새 일차를 추가하려면 dayNN.js를 만들고 이 배열에 넣습니다.
export const days = [
  day01, day02, day03, day04, day05, day06, day07, day08, day09, day10, day11, day12, day13, day14,
  day15, day16, day17, day18, day19, day20, day21, day22, day23, day24, day25, day26, day27, day28, day29, day30,
]
export const totalDays = 30
export const getDay = (n) => days.find((d) => d.day === n)

const titlesFrom = (from, to) => days.filter((d) => d.day >= from && d.day <= to).map((d) => d.title)

export const weeks = [
  { name: 'Week1', title: '화면 그리기', from: 1, titles: titlesFrom(1, 7) },
  { name: 'Week2', title: '조건과 목록', from: 8, titles: titlesFrom(8, 14) },
  { name: 'Week3', title: '누르면 바뀌는 화면', from: 15, titles: titlesFrom(15, 21) },
  { name: 'Week4', title: '앱 완성하기', from: 22, titles: titlesFrom(22, 30) },
]

export const cards = days.flatMap((d) => d.cards.map((card) => ({ ...card, day: d.day })))
export const cardById = Object.fromEntries(cards.map((card) => [card.id, card]))
