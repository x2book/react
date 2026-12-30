// 연습 코드가 쓰는 저장소와 타이머입니다. 학습 진도를 지우거나, 꺼진 화면에서 계속 돌지 않게 따로 둡니다.
const PREFIX = 'react30_app:'

function memoryStorage() {
  const map = new Map()
  return { getItem: (key) => map.get(key) ?? null, setItem: (key, value) => map.set(key, value), removeItem: (key) => map.delete(key), keys: () => [...map.keys()] }
}

function browserStorage() {
  const real = window.localStorage
  return { getItem: (key) => real.getItem(key), setItem: (key, value) => real.setItem(key, value), removeItem: (key) => real.removeItem(key), keys: () => Object.keys(real) }
}

export function makeStorage(isReal = false) {
  let store = memoryStorage()
  try {
    if (isReal) store = browserStorage()
  } catch {
    // 저장이 막힌 브라우저에서는 화면을 닫을 때까지만 기억합니다.
  }
  return {
    getItem: (key) => store.getItem(PREFIX + key),
    setItem: (key, value) => { store.setItem(PREFIX + key, String(value)) },
    removeItem: (key) => { store.removeItem(PREFIX + key) },
    clear: () => { store.keys().filter((key) => key.startsWith(PREFIX)).forEach((key) => store.removeItem(key)) },
  }
}

// speed가 20이면 1초짜리 타이머가 0.05초마다 돕니다. 자동 채점에서 씁니다.
export function makeTimers(speed = 1) {
  const intervals = new Set()
  const timeouts = new Set()
  const stop = (id) => {
    clearTimeout(id)
    clearInterval(id)
    intervals.delete(id)
    timeouts.delete(id)
  }
  return {
    api: {
      setInterval: (run, ms = 0, ...rest) => {
        const id = setInterval(run, ms / speed, ...rest)
        intervals.add(id)
        return id
      },
      setTimeout: (run, ms = 0, ...rest) => {
        const id = setTimeout((...values) => { timeouts.delete(id); run(...values) }, ms / speed, ...rest)
        timeouts.add(id)
        return id
      },
      clearInterval: stop,
      clearTimeout: stop,
    },
    running: () => intervals.size,
    stopAll: () => [...intervals, ...timeouts].forEach(stop),
  }
}
