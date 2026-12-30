import { useCallback, useState } from 'react'
import CopyButton from '../components/CopyButton.jsx'
import FileEditor from '../components/FileEditor.jsx'
import RunView from '../components/RunView.jsx'
import { templates, usePlayground } from '../lib/playground.js'
import { useRunning } from '../lib/useRunning.js'

function NewFile({ files, onAdd, onClose }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const file = name.trim()
    if (!/^[A-Za-z][\w/]*\.(jsx|js|css)$/.test(file)) return setError('영어 이름에 .jsx, .js, .css 중 하나를 붙여 주세요. 예: Card.jsx')
    if (file in files) return setError('같은 이름의 파일이 있습니다.')
    onAdd(file)
  }

  return (
    <form className="rs_new_file" onSubmit={submit}>
      <label className="rs_field">
        새 파일 이름
        <input id="rs_new_file_name" autoFocus autoCapitalize="off" autoComplete="off" spellCheck={false} placeholder="Card.jsx" value={name} aria-describedby="rs_new_file_error" onChange={(event) => { setName(event.target.value); setError('') }} />
      </label>
      <div className="rs_row">
        <button type="submit" className="rs_btn rs_btn_main">만들기</button>
        <button type="button" className="rs_btn" onClick={onClose}>취소</button>
      </div>
      <p id="rs_new_file_error" className="rs_result_no" aria-live="polite">{error}</p>
    </form>
  )
}

function starter(file) {
  if (file.endsWith('.css')) return ''
  const name = file.split('/').pop().split('.')[0]
  return file.endsWith('.jsx') ? `export default function ${name}() {\n  return <p>${name}</p>\n}\n` : `export function ${name}() {\n}\n`
}

export default function PlaygroundPage() {
  const { files, change, open, undo, canUndo } = usePlayground()
  const running = useRunning(files)
  const [runId, setRunId] = useState(0)
  const [logs, setLogs] = useState([])
  const [isAdding, setAdding] = useState(false)
  const addLog = useCallback((log) => setLogs((list) => [...list.slice(-99), log]), [])

  function remove(name) {
    const { [name]: _, ...rest } = files
    open(rest)
  }

  return (
    <div className="rs_page rs_page_wide rs_play">
      <h1>코드 연습장</h1>
      <p>아무 코드나 써 보세요. 타자를 멈추면 바로 실행되고, 쓴 코드는 저장됩니다.</p>
      <div className="rs_row">
        {templates.map((template) => <button key={template.name} type="button" className="rs_btn" onClick={() => { open(template.files); setLogs([]) }}>{template.name}</button>)}
        {canUndo && <button type="button" className="rs_btn" onClick={undo}>이전 코드로 되돌리기</button>}
      </div>
      {isAdding && <NewFile files={files} onClose={() => setAdding(false)} onAdd={(file) => { change({ ...files, [file]: starter(file) }); setAdding(false) }} />}
      <div className="rs_live_grid">
        <FileEditor files={files} onChange={(next) => { change(next); setLogs([]) }} extra={({ name }) => (
          <span className="rs_file_tools">
            <button type="button" className="rs_copy" onClick={() => setAdding(true)}>파일 추가</button>
            {name !== 'App.jsx' && <button type="button" className="rs_copy" onClick={() => remove(name)}>파일 삭제</button>}
            <CopyButton text={files[name]} />
          </span>
        )} />
        <div className="rs_play_side">
          <RunView code={running} runId={runId} onLog={addLog} />
          <section className="rs_console" aria-label="콘솔">
            <div className="rs_console_head">
              <span>console.log 결과</span>
              <button type="button" className="rs_copy" onClick={() => setLogs([])}>지우기</button>
            </div>
            {logs.length === 0 ? <p className="rs_console_empty">코드에 console.log(값)을 쓰면 여기에 나옵니다.</p> : <ol className="rs_console_list">{logs.map((log, i) => <li key={i} className={log.type === 'log' ? undefined : 'rs_console_bad'}>{log.text}</li>)}</ol>}
          </section>
        </div>
      </div>
      <div className="rs_row">
        <button type="button" className="rs_btn" onClick={() => { setLogs([]); setRunId(runId + 1) }}>처음부터 다시 실행</button>
      </div>
      <p className="rs_hint">쓸 수 있는 것: react, 내가 만든 파일, CSS, localStorage. 연습용 주소 /api/foods, /api/users, /api/products, /api/todos 도 불러올 수 있습니다.</p>
    </div>
  )
}
