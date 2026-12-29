import { canParse } from './runCode.js'

// 띄어쓰기, 따옴표 종류, 세미콜론, 줄바꿈용 괄호는 달라도 같은 답으로 봅니다. 빈 괄호 ()는 있어야 합니다.
function normalize(code) {
  return code
    .replace(/[“”"‘’]/g, "'")
    .replace(/\(\s*\)/g, '⟮⟯')
    .replace(/[;()]/g, ' ')
    .replace(/,(\s*[}\]])/g, '$1')
    .replace(/\s+/g, ' ')
    .replace(/ ?([^\w\s가-힣]) ?/g, '$1')
    .trim()
}

// skipParse: 여는 태그 하나처럼 그 자체로는 완성되지 않는 답에 씁니다.
export function compareCode(input, answer, skipParse = false) {
  const mine = normalize(input)
  const right = normalize(answer)
  if (mine === right) {
    return skipParse || canParse(input) ? { ok: true } : { ok: false, message: '글자는 맞지만 괄호나 태그가 덜 닫혔습니다.' }
  }
  let same = 0
  while (same < mine.length && mine[same] === right[same]) same += 1
  if (same === 0) return { ok: false, message: '첫 글자부터 다릅니다.' }
  const tail = mine.slice(Math.max(0, same - 14), same).replaceAll('⟮⟯', '()')
  return { ok: false, message: same === mine.length ? `"${tail}" 다음에 쓸 것이 더 있습니다.` : `"${tail}" 다음부터 다릅니다.` }
}
