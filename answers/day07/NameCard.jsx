import Frame from './Frame.jsx'

export default function NameCard({ name, job, isHiring, skills }) {
  return (
    <Frame>
      <h2>{name}</h2>
      <p>{job}</p>
      {isHiring && <span className="card_badge">채용 중</span>}
      {skills.length > 0 ? (
        <ul className="card_skill">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      ) : (
        <p>등록된 기술이 없습니다</p>
      )}
    </Frame>
  )
}
