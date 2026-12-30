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
import day31 from './day31.js'
import day32 from './day32.js'
import day33 from './day33.js'
import day34 from './day34.js'
import day35 from './day35.js'
import day36 from './day36.js'
import day37 from './day37.js'
import day38 from './day38.js'
import day39 from './day39.js'
import day40 from './day40.js'
import day41 from './day41.js'
import day42 from './day42.js'
import day43 from './day43.js'
import day44 from './day44.js'
import day45 from './day45.js'
import day46 from './day46.js'
import day47 from './day47.js'
import day48 from './day48.js'
import day49 from './day49.js'
import day50 from './day50.js'
import day51 from './day51.js'
import day52 from './day52.js'
import day53 from './day53.js'
import day54 from './day54.js'
import day55 from './day55.js'
import day56 from './day56.js'
import day57 from './day57.js'
import day58 from './day58.js'
import day59 from './day59.js'
import day60 from './day60.js'

// 새 일차를 추가하려면 dayNN.js를 만들고 이 배열에 넣습니다.
export const days = [
  day01, day02, day03, day04, day05, day06, day07, day08, day09, day10, day11, day12, day13, day14, day15,
  day16, day17, day18, day19, day20, day21, day22, day23, day24, day25, day26, day27, day28, day29, day30,
  day31, day32, day33, day34, day35, day36, day37, day38, day39, day40, day41, day42, day43, day44, day45,
  day46, day47, day48, day49, day50, day51, day52, day53, day54, day55, day56, day57, day58, day59, day60,
]
export const getDay = (n) => days.find((d) => d.day === n)

const week = (name, title, from, to) => ({ name, title, from, titles: days.filter((d) => d.day >= from && d.day <= to).map((d) => d.title) })

// 기초와 중급은 같은 사이트의 서로 다른 과정입니다. 진도와 복습 카드는 함께 씁니다.
export const courses = [
  {
    id: 'basic', name: '기초', from: 1, to: 30, intro: '하루에 한 가지씩, 화면을 그리고 앱 하나를 완성합니다.',
    weeks: [week('1주차', '화면 그리기', 1, 7), week('2주차', '조건과 목록', 8, 14), week('3주차', '누르면 바뀌는 화면', 15, 21), week('4주차', '앱 완성하기', 22, 30)],
  },
  {
    id: 'middle', name: '중급', from: 31, to: 60, intro: '실무에서 자주 쓰는 기능을 하나씩 직접 만들어 봅니다. 미션마다 힌트를 열고 복사할 수 있습니다.',
    weeks: [week('5주차', '상태 제대로 다루기', 31, 37), week('6주차', '목록과 서버', 38, 44), week('7주차', 'useEffect와 useRef', 45, 51), week('8주차', '큰 앱 만들기', 52, 60)],
  },
]
export const courseOf = (day) => courses.find((c) => day >= c.from && day <= c.to) ?? courses[0]

export const cards = days.flatMap((d) => d.cards.map((card) => ({ ...card, day: d.day })))
export const cardById = Object.fromEntries(cards.map((card) => [card.id, card]))
