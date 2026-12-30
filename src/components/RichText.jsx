import { useState } from 'react'

// 한두 글자짜리는 직접 쓰는 편이 빨라서 복사 버튼으로 만들지 않습니다.
const SHORTEST = 4

function CopyCode({ code }) {
  const [isCopied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // 복사가 막힌 브라우저에서는 글자를 직접 골라 복사할 수 있습니다.
    }
  }
  return (
    <>
      <button type="button" className="rs_inline_code rs_inline_copy" title="눌러서 복사" onClick={copy}>{code}</button>
      <span className="rs_inline_done" role="status">{isCopied && ' 복사됨'}</span>
    </>
  )
}

// `백틱`으로 감싼 부분을 <code>로 바꿔 줍니다. canCopy면 누를 때 복사됩니다.
export default function RichText({ text, canCopy = false }) {
  return text.split('`').map((part, i) => {
    if (i % 2 === 0) return part
    return canCopy && part.length >= SHORTEST ? <CopyCode key={i} code={part} /> : <code key={i} className="rs_inline_code">{part}</code>
  })
}
