import { Component, Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { useDraft, useProgress } from '../lib/progress.jsx'
import { explainRuntime, runCode } from '../lib/runCode.js'
import RichText from './RichText.jsx'

const CodeEditor = lazy(() => import('./CodeEditor.jsx'))

class RunBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) {
    return { error }
  }
  render() {
    return this.state.error ? <p className="rs_run_error">{explainRuntime(this.state.error)}</p> : this.props.children
  }
}

// 그려진 뒤에 실행되어 미션 통과 여부를 확인합니다.
function AfterRender({ children, onRendered }) {
  const latest = useRef(onRendered)
  useEffect(() => latest.current(), [])
  return children
}

export default function LiveEditor({ day, live }) {
  const { dispatch } = useProgress()
  const [code, setCode] = useDraft(`${day}.live`, live.code)
  const [running, setRunning] = useState({ code, id: 0 })
  const [message, setMessage] = useState(null)
  const stage = useRef(null)

  // 타자를 멈추면 실행합니다.
  useEffect(() => {
    if (code === running.code) return undefined
    const timer = setTimeout(() => {
      setMessage(null)
      setRunning({ code, id: running.id + 1 })
    }, 350)
    return () => clearTimeout(timer)
  }, [code, running])

  const { App, error } = useMemo(() => runCode(running.code), [running])

  function check() {
    const verdict = live.check({ root: stage.current, code: running.code })
    setMessage(verdict === true ? { ok: true, text: '미션을 해냈습니다.' } : { ok: false, text: verdict })
    if (verdict === true) dispatch({ type: 'step', day, step: 'live' })
  }

  return (
    <div className="rs_live">
      <p className="rs_mission"><strong>미션</strong> <RichText text={live.mission} /></p>
      <div className="rs_live_grid">
        <div className="rs_live_edit">
          <Suspense fallback={<pre className="rs_live_wait">{code}</pre>}>
            <CodeEditor value={code} onChange={setCode} />
          </Suspense>
        </div>
        <div className="rs_live_view">
          <p className="rs_live_label">실행 결과</p>
          <div ref={stage} className="rs_stage">
            {error && <p className="rs_run_error">{error}</p>}
            {App && (
              <RunBoundary key={running.id}>
                <AfterRender onRendered={check}><App /></AfterRender>
              </RunBoundary>
            )}
          </div>
        </div>
      </div>
      <p className={message?.ok ? 'rs_result rs_result_ok' : 'rs_result'} aria-live="polite">{message?.text}</p>
      <div className="rs_row">
        <button type="button" className="rs_btn" onClick={() => setCode(live.code)}>처음 코드로</button>
        <button type="button" className="rs_btn" onClick={() => setCode(live.solution)}>정답 넣기</button>
      </div>
    </div>
  )
}
