import { createContext, useContext, useEffect, useReducer } from 'react'
import { cardById, days } from '../content/index.js'
import { daysLater, todayKey } from './dates.js'

const STORAGE_KEY = 'react30_progress'
// 카드를 맞힐 때마다 다음 간격으로 넘어갑니다. 숫자만 바꾸면 복습 주기가 바뀝니다.
export const INTERVALS = [1, 3, 7, 14]

const empty = { version: 1, done: {}, steps: {}, todos: {}, cards: {}, drafts: {}, unlockAll: false }

// 저장된 값이 깨져 있어도 화면이 뜨도록 모양을 확인하고 채웁니다.
export function cleanProgress(raw) {
  if (!raw || typeof raw !== 'object' || raw.version !== 1) return null
  const objectOr = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value : {})
  const savedCards = Object.entries(objectOr(raw.cards)).filter(([id, card]) => cardById[id] && Number.isInteger(card?.box))
  return {
    version: 1,
    done: objectOr(raw.done),
    steps: objectOr(raw.steps),
    todos: objectOr(raw.todos),
    cards: Object.fromEntries(savedCards),
    drafts: objectOr(raw.drafts),
    unlockAll: raw.unlockAll === true,
  }
}

function load() {
  try {
    return cleanProgress(JSON.parse(localStorage.getItem(STORAGE_KEY))) ?? empty
  } catch {
    return empty
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'step':
      return { ...state, steps: { ...state.steps, [action.day]: { ...state.steps[action.day], [action.step]: true } } }
    case 'todo': {
      const list = { ...state.todos[action.day], [action.index]: action.checked }
      return { ...state, todos: { ...state.todos, [action.day]: list } }
    }
    case 'draft':
      return { ...state, drafts: { ...state.drafts, [action.key]: action.value } }
    case 'finish': {
      const fresh = days.find((d) => d.day === action.day).cards.filter((card) => !state.cards[card.id])
      const added = Object.fromEntries(fresh.map((card) => [card.id, { box: 0, due: daysLater(INTERVALS[0]) }]))
      return { ...state, done: { ...state.done, [action.day]: todayKey() }, cards: { ...state.cards, ...added } }
    }
    case 'grade': {
      const card = state.cards[action.id]
      if (!card || !card.due || card.due > todayKey()) return state
      const box = action.correct ? card.box + 1 : 0
      const due = box < INTERVALS.length ? daysLater(INTERVALS[box]) : null
      return { ...state, cards: { ...state.cards, [action.id]: { box, due } } }
    }
    case 'unlock':
      return { ...state, unlockAll: action.value }
    case 'replace':
      return action.value
    case 'reset':
      return empty
    default:
      return state
  }
}

const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  const [progress, dispatch] = useReducer(reducer, null, load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // 저장이 막힌 브라우저에서도 학습은 계속할 수 있습니다.
    }
  }, [progress])

  return <ProgressContext value={{ progress, dispatch }}>{children}</ProgressContext>
}

export function useProgress() {
  return useContext(ProgressContext)
}

export function useDraft(key, initial = '') {
  const { progress, dispatch } = useProgress()
  const setValue = (value) => dispatch({ type: 'draft', key, value })
  return [progress.drafts[key] ?? initial, setValue]
}

export const isOpen = (progress, day) => day === 1 || progress.unlockAll || Boolean(progress.done[day - 1])
export const dueCards = (progress) => Object.keys(progress.cards).filter((id) => progress.cards[id].due && progress.cards[id].due <= todayKey())
export const nextDay = (progress) => days.find((d) => !progress.done[d.day]) ?? null
