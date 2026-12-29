// 실습 3: JSX로 소개 카드 만들기
import './App.css'

export default function App() {
  const name = '김개발'
  const birthYear = 1995
  const thisYear = 2026

  return (
    <div>
      {/* 할 일 1. 바깥 div에 className="intro_card" 붙이기 */}

      {/* 할 일 2. "이름"이라는 글자 대신 name 변수 보여 주기 */}
      <h1>이름</h1>

      {/* 할 일 3. thisYear - birthYear 를 계산해서 "올해 OO살" 보여 주기 */}
      <p>올해 살</p>

      {/* 할 일 4. <hr /> 로 줄을 긋고, 그 아래에 좋아하는 것 한 줄 쓰기 */}
    </div>
  )
}
