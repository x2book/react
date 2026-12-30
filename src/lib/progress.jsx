import { createContext, useContext, useEffect, useReducer } from 'react'
import { cardById, courses, days } from '../content/index.js'
import { daysLater, todayKey } from './dates.js'

const STORAGE_KEY = 'react30_progress'
// 카드를 맞힐 때마다 다음 간격으로 넘어갑니다. 숫자만 바꾸면 복습 주기가 바뀝니다.
export const INTERVALS = [1, 3, 7, 14]

const empty = { version: 2, done: {}, steps: {}, cards: {}, drafts: {}, unlockAll: false }

const objectOr = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value : {})

// 처음 구성(버전 1)으로 공부한 진도를 새 구성의 같은 내용으로 옮깁니다. 설치 수업은 빠졌습니다.
const oldDays = { 3: [1, 2, 3, 4], 4: [5, 6], 5: [8, 9], 6: [10, 11, 12], 7: [7, 13, 14] }
const oldCards = {
  d2_export: 'export_default', d2_import: 'import_file', d3_brace: 'brace', d3_class: 'class_name', d3_fragment: 'fragment', d3_style: 'style',
  d4_component: 'component', d4_receive: 'props_receive', d4_send: 'props_send', d5_ternary: 'ternary', d5_and: 'and', d5_zero: 'and_compare',
  d6_map: 'map', d6_key: 'key', d6_filter: 'filter', d7_children: 'children',
}
function fromVersion1(raw) {
  const done = {}
  for (const [day, date] of Object.entries(objectOr(raw.done))) for (const n of oldDays[day] ?? []) done[n] = date
  const cards = {}
  for (const [id, card] of Object.entries(objectOr(raw.cards))) if (oldCards[id]) cards[oldCards[id]] = card
  return { ...empty, done, cards, unlockAll: raw.unlockAll }
}

// 저장된 값이 깨져 있어도 화면이 뜨도록 모양을 확인하고 채웁니다.
export function cleanProgress(saved) {
  if (!saved || typeof saved !== 'object') return null
  const raw = saved.version === 1 ? fromVersion1(saved) : saved
  if (raw.version !== 2) return null
  const savedCards = Object.entries(objectOr(raw.cards)).filter(([id, card]) => cardById[id] && Number.isInteger(card?.box))
  return {
    version: 2,
    done: objectOr(raw.done),
    steps: objectOr(raw.steps),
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

// 각 과정의 첫날은 언제나 열려 있습니다.
export const isOpen = (progress, day) => courses.some((c) => c.from === day) || progress.unlockAll || Boolean(progress.done[day - 1])
export const dueCards = (progress) => Object.keys(progress.cards).filter((id) => progress.cards[id].due && progress.cards[id].due <= todayKey())
export const nextDay = (progress, course = { from: 1, to: days.length }) => days.find((d) => d.day >= course.from && d.day <= course.to && !progress.done[d.day]) ?? null
export const doneCount = (progress, course) => days.filter((d) => d.day >= course.from && d.day <= course.to && progress.done[d.day]).length
