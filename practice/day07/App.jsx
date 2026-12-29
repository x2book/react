// 실습 7: 배운 문법을 모두 모아 명함 앱 만들기
import './App.css'

const people = [
  { id: 1, name: '김개발', job: '프론트엔드 개발자', isHiring: true, skills: ['React', 'CSS'] },
  { id: 2, name: '이기획', job: '서비스 기획자', isHiring: false, skills: ['화면설계', '일정관리'] },
  { id: 3, name: '박디자', job: 'UI 디자이너', isHiring: true, skills: [] },
]

export default function App() {
  return (
    <div>
      <h1>우리 팀 명함</h1>
      {/* 할 일 4. people.map 으로 명함을 모두 그리기 */}
    </div>
  )
}

// 할 일 1. Frame.jsx  : children을 감싸는 테두리 (className="card_frame")
// 할 일 2. NameCard.jsx: name, job, isHiring, skills를 받아 Frame 안에 보여 주기
//          - isHiring이 true일 때만 <span className="card_badge">채용 중</span>
// 할 일 3. skills를 map으로 그리고, 비어 있으면 "등록된 기술이 없습니다" 보여 주기
