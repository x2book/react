import * as React from 'react'
import { Parser } from 'acorn'
import jsx from 'acorn-jsx'
import { transform } from 'sucrase'
import { practiceFetch } from './practiceServer.js'
import { makeStorage, makeTimers } from './sandbox.js'

// 문법 검사는 acorn이, 실행용 변환은 sucrase가 맡습니다. sucrase는 태그 짝이 틀려도 넘어가기 때문입니다.
const JsxParser = Parser.extend(jsx())
const checkSyntax = (code) => JsxParser.parse(code, { ecmaVersion: 'latest', sourceType: 'module' })

const reactModule = { ...React, default: React, __esModule: true }
const params = ['require', 'module', 'exports', 'React', 'console', 'alert', 'fetch', '__loop', 'localStorage', 'setTimeout', 'setInterval', 'clearTimeout', 'clearInterval']

// 자동 채점 중에 난 오류는 보이는 화면에 표시하지 않습니다.
export const testing = { count: 0 }

// 코드는 글자 하나 또는 { 'App.jsx': 코드, 'Hello.jsx': 코드 } 모양으로 받습니다.
export const toFiles = (code) => (typeof code === 'string' ? { 'App.jsx': code } : code)

function explainSyntax(error) {
  const where = error.loc ? `${error.loc.line}번째 줄 근처: ` : ''
  const unclosed = /closing tag for <([\w.]*)>/.exec(error.message)
  if (unclosed) return `${where}<${unclosed[1]}> 태그의 짝이 맞지 않습니다. </${unclosed[1]}>로 닫았는지 확인해 보세요.`
  if (error.message.includes('Adjacent JSX')) return `${where}태그가 둘 이상 나란히 있습니다. <div>나 <> </>로 하나로 묶어 주세요.`
  const twice = /Identifier '(\w+)' has already been declared/.exec(error.message)
  if (twice) return `${where}'${twice[1]}' 이름을 두 번 만들었습니다. 하나를 지우거나 이름을 바꿔 주세요.`
  return `${where}문법이 막혔습니다. 괄호, 따옴표, 태그 닫기를 확인해 보세요.`
}

export function explainRuntime(error) {
  const text = String(error?.message ?? error)
  const missing = /(\w+) is not defined/.exec(text)
  if (missing) return `'${missing[1]}' 이름을 찾을 수 없습니다. 철자를 확인하거나 먼저 만들어 주세요.`
  const noReturn = /Cannot destructure property '.+' of '(.+?)' as it is/.exec(text)
  if (noReturn) return `'${noReturn[1]}'에서 꺼낼 값이 없습니다. return으로 { }를 돌려주는지, 값을 넘겼는지 확인해 보세요.`
  const empty = /Cannot (?:read|set) properties of (?:undefined|null) \((?:reading|setting) '(.+)'\)/.exec(text)
  if (empty) return `'${empty[1]}'을(를) 꺼내려는데 그 앞의 값이 비어 있습니다.`
  const notFunction = /(\S+) is not a function/.exec(text)
  if (notFunction) return `'${notFunction[1]}'은(는) 실행할 수 있는 함수가 아닙니다. 이름과 넘겨준 값을 확인해 보세요.`
  if (/Too many re-renders|error #301/.test(text)) return '화면을 그리는 중에 값을 계속 바꾸고 있습니다. set 함수는 onClick 안에서 () => 뒤에 써 주세요.'
  if (/Element type is invalid|error #130/.test(text)) return '컴포넌트를 찾을 수 없습니다. import와 export default를 확인해 보세요.'
  if (/Objects are not valid|error #31\b/.test(text)) return '{ } 묶음은 그대로 보여 줄 수 없습니다. item.name처럼 하나를 꺼내서 써 보세요.'
  if (/Maximum update depth|error #185/.test(text)) return '값 바꾸기가 끝없이 반복됩니다. useEffect 끝에 []가 있는지 확인해 보세요.'
  if (/is not valid JSON/.test(text)) return '저장하거나 받은 글자를 JSON으로 풀 수 없습니다. JSON.stringify로 넣었는지 확인해 보세요.'
  return text
}

// for, while 안에 검사를 넣어, 끝나지 않는 반복이 브라우저를 멈추지 않게 합니다.
function guardLoops(code, tree) {
  const inserts = []
  const visit = (node) => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) return node.forEach(visit)
    if (/^(For|ForIn|ForOf|While|DoWhile)Statement$/.test(node.type)) {
      if (node.body.type === 'BlockStatement') inserts.push([node.body.start + 1, '__loop();'])
      else inserts.push([node.body.start, '{__loop();'], [node.body.end, '}'])
    }
    for (const key in node) if (key !== 'type' && key !== 'start' && key !== 'end') visit(node[key])
  }
  visit(tree.body)
  return inserts.sort((a, b) => b[0] - a[0]).reduce((text, [at, piece]) => text.slice(0, at) + piece + text.slice(at), code)
}

function makeLoopCounter() {
  let count = 0
  return () => {
    if (count === 0) setTimeout(() => { count = 0 })
    count += 1
    if (count > 200000) throw new Error('반복이 끝나지 않아 멈췄습니다. for나 while의 조건을 확인해 보세요.')
  }
}

// new Function이 막힌 환경에서는 <script>로 넣어 실행합니다.
function compile(js) {
  try {
    return new Function(...params, js)
  } catch (error) {
    if (error instanceof SyntaxError) throw error
    const slot = '__react30_run'
    const script = document.createElement('script')
    script.textContent = `window.${slot} = function (${params.join(', ')}) {${js}\n}`
    document.head.append(script)
    script.remove()
    const run = window[slot]
    delete window[slot]
    if (!run) throw new Error('이 브라우저에서는 코드를 실행할 수 없습니다. 크롬에서 열어 주세요.', { cause: error })
    return run
  }
}

function resolvePath(from, target) {
  const parts = from.split('/').slice(0, -1)
  for (const part of target.split('/')) {
    if (part === '..') parts.pop()
    else if (part !== '.') parts.push(part)
  }
  return parts.join('/')
}

function makeRequire(files, env) {
  const loaded = {}
  const styles = []
  const loop = makeLoopCounter()
  const storage = env.storage ?? makeStorage(true)
  const timers = env.timers ?? makeTimers().api
  const server = practiceFetch(env.delay, env.onRequest)
  const names = Object.keys(files)
  const isMany = names.length > 1

  function load(name) {
    if (loaded[name]) return loaded[name].exports
    if (name.endsWith('.css')) {
      styles.push(files[name])
      return {}
    }
    const module = { exports: {} }
    loaded[name] = module
    let js
    try {
      js = transform(guardLoops(files[name], checkSyntax(files[name])), { transforms: ['jsx', 'imports'], production: true }).code
    } catch (error) {
      throw Object.assign(new Error(`${isMany ? `${name} ` : ''}${explainSyntax(error)}`), { isExplained: true })
    }
    const requireFrom = (target) => {
      if (target === 'react') return reactModule
      if (!target.startsWith('.')) throw new Error(`'${target}'은(는) 여기서 불러올 수 없습니다. react와 내가 만든 파일만 됩니다.`)
      const path = resolvePath(name, target)
      const found = [path, `${path}.jsx`, `${path}.js`].find((candidate) => candidate in files)
      if (found) return load(found)
      if (path.endsWith('.css')) return {}
      throw new Error(`'${target}' 파일을 찾을 수 없습니다. 파일 이름과 ./ 를 확인해 보세요.`)
    }
    compile(js)(requireFrom, module, module.exports, React, env.console ?? console, env.alert ?? window.alert.bind(window), server, loop, storage, timers.setTimeout, timers.setInterval, timers.clearTimeout, timers.clearInterval)
    return module.exports
  }
  return { load, styles }
}

// 입력한 코드를 실제로 실행해 컴포넌트를 돌려줍니다. { App, css } 또는 { error }
export function runCode(code, env = {}) {
  const files = toFiles(code)
  try {
    const { load, styles } = makeRequire(files, env)
    const App = load('App.jsx').default
    if (typeof App !== 'function') return { error: '내보내는 컴포넌트가 없습니다. App.jsx의 function App 앞에 export default가 있는지 확인해 보세요.' }
    return { App, css: styles.join('\n') }
  } catch (error) {
    return { error: error.isExplained ? error.message : explainRuntime(error) }
  }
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
