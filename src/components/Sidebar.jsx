import { useState } from 'react'
import { getDay, totalDays, weeks } from '../content/index.js'
import { dueCards, isOpen, useProgress } from '../lib/progress.jsx'
import Icon from './Icon.jsx'

function DayLink({ day, title, isCurrent, onGo }) {
  const { progress } = useProgress()
  if (!getDay(day)) {
    return (
      <li className="rs_side_day rs_side_soon">
        <span className="rs_side_num">{day}</span>
        {title}
      </li>
    )
  }
  const isDone = Boolean(progress.done[day])
  const isLocked = !isOpen(progress, day)
  return (
    <li>
      <a href={`#day-${day}`} onClick={onGo} aria-current={isCurrent ? 'page' : undefined} className="rs_side_day rs_side_link">
        <span className="rs_side_num">{day}</span>
        {title}
        {isDone && <span className="rs_side_mark"><Icon name="check" /><span className="rs_sr">완료</span></span>}
        {isLocked && <span className="rs_side_mark"><Icon name="lock" /><span className="rs_sr">잠김</span></span>}
      </a>
    </li>
  )
}

export default function Sidebar({ current }) {
  const { progress } = useProgress()
  const [isMenuOpen, setMenuOpen] = useState(false)
  const doneCount = Object.keys(progress.done).length
  const dueCount = dueCards(progress).length
  const close = () => setMenuOpen(false)
  const link = (hash) => ({ href: `#${hash}`, onClick: close, className: 'rs_side_link rs_side_menu', 'aria-current': current === hash ? 'page' : undefined })

  return (
    <aside className="rs_side">
      <div className="rs_side_top">
        <a href="#home" onClick={close} className="rs_brand">React 30일</a>
        <button type="button" className="rs_side_toggle" aria-expanded={isMenuOpen} aria-controls="rs_side_nav" onClick={() => setMenuOpen(!isMenuOpen)}>
          <Icon name="menu" />
          목차
        </button>
      </div>
      <nav id="rs_side_nav" className={isMenuOpen ? 'rs_side_nav rs_side_nav_open' : 'rs_side_nav'}>
        <p className="rs_side_count">{totalDays}일 중 {doneCount}일 완료</p>
        <progress className="rs_side_bar" max={totalDays} value={doneCount} aria-label="전체 진도" />
        <a {...link('review')}>오늘 복습 {dueCount > 0 && <strong className="rs_side_due">{dueCount}장</strong>}</a>
        <a {...link('dictionary')}>문법 사전</a>
        <a {...link('setup')}>설치·배포 안내</a>
        {weeks.map((week, index) => (
          <section key={week.name} className="rs_side_week">
            <h2 className="rs_side_title">{index + 1}주차 {week.title}{!getDay(week.from) && ' (준비 중)'}</h2>
            <ul className="rs_side_list">
              {week.titles.map((title, i) => (
                <DayLink key={title} day={week.from + i} title={title} isCurrent={current === `day-${week.from + i}`} onGo={close} />
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </aside>
  )
}
