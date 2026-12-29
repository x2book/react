import { Component, useEffect, useMemo, useRef } from 'react'
import { explainRuntime, runCode } from '../lib/runCode.js'

class RunBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) {
    return { error }
  }
  render() {
    return this.state.error ? <p className="rs_run_error">{explainRuntime(this.state.error)}</p> : this.props.children
  }
}

// 화면이 그려진 뒤에 한 번 실행됩니다.
function AfterRender({ children, onRendered }) {
  const latest = useRef(onRendered)
  useEffect(() => latest.current?.(), [])
  return children
}

// 코드를 실행해 결과 화면을 보여 줍니다. 코드가 바뀌면 새로 시작합니다.
export default function RunView({ code, onRendered }) {
  const stage = useRef(null)
  const { App, error } = useMemo(() => runCode(code), [code])
  return (
    <div className="rs_live_view">
      <p className="rs_live_label">화면</p>
      <div ref={stage} className="rs_stage">
        {error && <p className="rs_run_error">{error}</p>}
        {App && (
          <RunBoundary key={code}>
            <AfterRender onRendered={onRendered && (() => onRendered(stage.current))}><App /></AfterRender>
          </RunBoundary>
        )}
      </div>
    </div>
  )
}
