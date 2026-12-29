import NameCard from './NameCard.jsx'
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
      <div className="card_list">
        {people.map((person) => (
          <NameCard
            key={person.id}
            name={person.name}
            job={person.job}
            isHiring={person.isHiring}
            skills={person.skills}
          />
        ))}
      </div>
    </div>
  )
}
