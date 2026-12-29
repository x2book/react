import { createElement } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { runCode, testing, toFiles } from './runCode.js'

const wait = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms))
const quiet = { log() {}, info() {}, warn() {}, error() {}, table() {} }

// 화면에 보이지 않는 곳에서 앱을 새로 띄우고, 사람이 하듯 누르고 써 보며 확인합니다.
// check는 통과하면 true, 아니면 도움말을 돌려줍니다.
export async function testApp(code, check) {
  const alerts = []
  const files = toFiles(code)
  const { App, error } = runCode(files, { console: quiet, alert: (text) => alerts.push(String(text)), delay: 30 })
  if (error) return error
  const root = document.createElement('div')
  const view = createRoot(root, { onUncaughtError() {}, onCaughtError() {} })

  async function click(label, nth = 0) {
    const button = [...root.querySelectorAll('button')].filter((b) => b.textContent.includes(label))[nth]
    if (!button) throw new Error(`"${label}" 버튼을 찾을 수 없습니다.`)
    button.click()
    await wait()
  }
  async function type(value) {
    const input = root.querySelector('input')
    if (!input) throw new Error('입력창을 찾을 수 없습니다.')
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
    await wait()
  }

  testing.count += 1
  try {
    await wait(0)
    flushSync(() => view.render(createElement(App)))
    await wait()
    return await check({ root, code: Object.values(files).join('\n'), files, alerts, click, type, wait, text: () => root.textContent, count: (selector) => root.querySelectorAll(selector).length })
  } catch (problem) {
    return problem.message
  } finally {
    view.unmount()
    testing.count -= 1
  }
}
