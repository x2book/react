import { useProgress } from '../lib/progress.jsx'

export default function LockedPage({ day }) {
  const { dispatch } = useProgress()
  return (
    <div className="rs_page">
      <h1>Day {day} 학습은 아직 잠겨 있습니다</h1>
      <p>Day {day - 1} 학습을 끝내면 열립니다. 순서와 상관없이 보고 싶으면 전체를 열어도 됩니다.</p>
      <div className="rs_row">
        <a className="rs_btn rs_btn_main" href={`#day-${day - 1}`}>Day {day - 1}로 가기</a>
        <button type="button" className="rs_btn" onClick={() => dispatch({ type: 'unlock', value: true })}>전체 열기</button>
      </div>
    </div>
  )
}
