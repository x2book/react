import { useState } from 'react'
import { answerFiles } from '../content/index.js'
import { useProgress } from '../lib/progress.jsx'
import CodeBlock from './CodeBlock.jsx'
import RichText from './RichText.jsx'

export default function Practice({ day, practice }) {
  const { progress, dispatch } = useProgress()
  const [isAnswerOpen, setAnswerOpen] = useState(false)
  const checked = progress.todos[day] ?? {}
  const folder = `day${String(day).padStart(2, '0')}`

  return (
    <div className="rs_practice">
      <p><RichText text={practice.intro} /></p>
      <ol className="rs_todo_list">
        {practice.steps.map((step, i) => (
          <li key={i} className="rs_todo">
            <label className="rs_todo_label">
              <input type="checkbox" checked={Boolean(checked[i])} onChange={(event) => dispatch({ type: 'todo', day, index: i, checked: event.target.checked })} />
              <span>{step.text}</span>
            </label>
            {step.link && <a className="rs_todo_link" href={step.link} target="_blank" rel="noreferrer">{step.link.replace('https://', '')} 열기</a>}
            {step.cmd && <CodeBlock file="터미널" code={step.cmd} />}
          </li>
        ))}
      </ol>
      <button type="button" className="rs_btn" aria-expanded={isAnswerOpen} onClick={() => setAnswerOpen(!isAnswerOpen)}>
        {isAnswerOpen ? '정답 코드 숨기기' : '정답 코드 보기'}
      </button>
      {isAnswerOpen && answerFiles(day).map((file) => <CodeBlock key={file.name} file={`answers/${folder}/${file.name}`} code={file.code} />)}
      <h3 className="rs_commit_title">오늘 한 것을 git에 저장하기</h3>
      {day === 1 && <p>아직 내 GitHub 저장소에 연결하지 않았다면 README의 "GitHub에 올리기"를 먼저 하세요.</p>}
      <CodeBlock file="터미널" code={`git add .\ngit commit -m "${folder} 완료"\ngit push`} />
    </div>
  )
}
