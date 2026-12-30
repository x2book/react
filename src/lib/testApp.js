import { createElement } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { runCode, testing, toFiles } from './runCode.js'
import { makeStorage, makeTimers } from './sandbox.js'

const wait = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms))
const toText = (values) => values.map(String).join(' ')

// 화면에 보이지 않는 곳에서 앱을 새로 띄우고, 사람이 하듯 누르고 써 보며 확인합니다.
// check는 통과하면 true, 아니면 도움말을 돌려줍니다.
export async function testApp(code, check) {
  const alerts = []
  const logs = []
  const requests = []
  const files = toFiles(code)
  const storage = makeStorage()
  const timers = makeTimers(20)
  const note = (...values) => { logs.push(toText(values)) }
  const env = { console: { log: note, info: note, warn: note, error() {}, table: note }, alert: (text) => alerts.push(String(text)), delay: 30, onRequest: (url) => requests.push(url), storage, timers: timers.api }
  const root = document.createElement('div')
  let view = null
  let focused = null
  let reloads = 0

  function start() {
    const { App, error } = runCode(files, env)
    if (error) throw new Error(error)
    view = createRoot(root, { onUncaughtError() {}, onCaughtError() {} })
    flushSync(() => view.render(createElement(App)))
  }
  function find(selector, nth, message) {
    const found = root.querySelectorAll(selector)[nth]
    if (!found) throw new Error(message)
    return found
  }
  // React가 알아채도록 요소가 원래 가진 방법으로 값을 바꿉니다.
  async function fill(element, value, event) {
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(element), 'value').set.call(element, value)
    element.dispatchEvent(new Event(event, { bubbles: true }))
    await wait()
  }

  async function click(label, nth = 0) {
    const button = [...root.querySelectorAll('button')].filter((b) => b.textContent.includes(label))[nth]
    if (!button) throw new Error(`"${label}" 버튼을 찾을 수 없습니다.`)
    // 보이지 않는 화면에는 커서를 놓을 수 없어, 어디에 놓으려 했는지만 적어 둡니다.
    root.querySelectorAll('input, textarea').forEach((element) => { element.focus = () => { focused = element } })
    button.click()
    // 화면에 붙지 않은 폼은 브라우저가 보내 주지 않아서 직접 보냅니다.
    if (button.form && button.type === 'submit' && !button.disabled && button.form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))) reloads += 1
    await wait()
  }
  const type = (value, nth = 0) => fill(find('input:not([type="checkbox"]):not([type="radio"]), textarea', nth, nth ? `${nth + 1}번째 입력창을 찾을 수 없습니다.` : '입력창을 찾을 수 없습니다.'), value, 'input')
  async function pick(value, nth = 0) {
    const select = find('select', nth, '선택 상자(select)를 찾을 수 없습니다.')
    if (![...select.options].some((option) => option.value === value)) throw new Error(`선택 상자에 값이 "${value}"인 option이 없습니다.`)
    await fill(select, value, 'change')
  }
  async function tick(nth = 0) {
    find('input[type="checkbox"]', nth, '체크박스를 찾을 수 없습니다.').click()
    await wait()
  }
  async function press(key) {
    document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
    await wait()
  }
  // 껐다가 다시 켭니다. 저장소에 넣은 것만 남습니다.
  async function restart() {
    view.unmount()
    start()
    await wait()
  }

  testing.count += 1
  try {
    await wait(0)
    start()
    await wait()
    return await check({
      root, code: Object.values(files).join('\n'), files, alerts, logs, requests, storage, click, type, pick, tick, press, restart, wait,
      text: () => root.textContent, count: (selector) => root.querySelectorAll(selector).length,
      focused: () => focused, reloads: () => reloads, timers: timers.running,
    })
  } catch (problem) {
    return problem.message
  } finally {
    view?.unmount()
    timers.stopAll()
    testing.count -= 1
  }
}
