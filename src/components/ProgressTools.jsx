import { useState } from 'react'
import { todayKey } from '../lib/dates.js'
import { cleanProgress, useProgress } from '../lib/progress.jsx'
import CopyButton from './CopyButton.jsx'

const isFramed = window.self !== window.top

export default function ProgressTools() {
  const { progress, dispatch } = useProgress()
  const [text, setText] = useState('')
  const [message, setMessage] = useState('')
  const [isAsking, setAsking] = useState(false)
  const saved = JSON.stringify(progress)

  function restore(source) {
    try {
      const value = cleanProgress(JSON.parse(source))
      if (!value) throw new Error('모양이 다름')
      dispatch({ type: 'replace', value })
      setText('')
      setMessage('진도를 불러왔습니다.')
    } catch {
      setMessage('진도 내용이 아닙니다. 저장한 파일이나 복사한 글자 전체를 넣어 주세요.')
    }
  }

  function saveFile() {
    const url = URL.createObjectURL(new Blob([saved], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `react30-${todayKey()}.json`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <section className="rs_tools">
      <h2>진도 관리</h2>
      <label className="rs_check">
        <input type="checkbox" checked={progress.unlockAll} onChange={(event) => dispatch({ type: 'unlock', value: event.target.checked })} />
        순서와 상관없이 전체 열기
      </label>
      <p>진도는 이 브라우저에만 저장됩니다. 다른 기기에서 이어 하려면 저장한 뒤 그 기기에서 불러오세요.</p>
      <div className="rs_row">
        {!isFramed && <button type="button" className="rs_btn" onClick={saveFile}>파일로 저장</button>}
        <CopyButton text={saved} label="글자로 복사" />
        <label className="rs_btn rs_file">
          파일 불러오기
          <input type="file" accept="application/json,.json" onChange={async (event) => { const file = event.target.files[0]; event.target.value = ''; if (file) restore(await file.text()) }} />
        </label>
      </div>
      <label className="rs_field">
        복사한 진도 붙여넣기
        <textarea id="rs_restore" rows={2} value={text} onChange={(event) => setText(event.target.value)} />
      </label>
      <div className="rs_row">
        <button type="button" className="rs_btn" onClick={() => restore(text)}>불러오기</button>
        {isAsking ? (
          <>
            <button type="button" className="rs_btn rs_btn_red" onClick={() => { dispatch({ type: 'reset' }); setAsking(false); setMessage('처음 상태로 되돌렸습니다.') }}>정말 지우기</button>
            <button type="button" className="rs_btn" onClick={() => setAsking(false)}>취소</button>
          </>
        ) : (
          <button type="button" className="rs_btn" onClick={() => setAsking(true)}>진도 지우기</button>
        )}
      </div>
      <p aria-live="polite">{message}</p>
    </section>
  )
}
