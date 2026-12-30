import { useState } from 'react'
import FileEditor from '../components/FileEditor.jsx'
import Icon from '../components/Icon.jsx'
import RichText from '../components/RichText.jsx'
import RunView from '../components/RunView.jsx'
import { challenges as basicChallenges } from '../content/challenges.js'
import { middleChallenges } from '../content/challengesMiddle.js'
import { useDraft, useProgress } from '../lib/progress.jsx'
import { toFiles } from '../lib/runCode.js'
import { testApp } from '../lib/testApp.js'
import { useRunning } from '../lib/useRunning.js'

const groups = [{ name: '기초', items: basicChallenges }, { name: '중급', items: middleChallenges }]
const challenges = groups.flatMap((group) => group.items)

function Challenge({ item, onNext }) {
  const { dispatch } = useProgress()
  const [draft, setDraft] = useDraft(`challenge.${item.id}`, item.code)
  const files = toFiles(draft)
  const running = useRunning(files)
  const [report, setReport] = useState(null)
  const [isAnswerOpen, setAnswerOpen] = useState(false)
  // 채점한 뒤 코드를 고치면 예전 결과를 숨깁니다.
  const key = JSON.stringify(files)
  const results = report?.key === key ? report.results : null
  const passed = results?.filter((result) => result.ok).length

  async function grade() {
    const graded = []
    for (const test of item.tests) {
      const verdict = await testApp(files, test.run)
      graded.push({ name: test.name, ok: verdict === true, why: verdict === true ? '' : verdict || '기대한 화면과 다릅니다.' })
    }
    setReport({ key, results: graded })
    if (graded.every((result) => result.ok)) dispatch({ type: 'step', day: 'challenge', step: item.id })
  }

  return (
    <div className="rs_live">
      <h2>{item.title}</h2>
      <ul className="rs_list">{item.ask.map((line) => <li key={line}><RichText text={line} /></li>)}</ul>
      <div className="rs_live_grid">
        <FileEditor files={files} onChange={setDraft} />
        <RunView code={running} />
      </div>
      <div className="rs_row">
        <button type="button" className="rs_btn rs_btn_main" onClick={grade}>채점하기</button>
        <button type="button" className="rs_btn" onClick={() => setDraft(item.code)}>처음 코드로</button>
        <button type="button" className="rs_btn" aria-expanded={isAnswerOpen} onClick={() => setAnswerOpen(!isAnswerOpen)}>{isAnswerOpen ? '정답 숨기기' : '정답 보기'}</button>
        {results && passed === results.length && onNext && <button type="button" className="rs_btn rs_btn_yellow" onClick={onNext}>다음 문제</button>}
      </div>
      <div aria-live="polite">
        {results && (
          <>
            <p className={passed === results.length ? 'rs_result rs_result_ok' : 'rs_result rs_result_no'}>{passed === results.length ? '모두 통과했습니다.' : `${results.length}개 중 ${passed}개 통과`}</p>
            <ul className="rs_report">
              {results.map((result) => (
                <li key={result.name} className={result.ok ? 'rs_report_ok' : 'rs_report_no'}>
                  <strong>{result.ok ? '통과' : '실패'}</strong>
                  <span>{result.name}{result.why && <em>{result.why}</em>}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      {isAnswerOpen && <pre className="rs_answer">{item.solution}</pre>}
    </div>
  )
}

export default function ChallengePage() {
  const { progress } = useProgress()
  const solved = progress.steps.challenge ?? {}
  const [index, setIndex] = useState(() => Math.max(0, challenges.findIndex((item) => !solved[item.id])))

  return (
    <div className="rs_page rs_page_wide rs_play">
      <h1>실전 문제</h1>
      <p>힌트 없이 직접 짜 보고 채점합니다. 채점기가 버튼을 누르고 글자를 써 보며 확인합니다.</p>
      {groups.map((group) => (
        <section key={group.name} className="rs_challenge_group">
          <h2>{group.name}</h2>
          <div className="rs_row">
            {group.items.map((item) => {
              const i = challenges.indexOf(item)
              return (
                <button key={item.id} type="button" className="rs_mission_tab" aria-pressed={i === index} onClick={() => setIndex(i)}>
                  {solved[item.id] && <><Icon name="check" /><span className="rs_sr">해결</span></>}
                  {i + 1}. {item.title}
                </button>
              )
            })}
          </div>
        </section>
      ))}
      <p className="rs_hint">Day {challenges[index].day}까지 배우면 풀 수 있습니다.</p>
      <Challenge key={challenges[index].id} item={challenges[index]} onNext={index + 1 < challenges.length ? () => setIndex(index + 1) : null} />
    </div>
  )
}
