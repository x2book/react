import { javascript } from '@codemirror/lang-javascript'
import CodeMirror, { EditorView } from '@uiw/react-codemirror'

const extensions = [javascript({ jsx: true }), EditorView.lineWrapping, EditorView.contentAttributes.of({ 'aria-label': '코드 편집기' })]
// 문법을 직접 떠올려 쓰도록 자동 완성은 껐습니다.
const setup = { autocompletion: false, foldGutter: false, highlightActiveLine: false, highlightActiveLineGutter: false }

export default function CodeEditor({ value, onChange }) {
  return <CodeMirror value={value} onChange={onChange} extensions={extensions} basicSetup={setup} />
}
