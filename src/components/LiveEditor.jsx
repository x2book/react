import { useEffect, useRef, useState } from 'react'
import { useDraft, useProgress } from '../lib/progress.jsx'
import { toFiles } from '../lib/runCode.js'
import { testApp } from '../lib/testApp.js'
import { useRunning } from '../lib/useRunning.js'
import CopyButton from './CopyButton.jsx'
import FileEditor from './FileEditor.jsx'
import Icon from './Icon.jsx'
import OpenInPlayground from './OpenInPlayground.jsx'
import RichText from './RichText.jsx'
import RunView from './RunView.jsx'

function Mission({ day, index, live, onNext }) {
  const { dispatch } = useProgress()
  const [draft, setDraft] = useDraft(`${day}.m${index}`, live.code)
  const files = toFiles(draft)
  const running = useRunning(files)
  // 코드가 바뀌면 예전 결과는 보여 주지 않습니다.
  const [report, setReport] = useState(null)
  const message = report?.running === running ? report : null
  const latest = useRef(null)
  const [isHintOpen, setHintOpen] = useState(false)

  useEffect(() => {
    latest.current = running
    return () => { latest.current = null }
  }, [running])

  async function check() {
    const verdict = await testApp(running, live.check)
    if (latest.current !== running) return
    setReport({ running, ok: verdict === true, text: verdict === true ? '해냈습니다.' : verdict })
    if (verdict === true) dispatch({ type: 'step', day, step: `m${index}` })
  }

  return (
    <>
      <p className="rs_mission"><RichText text={live.mission} canCopy /></p>
      {live.hint && (
        <div className="rs_live_hint">
          <div className="rs_row">
            <button type="button" className="rs_hint_btn" aria-expanded={isHintOpen} onClick={() => setHintOpen(!isHintOpen)}>{isHintOpen ? '힌트 숨기기' : '힌트 보기'}</button>
            <CopyButton text={live.hint} label="힌트 복사" className="rs_hint_btn" />
          </div>
          {isHintOpen && <pre className="rs_answer" tabIndex={0}>{live.hint}</pre>}
        </div>
      )}
      <div className="rs_live_grid">
        <FileEditor files={files} onChange={setDraft} />
        <RunView code={running} onRendered={check} />
      </div>
      <p className={message?.ok ? 'rs_result rs_result_ok' : 'rs_result'} aria-live="polite">{message?.text}</p>
      <div className="rs_row">
        {message?.ok && onNext && <button type="button" className="rs_btn rs_btn_main" onClick={onNext}>다음 미션</button>}
        <button type="button" className="rs_btn" onClick={() => setDraft(live.code)}>처음 코드로</button>
        <button type="button" className="rs_btn" onClick={() => setDraft(live.solution)}>정답 넣기</button>
        <OpenInPlayground code={files} />
      </div>
    </>
  )
}

export default function LiveEditor({ day, missions }) {
  const { progress } = useProgress()
  const steps = progress.steps[day] ?? {}
  const [index, setIndex] = useState(() => Math.max(0, missions.findIndex((_, i) => !steps[`m${i}`])))

  return (
    <div className="rs_live">
      <div className="rs_row">
        {missions.map((_, i) => (
          <button key={i} type="button" className="rs_mission_tab" aria-pressed={i === index} onClick={() => setIndex(i)}>
            {steps[`m${i}`] && <><Icon name="check" /><span className="rs_sr">완료</span></>}
            미션 {i + 1}
          </button>
        ))}
      </div>
      <Mission key={index} day={day} index={index} live={missions[index]} onNext={index + 1 < missions.length ? () => setIndex(index + 1) : null} />
    </div>
  )
}
