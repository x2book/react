import './App.css'

function MenuItem({ name, price }) {
  return (
    <li className="menu_item">
      <span>{name}</span>
      <strong>{price}원</strong>
    </li>
  )
}

export default function App() {
  return (
    <div>
      <h1>점심 메뉴</h1>
      <ul className="menu_list">
        <MenuItem name="김치찌개" price={9000} />
        <MenuItem name="제육볶음" price={10000} />
        <MenuItem name="비빔밥" price={8500} />
      </ul>
    </div>
  )
}
