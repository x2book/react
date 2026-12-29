// 실습 4: 컴포넌트 하나로 메뉴판 만들기
import './App.css'

// 할 일 1. MenuItem이 name과 price를 받도록 고치기
// 할 일 2. 받은 값으로 메뉴 이름과 가격 보여 주기
function MenuItem() {
  return (
    <li className="menu_item">
      <span>메뉴 이름</span>
      <strong>0원</strong>
    </li>
  )
}

export default function App() {
  return (
    <div>
      <h1>점심 메뉴</h1>
      <ul className="menu_list">
        {/* 할 일 3. MenuItem을 세 번 쓰고, 각각 다른 name과 price 넘기기 */}
        <MenuItem />
      </ul>
    </div>
  )
}
