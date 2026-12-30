import { Component, useEffect, useId, useMemo, useRef, useState } from 'react'
import { explainRuntime, runCode, testing } from '../lib/runCode.js'
import { makeTimers } from '../lib/sandbox.js'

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
  // 중괄호가 있어야 합니다. 없으면 돌려받은 값을 React가 뒷정리 함수로 여깁니다.
  useEffect(() => {
    latest.current?.()
  }, [])
  return children
}

function toText(value) {
  if (typeof value === 'string') return value
  try {
    return JSON.stringify(value) ?? String(value)
  } catch {
    return String(value)
  }
}

function Stage({ code, onRendered, onLog }) {
  const id = `rs_run_${useId().replace(/\W/g, '')}`
  const isTouched = useRef(false)
  const [notice, setNotice] = useState('')
  const [eventError, setEventError] = useState('')

  const [timers] = useState(() => makeTimers())

  // 화면이 바뀌면 연습 코드가 켜 둔 타이머를 모두 끕니다.
  useEffect(() => () => timers.stopAll(), [timers])

  // alert와 console.log는 화면을 그리는 중에도 불릴 수 있어 조금 뒤에 보여 줍니다.
  const { App, css, error } = useMemo(() => {
    const log = (type) => (...values) => queueMicrotask(() => onLog?.({ type, text: values.map(toText).join(' ') }))
    return runCode(code, {
      alert: (text) => queueMicrotask(() => setNotice(toText(text))),
      console: { log: log('log'), info: log('log'), table: log('log'), warn: log('warn'), error: log('error') },
      timers: timers.api,
    })
  }, [code, onLog, timers])

  // 같은 요소를 계속 쓰면, 알림이나 콘솔이 바뀌어도 실행 중인 앱은 다시 그려지지 않습니다.
  const app = useMemo(() => App && <App />, [App])

  // 버튼을 눌렀을 때 난 오류는 화면 그리기 오류와 따로 잡아야 합니다.
  useEffect(() => {
    const show = (error) => testing.count === 0 && (isTouched.current || onLog) && setEventError(explainRuntime(error))
    const onError = (event) => show(event.error ?? event.message)
    const onRejection = (event) => show(event.reason)
    window.addEventListener('error', onError)
    window.addEventListener('unhandledrejection', onRejection)
    return () => {
      window.removeEventListener('error', onError)
      window.removeEventListener('unhandledrejection', onRejection)
    }
  }, [onLog])

  const touch = () => {
    isTouched.current = true
    setEventError('')
  }

  // preventDefault가 빠진 폼은 학습 사이트 전체를 새로고침해 버리므로 막고 알려 줍니다.
  function guardSubmit(event) {
    if (event.defaultPrevented || event.target.getAttribute('action')?.startsWith('javascript:')) return
    event.preventDefault()
    setEventError('여기서 페이지가 새로고침됩니다. onSubmit 함수 맨 위에 e.preventDefault()를 써서 막아 주세요.')
  }

  return (
    <>
      {notice && (
        <div className="rs_notice" role="status">
          <span>알림: {notice}</span>
          <button type="button" className="rs_copy" onClick={() => setNotice('')}>닫기</button>
        </div>
      )}
      <div id={id} className="rs_stage" onClickCapture={touch} onInputCapture={touch} onSubmit={guardSubmit}>
        {css && <style>{`#${id} { ${css} }`}</style>}
        {error && <p className="rs_run_error">{error}</p>}
        {app && <RunBoundary><AfterRender onRendered={onRendered}>{app}</AfterRender></RunBoundary>}
      </div>
      {eventError && <p className="rs_run_error rs_event_error">{eventError}</p>}
    </>
  )
}

// 코드를 실행해 결과 화면을 보여 줍니다. 코드나 runId가 바뀌면 새로 시작합니다.
export default function RunView({ code, runId = 0, onRendered, onLog }) {
  const stageKey = `${runId}${typeof code === 'string' ? code : JSON.stringify(code)}`
  return (
    <div className="rs_live_view">
      <p className="rs_live_label">화면</p>
      <Stage key={stageKey} code={code} onRendered={onRendered} onLog={onLog} />
    </div>
  )
}
