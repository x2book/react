import { usePlayground } from '../lib/playground.js'

export default function OpenInPlayground({ code, className = 'rs_btn' }) {
  const { open } = usePlayground()
  return (
    <button type="button" className={className} onClick={() => { open(code); window.location.hash = 'playground' }}>연습장에서 열기</button>
  )
}
