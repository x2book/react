import RichText from './RichText.jsx'
import RunView from './RunView.jsx'

export default function Concept({ concept }) {
  return (
    <section className="rs_concept">
      <h3>{concept.title}</h3>
      {concept.text.map((text) => <p key={text}><RichText text={text} /></p>)}
      {concept.demo && (
        <div className="rs_live_grid">
          <pre className="rs_demo_code" tabIndex={0}><code>{concept.demo}</code></pre>
          <RunView code={concept.demo} />
        </div>
      )}
    </section>
  )
}
