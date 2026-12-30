import { useRef, useState } from 'react'
import { compareCode } from '../lib/compareCode.js'
import { useDraft, useProgress } from '../lib/progress.jsx'
import { splitTokens } from '../lib/tokens.js'
import CopyButton from './CopyButton.jsx'

function Result({ result }) {
  return <p className={result?.ok ? 'rs_result rs_result_ok' : 'rs_result rs_result_no'} aria-live="polite">{result?.message}</p>
}

function PickQuiz({ quiz, isDone, onPass }) {
  const [picked, setPicked] = useState(isDone ? quiz.answer : null)
  const isRight = picked === quiz.answer

  function pick(i) {
    setPicked(i)
    if (i === quiz.answer) onPass()
  }

  return (
    <section className="rs_quiz">
      <h3>1. 고르기</h3>
      <p>{quiz.ask}</p>
      {quiz.code && <pre className="rs_answer">{quiz.code}</pre>}
      <div className="rs_pick_list">
        {quiz.options.map((option, i) => (
          <button key={option} type="button" aria-pressed={picked === i} className={picked === i ? `rs_pick ${isRight ? 'rs_pick_ok' : 'rs_pick_no'}` : 'rs_pick'} onClick={() => pick(i)}>
            {option}
          </button>
        ))}
      </div>
      <Result result={picked === null ? null : { ok: isRight, message: isRight ? `맞았습니다. ${quiz.why}` : '아닙니다. 다시 골라 보세요.' }} />
    </section>
  )
}

// 아래 단어를 누르면 앞 빈칸부터 채워집니다. 채운 빈칸을 누르면 비워집니다.
function WordQuiz({ quiz, isDone, onPass }) {
  const parts = splitTokens(quiz.code)
  const answers = parts.filter((_, i) => i % 2 === 1)
  const words = [...answers, ...quiz.extra].sort()
  const [filled, setFilled] = useState(isDone ? answers.map((answer) => words.indexOf(answer)) : answers.map(() => null))
  const isFull = filled.every((index) => index !== null)
  const isRight = isFull && filled.every((index, n) => words[index] === answers[n])

  function put(index) {
    const empty = filled.indexOf(null)
    if (empty < 0) return
    const next = filled.with(empty, index)
    setFilled(next)
    if (next.every((value, n) => value !== null && words[value] === answers[n])) onPass()
  }

  return (
    <section className="rs_quiz">
      <h3>2. 빈칸 채우기</h3>
      <p>{quiz.ask}</p>
      <pre className="rs_quiz_code">
        {parts.map((part, i) => {
          if (i % 2 === 0) return part
          const n = (i - 1) / 2
          const word = words[filled[n]]
          return (
            <button key={i} type="button" className={word ? 'rs_slot rs_slot_on' : 'rs_slot'} aria-label={word ? `${n + 1}번째 빈칸 ${word}, 누르면 비우기` : `${n + 1}번째 빈칸`} onClick={() => setFilled(filled.with(n, null))}>
              {word ?? '    '}
            </button>
          )
        })}
      </pre>
      <div className="rs_row">
        {words.map((word, index) => (
          <button key={word} type="button" className="rs_word" disabled={filled.includes(index)} onClick={() => put(index)}>{word}</button>
        ))}
      </div>
      <Result result={isFull ? { ok: isRight, message: isRight ? '맞았습니다.' : '순서나 단어가 다릅니다. 채운 빈칸을 눌러 비우고 다시 해 보세요.' } : null} />
    </section>
  )
}

function LineQuiz({ day, quiz, isDone, onPass }) {
  const [draft, setDraft] = useDraft(`${day}.line`)
  const [result, setResult] = useState(isDone ? { ok: true, message: '맞힌 문제입니다.' } : null)
  const [isAnswerOpen, setAnswerOpen] = useState(false)
  const inputRef = useRef(null)
  const id = `rs_line_${day}`

  // 힌트를 입력칸에 넣고, 채울 첫 빈칸을 골라 둡니다. 바로 쓰면 그 자리가 바뀝니다.
  function putHint() {
    setDraft(quiz.hint)
    setResult(null)
    const start = quiz.hint.indexOf('_')
    const length = /_+/.exec(quiz.hint)?.[0].length ?? 0
    setTimeout(() => {
      inputRef.current?.focus()
      inputRef.current?.setSelectionRange(start, start + length)
    })
  }

  function submit(event) {
    event.preventDefault()
    if (!draft.trim()) return setResult({ ok: false, message: '답을 먼저 써 주세요.' })
    const checked = compareCode(draft, quiz.answer, quiz.open)
    setResult(checked.ok ? { ok: true, message: '맞았습니다.' } : checked)
    if (checked.ok) onPass()
  }

  return (
    <form className="rs_quiz" onSubmit={submit}>
      <h3>3. 한 줄 써 보기</h3>
      <p><label htmlFor={id}>{quiz.ask}</label></p>
      <div className="rs_hint_row">
        <p className="rs_hint">힌트 <code>{quiz.hint}</code></p>
        <div className="rs_row">
          <CopyButton text={quiz.hint} label="힌트 복사" className="rs_hint_btn" />
          <button type="button" className="rs_hint_btn" onClick={putHint}>입력칸에 넣기</button>
        </div>
      </div>
      <input ref={inputRef} id={id} className="rs_quiz_code" type="text" autoCapitalize="off" autoComplete="off" autoCorrect="off" spellCheck={false} value={draft} onChange={(event) => { setDraft(event.target.value); setResult(null) }} />
      <div className="rs_row">
        <button type="submit" className="rs_btn rs_btn_main">확인</button>
        <button type="button" className="rs_btn" aria-expanded={isAnswerOpen} onClick={() => setAnswerOpen(!isAnswerOpen)}>{isAnswerOpen ? '정답 숨기기' : '정답 보기'}</button>
      </div>
      <Result result={result} />
      {isAnswerOpen && <pre className="rs_answer">{quiz.answer}</pre>}
    </form>
  )
}

export default function Quiz({ day, quiz }) {
  const { progress, dispatch } = useProgress()
  const steps = progress.steps[day] ?? {}
  const props = (name) => ({ day, quiz: quiz[name], isDone: Boolean(steps[name]), onPass: () => dispatch({ type: 'step', day, step: name }) })
  return (
    <div className="rs_quiz_list">
      <PickQuiz {...props('pick')} />
      <WordQuiz {...props('word')} />
      <LineQuiz {...props('line')} />
    </div>
  )
}
