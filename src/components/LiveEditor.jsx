import { Suspense, lazy, useEffect, useState } from 'react'
import { useDraft, useProgress } from '../lib/progress.jsx'
import Icon from './Icon.jsx'
import RichText from './RichText.jsx'
import RunView from './RunView.jsx'

const CodeEditor = lazy(() => import('./CodeEditor.jsx'))

function Mission({ day, index, live, onNext }) {
  const { dispatch } = useProgress()
  const [code, setCode] = useDraft(`${day}.m${index}`, live.code)
  const [running, setRunning] = useState(code)
  const [message, setMessage] = useState(null)

  // 타자를 멈추면 실행합니다.
  useEffect(() => {
    if (code === running) return undefined
    const timer = setTimeout(() => {
      setMessage(null)
      setRunning(code)
    }, 350)
    return () => clearTimeout(timer)
  }, [code, running])

  function check(root) {
    const verdict = live.check({ root, code: running })
    setMessage(verdict === true ? { ok: true, text: '해냈습니다.' } : { ok: false, text: verdict })
    if (verdict === true) dispatch({ type: 'step', day, step: `m${index}` })
  }

  return (
    <>
      <p className="rs_mission"><RichText text={live.mission} /></p>
      <div className="rs_live_grid">
        <div className="rs_live_edit">
          <Suspense fallback={<pre className="rs_live_wait">{code}</pre>}>
            <CodeEditor value={code} onChange={setCode} />
          </Suspense>
        </div>
        <RunView code={running} onRendered={check} />
      </div>
      <p className={message?.ok ? 'rs_result rs_result_ok' : 'rs_result'} aria-live="polite">{message?.text}</p>
      <div className="rs_row">
        {message?.ok && onNext && <button type="button" className="rs_btn rs_btn_main" onClick={onNext}>다음 미션</button>}
        <button type="button" className="rs_btn" onClick={() => setCode(live.code)}>처음 코드로</button>
        <button type="button" className="rs_btn" onClick={() => setCode(live.solution)}>정답 넣기</button>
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
