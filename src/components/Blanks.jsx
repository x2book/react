import { useState } from 'react'
import { compareCode } from '../lib/compareCode.js'
import { useDraft, useProgress } from '../lib/progress.jsx'
import { splitTokens } from '../lib/tokens.js'

function Result({ result }) {
  return <p className={result?.ok ? 'rs_result rs_result_ok' : 'rs_result rs_result_no'} aria-live="polite">{result?.message}</p>
}

function Actions({ onHint, hintLabel, isAnswerOpen, onAnswer }) {
  return (
    <div className="rs_row">
      <button type="submit" className="rs_btn rs_btn_main">확인</button>
      {onHint && <button type="button" className="rs_btn" onClick={onHint}>{hintLabel}</button>}
      <button type="button" className="rs_btn" aria-expanded={isAnswerOpen} onClick={onAnswer}>{isAnswerOpen ? '정답 숨기기' : '정답 보기'}</button>
    </div>
  )
}

function WordBlank({ day, quiz, isDone, onPass }) {
  const parts = splitTokens(quiz.code)
  const answers = parts.filter((_, i) => i % 2 === 1)
  const [draft, setDraft] = useDraft(`${day}.word`, [])
  const [result, setResult] = useState(isDone ? { ok: true, message: '맞힌 문제입니다.' } : null)
  const [isAnswerOpen, setAnswerOpen] = useState(false)

  function submit(event) {
    event.preventDefault()
    const wrong = answers.findIndex((answer, i) => (draft[i] ?? '').trim() !== answer && !compareCode(draft[i] ?? '', answer).ok)
    if (wrong >= 0) return setResult({ ok: false, message: (draft[wrong] ?? '').trim() ? `${wrong + 1}번째 빈칸이 다릅니다. 대소문자도 확인해 보세요.` : `${wrong + 1}번째 빈칸을 채워 주세요.` })
    setResult({ ok: true, message: '맞았습니다.' })
    onPass()
  }

  return (
    <form className="rs_quiz" onSubmit={submit}>
      <h3>1. 단어 채우기</h3>
      <p>{quiz.ask}</p>
      <pre className="rs_quiz_code">
        {parts.map((part, i) => {
          if (i % 2 === 0) return part
          const n = (i - 1) / 2
          return (
            <input key={i} id={`rs_word_${day}_${n}`} aria-label={`${n + 1}번째 빈칸`} style={{ width: `${Math.max(part.length, 3) + 3}ch` }}
              autoCapitalize="off" autoComplete="off" autoCorrect="off" spellCheck={false} value={draft[n] ?? ''}
              onChange={(event) => { setDraft(answers.map((_, k) => (k === n ? event.target.value : draft[k] ?? ''))); setResult(null) }} />
          )
        })}
      </pre>
      <Actions isAnswerOpen={isAnswerOpen} onAnswer={() => setAnswerOpen(!isAnswerOpen)} />
      <Result result={result} />
      {isAnswerOpen && <pre className="rs_answer">{answers.join('\n')}</pre>}
    </form>
  )
}

function WriteBlank({ day, level, title, quiz, isDone, onPass }) {
  const [draft, setDraft] = useDraft(`${day}.${level}`)
  const [result, setResult] = useState(isDone ? { ok: true, message: '맞힌 문제입니다.' } : null)
  const [open, setOpen] = useState('')
  const toggle = (name) => setOpen(open === name ? '' : name)

  function submit(event) {
    event.preventDefault()
    if (!draft.trim()) return setResult({ ok: false, message: '답을 먼저 써 주세요.' })
    const checked = compareCode(draft, quiz.answer)
    setResult(checked.ok ? { ok: true, message: '맞았습니다.' } : checked)
    if (checked.ok) onPass()
  }

  return (
    <form className="rs_quiz" onSubmit={submit}>
      <h3>{title}</h3>
      <p><label htmlFor={`rs_write_${day}_${level}`}>{quiz.ask}</label></p>
      <textarea id={`rs_write_${day}_${level}`} className="rs_quiz_code" rows={quiz.answer.split('\n').length + 1}
        autoCapitalize="off" autoComplete="off" autoCorrect="off" spellCheck={false} value={draft}
        onChange={(event) => { setDraft(event.target.value); setResult(null) }} />
      <Actions onHint={() => toggle('hint')} hintLabel={open === 'hint' ? '힌트 숨기기' : '힌트 보기'} isAnswerOpen={open === 'answer'} onAnswer={() => toggle('answer')} />
      <Result result={result} />
      {open && <pre className="rs_answer">{quiz[open]}</pre>}
    </form>
  )
}

export default function Blanks({ day, blanks }) {
  const { progress, dispatch } = useProgress()
  const steps = progress.steps[day] ?? {}
  const props = (level) => ({ day, quiz: blanks[level], isDone: steps[level], onPass: () => dispatch({ type: 'step', day, step: level }) })
  return (
    <div className="rs_quiz_list">
      <WordBlank {...props('word')} />
      <WriteBlank {...props('line')} level="line" title="2. 한 줄 쓰기" />
      <WriteBlank {...props('full')} level="full" title="3. 전체 쓰기" />
    </div>
  )
}
