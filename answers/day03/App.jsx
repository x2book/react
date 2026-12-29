import './App.css'

export default function App() {
  const name = '김개발'
  const birthYear = 1995
  const thisYear = 2026

  return (
    <div className="intro_card">
      <h1>{name}</h1>
      <p>올해 {thisYear - birthYear}살</p>
      <hr />
      <p>좋아하는 것: 떡볶이</p>
    </div>
  )
}
