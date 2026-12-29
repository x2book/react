// 날짜는 모두 사용자의 지역 시간 기준 'YYYY-MM-DD' 글자로 다룹니다.
export function toKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export const todayKey = () => toKey(new Date())

export function daysLater(count) {
  const date = new Date()
  date.setDate(date.getDate() + count)
  return toKey(date)
}
