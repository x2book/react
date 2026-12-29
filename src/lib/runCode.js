import * as React from 'react'
import { Parser } from 'acorn'
import jsx from 'acorn-jsx'
import { transform } from 'sucrase'

// 문법 검사는 acorn이, 실행용 변환은 sucrase가 맡습니다. sucrase는 태그 짝이 틀려도 넘어가기 때문입니다.
const JsxParser = Parser.extend(jsx())
const checkSyntax = (code) => JsxParser.parse(code, { ecmaVersion: 'latest', sourceType: 'module' })

const reactModule = { ...React, default: React, __esModule: true }

function requireFor(name) {
  if (name === 'react') return reactModule
  if (name.endsWith('.css')) return {}
  throw new Error(`이 연습 칸에서는 '${name}' 파일을 불러올 수 없습니다. 파일 나누기는 5단계 실습에서 해 보세요.`)
}

function explainSyntax(error) {
  const where = error.loc ? `${error.loc.line}번째 줄 근처: ` : ''
  const unclosed = /closing tag for <(\w*)>/.exec(error.message)
  if (unclosed) return `${where}<${unclosed[1]}> 태그의 짝이 맞지 않습니다. </${unclosed[1]}>로 닫았는지 확인해 보세요.`
  if (error.message.includes('Adjacent JSX')) return `${where}태그가 둘 이상 나란히 있습니다. <div>나 <> </>로 하나로 묶어 주세요.`
  return `${where}문법이 막혔습니다. 괄호, 따옴표, 태그 닫기를 확인해 보세요.`
}

// new Function이 막힌 환경에서는 <script>로 넣어 실행합니다.
function compile(js) {
  try {
    return new Function('require', 'module', 'exports', 'React', js)
  } catch (error) {
    if (error instanceof SyntaxError) throw error
    const slot = '__react30_run'
    const script = document.createElement('script')
    script.textContent = `window.${slot} = function (require, module, exports, React) {${js}\n}`
    document.head.append(script)
    script.remove()
    const run = window[slot]
    delete window[slot]
    if (!run) throw new Error('이 브라우저에서는 코드를 실행할 수 없습니다. 5단계 실습에서 확인해 주세요.', { cause: error })
    return run
  }
}

// 입력한 코드를 실제로 실행해 컴포넌트를 돌려줍니다. { App } 또는 { error }
export function runCode(code) {
  let js
  try {
    checkSyntax(code)
    js = transform(code, { transforms: ['jsx', 'imports'], production: true }).code
  } catch (error) {
    return { error: explainSyntax(error) }
  }
  try {
    const module = { exports: {} }
    compile(js)(requireFor, module, module.exports, React)
    const App = module.exports.default
    if (typeof App !== 'function') return { error: '내보내는 컴포넌트가 없습니다. 화면에 띄울 함수 앞을 확인해 보세요.' }
    return { App }
  } catch (error) {
    return { error: explainRuntime(error) }
  }
}

export function explainRuntime(error) {
  const missing = /(\w+) is not defined/.exec(error.message)
  if (missing) return `'${missing[1]}' 이름을 찾을 수 없습니다. 철자를 확인하거나 먼저 만들어 주세요.`
  return error.message
}

export function canParse(code) {
  return [code, `<>${code}</>`].some((source) => {
    try {
      checkSyntax(source)
      return true
    } catch {
      return false
    }
  })
}
