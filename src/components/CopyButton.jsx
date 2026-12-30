import { useState } from 'react'

export default function CopyButton({ text, label = '복사', className = 'rs_copy' }) {
  const [state, setState] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState('복사했습니다')
    } catch {
      setState('직접 선택해 복사해 주세요')
    }
    setTimeout(() => setState(''), 2000)
  }
  return (
    <button type="button" className={className} onClick={copy}>
      <span aria-live="polite">{state || label}</span>
    </button>
  )
}
