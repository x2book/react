import { javascript } from '@codemirror/lang-javascript'
import CodeMirror, { EditorView } from '@uiw/react-codemirror'

const common = [EditorView.lineWrapping, EditorView.contentAttributes.of({ 'aria-label': '코드 편집기' })]
const jsxExtensions = [javascript({ jsx: true }), ...common]
// 문법을 직접 떠올려 쓰도록 자동 완성은 껐습니다.
const setup = { autocompletion: false, foldGutter: false, highlightActiveLine: false, highlightActiveLineGutter: false }

export default function CodeEditor({ value, onChange, isCss }) {
  return <CodeMirror value={value} onChange={onChange} extensions={isCss ? common : jsxExtensions} basicSetup={setup} />
}
