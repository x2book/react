import { Suspense, lazy, useState } from 'react'

const CodeEditor = lazy(() => import('./CodeEditor.jsx'))

// 파일이 하나면 편집기만, 둘 이상이면 파일 이름 탭이 함께 나옵니다.
export default function FileEditor({ files, onChange, extra }) {
  const names = Object.keys(files)
  const [picked, setPicked] = useState(names[0])
  const name = names.includes(picked) ? picked : names[0]

  return (
    <div className="rs_live_edit">
      {(names.length > 1 || extra) && (
        <div className="rs_file_tabs">
          {names.map((file) => (
            <button key={file} type="button" className="rs_file_tab" aria-pressed={file === name} onClick={() => setPicked(file)}>{file}</button>
          ))}
          {extra?.({ name, setPicked })}
        </div>
      )}
      <Suspense fallback={<pre className="rs_live_wait">{files[name]}</pre>}>
        <CodeEditor key={name} isCss={name.endsWith('.css')} value={files[name]} onChange={(value) => onChange({ ...files, [name]: value })} />
      </Suspense>
    </div>
  )
}
